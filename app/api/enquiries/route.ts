import { NextRequest, NextResponse } from "next/server";
import {
  isValidEmailAddress,
  validateEnquiry,
  type Enquiry,
} from "@/lib/enquiry-validation";
import { serviceOptions } from "@/lib/service-options";

const bodyLimit = 12_000;
const rateWindowMs = 15 * 60 * 1000;
const rateLimit = 5;
const officialEnquiryRecipient = "reachout@enocite.com";
const requestCounts = new Map<string, { count: number; resetAt: number }>();

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  headers?: HeadersInit,
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

function getClientKey(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const address =
    request.headers.get("x-real-ip") ?? forwarded?.split(",")[0]?.trim();
  return address || "unknown";
}

function isRateLimited(request: NextRequest) {
  const now = Date.now();
  const key = getClientKey(request);
  if (!requestCounts.has(key) && requestCounts.size >= 1000) {
    for (const [key, record] of requestCounts) {
      if (record.resetAt <= now) requestCounts.delete(key);
    }
    while (requestCounts.size >= 1000) {
      const oldestKey = requestCounts.keys().next().value;
      if (oldestKey === undefined) break;
      requestCounts.delete(oldestKey);
    }
  }

  const current = requestCounts.get(key);
  if (!current || current.resetAt <= now) {
    requestCounts.set(key, { count: 1, resetAt: now + rateWindowMs });
    return false;
  }
  if (current.count >= rateLimit) return true;

  current.count += 1;
  return false;
}

function formatEnquiry(enquiry: Enquiry, submittedAt: Date) {
  const service =
    serviceOptions.find((option) => option.value === enquiry.service)?.label ??
    enquiry.service;
  return [
    `Submitted at (UTC): ${submittedAt.toISOString()}`,
    `Client name: ${enquiry.name}`,
    `Client email: ${enquiry.email}`,
    `Service: ${service}`,
    `Organisation or subject: ${enquiry.organisation || "Not provided"}`,
    `Preferred contact: ${enquiry.preferredContact}`,
    `Project description:\n${enquiry.message}`,
    `Existing article URL: ${enquiry.articleUrl || "Not provided"}`,
    `Wikipedia draft URL: ${enquiry.draftUrl || "Not provided"}`,
    `Discussion URL: ${enquiry.discussionUrl || "Not provided"}`,
    `Additional context:\n${enquiry.supportingInformation || "Not provided"}`,
  ].join("\n\n");
}

async function sendEmail(
  apiKey: string,
  from: string,
  to: string,
  subject: string,
  text: string,
  replyTo?: string,
) {
  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `ENOCITE <${from}>`,
        to: [to],
        subject,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    console.error("Enquiry email provider request failed.");
    return false;
  }

  if (!response.ok) {
    console.error(`Enquiry email provider returned ${response.status}.`);
    return false;
  }
  return true;
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return jsonResponse({ message: "This request could not be verified." }, 403);
  }
  try {
    if (new URL(origin).origin !== request.nextUrl.origin) {
      return jsonResponse(
        { message: "This request could not be verified." },
        403,
      );
    }
  } catch {
    return jsonResponse({ message: "This request could not be verified." }, 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonResponse({ message: "Unsupported request format." }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > bodyLimit) {
    return jsonResponse({ message: "The enquiry is too large to submit." }, 413);
  }

  if (isRateLimited(request)) {
    return jsonResponse(
      { message: "Too many attempts. Please wait a little before trying again." },
      429,
      { "Retry-After": String(Math.ceil(rateWindowMs / 1000)) },
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ message: "The enquiry could not be read." }, 400);
  }
  if (rawBody.length > bodyLimit) {
    return jsonResponse({ message: "The enquiry is too large to submit." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ message: "Enter the required enquiry details." }, 400);
  }

  if (
    body &&
    typeof body === "object" &&
    !Array.isArray(body) &&
    typeof (body as Record<string, unknown>).website === "string" &&
    (body as Record<string, unknown>).website
  ) {
    return jsonResponse({ message: "The enquiry could not be accepted." }, 400);
  }

  const { data: enquiry, errors } = validateEnquiry(body);
  if (!enquiry) {
    return jsonResponse(
      { message: "Check the highlighted fields and try again.", fields: errors },
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const configuredTo = process.env.ENQUIRY_TO_EMAIL?.trim().toLowerCase();
  const to = configuredTo ?? officialEnquiryRecipient;
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const configurationErrors: string[] = [];
  if (!apiKey) configurationErrors.push("RESEND_API_KEY is missing");
  if (!configuredTo) {
    configurationErrors.push("ENQUIRY_TO_EMAIL is missing");
  } else if (configuredTo !== officialEnquiryRecipient) {
    configurationErrors.push(
      `ENQUIRY_TO_EMAIL must be ${officialEnquiryRecipient}`,
    );
  }
  if (!from) {
    configurationErrors.push("ENQUIRY_FROM_EMAIL is missing");
  } else if (!isValidEmailAddress(from) || /[\r\n]/.test(from)) {
    configurationErrors.push("ENQUIRY_FROM_EMAIL must be a valid sender address");
  }

  if (
    configurationErrors.length > 0 ||
    !apiKey ||
    !configuredTo ||
    !from
  ) {
    const diagnostic =
      configurationErrors.join("; ") || "Provider configuration is incomplete";
    console.error(
      `Enquiry delivery configuration error: ${diagnostic}.`,
    );
    return jsonResponse(
      {
        message:
          "The enquiry service is not configured yet, so your message was not sent. Please email reachout@enocite.com or contact us on WhatsApp.",
      },
      503,
    );
  }

  const serviceLabel =
    serviceOptions.find((option) => option.value === enquiry.service)?.label ??
    enquiry.service;
  const details = formatEnquiry(enquiry, new Date());
  const internalSent = await sendEmail(
    apiKey,
    from,
    to,
    `New ENOCITE enquiry: ${serviceLabel}`,
    details,
    enquiry.email,
  );
  if (!internalSent) {
    return jsonResponse(
      {
        message:
          "We could not deliver your enquiry. It has not been confirmed as received; please try again later.",
      },
      502,
    );
  }

  const acknowledgementSent = await sendEmail(
    apiKey,
    from,
    enquiry.email,
    "We have received your enquiry | ENOCITE",
    [
      `Hello ${enquiry.name},`,
      "",
      "Thank you for contacting ENOCITE. We have received your enquiry and will review the information you provided.",
      `The service selected was: ${serviceLabel}.`,
      "",
      "This message confirms receipt only. It does not confirm that a project will be accepted, indicate an assessment outcome, or promise a response timeframe.",
      "",
      "ENOCITE",
    ].join("\n"),
  );
  if (!acknowledgementSent) {
    return jsonResponse(
      {
        message:
          "Your enquiry reached ENOCITE, but we could not send the acknowledgement email. Please do not submit it again; ENOCITE has received it.",
      },
      502,
    );
  }

  return jsonResponse(
    { message: "Your enquiry has been received. We will review the information you provided." },
    200,
  );
}
