import { isServiceOption, type ServiceOptionValue } from "@/lib/service-options";

export type EnquiryField =
  | "name"
  | "email"
  | "service"
  | "organisation"
  | "message"
  | "articleUrl"
  | "draftUrl"
  | "discussionUrl"
  | "preferredContact"
  | "supportingInformation";

export type Enquiry = {
  name: string;
  email: string;
  service: ServiceOptionValue;
  organisation: string;
  message: string;
  articleUrl: string;
  draftUrl: string;
  discussionUrl: string;
  preferredContact: "email" | "video-call" | "other";
  supportingInformation: string;
};

export type EnquiryValidation = {
  data?: Enquiry;
  errors: Partial<Record<EnquiryField, string>>;
};

const fieldLimits: Record<EnquiryField, number> = {
  name: 100,
  email: 254,
  service: 64,
  organisation: 160,
  message: 1500,
  articleUrl: 2048,
  draftUrl: 2048,
  discussionUrl: 2048,
  preferredContact: 32,
  supportingInformation: 2000,
};

function readField(
  input: Record<string, unknown>,
  field: EnquiryField,
  errors: EnquiryValidation["errors"],
  required = false,
) {
  const raw = input[field];
  if (typeof raw !== "string") {
    if (required) errors[field] = "This field is required.";
    return "";
  }

  const value = raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();

  if (value.length > fieldLimits[field]) {
    errors[field] = `Please use no more than ${fieldLimits[field]} characters.`;
    return value;
  }
  if (required && value.length === 0) {
    errors[field] = "This field is required.";
  }
  return value;
}

function validateOptionalUrl(
  field: "articleUrl" | "draftUrl" | "discussionUrl",
  value: string,
  errors: EnquiryValidation["errors"],
) {
  if (!value) return;
  try {
    const url = new URL(value);
    if (
      !["http:", "https:"].includes(url.protocol) ||
      !url.hostname ||
      url.username ||
      url.password
    ) {
      errors[field] = "Enter a valid public http or https URL.";
    }
  } catch {
    errors[field] = "Enter a valid public http or https URL.";
  }
}

export function validateEnquiry(input: unknown): EnquiryValidation {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { errors: { message: "Enter the required enquiry details." } };
  }

  const fields = input as Record<string, unknown>;
  const errors: EnquiryValidation["errors"] = {};
  const name = readField(fields, "name", errors, true);
  const email = readField(fields, "email", errors, true);
  const rawService = readField(fields, "service", errors, true);
  const organisation = readField(fields, "organisation", errors, true);
  const message = readField(fields, "message", errors, true);
  const articleUrl = readField(fields, "articleUrl", errors);
  const draftUrl = readField(fields, "draftUrl", errors);
  const discussionUrl = readField(fields, "discussionUrl", errors);
  const preferredContact = readField(fields, "preferredContact", errors);
  const supportingInformation = readField(
    fields,
    "supportingInformation",
    errors,
  );

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (message && message.length < 20) {
    errors.message = "Please provide at least 20 characters of context.";
  }
  if (rawService && !isServiceOption(rawService)) {
    errors.service = "Choose one of the listed services.";
  }
  if (
    preferredContact &&
    !["email", "video-call", "other"].includes(preferredContact)
  ) {
    errors.preferredContact = "Choose one of the listed contact methods.";
  }

  validateOptionalUrl("articleUrl", articleUrl, errors);
  validateOptionalUrl("draftUrl", draftUrl, errors);
  validateOptionalUrl("discussionUrl", discussionUrl, errors);

  if (Object.keys(errors).length > 0) return { errors };

  return {
    errors,
    data: {
      name,
      email,
      service: rawService as ServiceOptionValue,
      organisation,
      message,
      articleUrl,
      draftUrl,
      discussionUrl,
      preferredContact: (preferredContact || "email") as Enquiry["preferredContact"],
      supportingInformation,
    },
  };
}

export function isValidEmailAddress(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}
