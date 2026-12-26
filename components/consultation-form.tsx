"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  isServiceOption,
  serviceOptions,
  type ServiceOptionValue,
} from "@/lib/service-options";
import type { EnquiryField } from "@/lib/enquiry-validation";
import { useAnalytics } from "@/components/analytics-provider";

type FormField = EnquiryField | "website";
type FieldErrors = Partial<Record<FormField, string>>;

type SubmissionResponse = {
  message?: string;
  fields?: FieldErrors;
};

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;
  return (
    <span className="form-field-error" id={id}>
      {message}
    </span>
  );
}

export default function ConsultationForm() {
  const [selectedService, setSelectedService] = useState<
    ServiceOptionValue | ""
  >("");
  const [status, setStatus] = useState("");
  const [statusIsError, setStatusIsError] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const formStartTracked = useRef(false);
  const { track } = useAnalytics();

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get(
      "service",
    );

    if (isServiceOption(requestedService)) {
      setSelectedService(requestedService);
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    setSubmitting(true);
    setStatus("");
    setErrors({});
    setStatusIsError(false);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      let result: SubmissionResponse;
      try {
        result = (await response.json()) as SubmissionResponse;
      } catch {
        setStatus(
          "We could not confirm the submission. Please try again later.",
        );
        setStatusIsError(true);
        return;
      }

      if (!response.ok) {
        setErrors(result.fields ?? {});
        setStatus(
          result.message ??
            "We could not confirm the submission. Please review the form and try again.",
        );
        setStatusIsError(true);
        return;
      }

      setStatus(
        result.message ??
          "Your enquiry has been received. We will review the information you provided.",
      );
      setStatusIsError(false);
      track("generate_lead", { service: selectedService });
      form.reset();
      setSelectedService("");
      formStartTracked.current = false;
    } catch {
      setStatus(
        "We could not connect to the enquiry service. Your message was not confirmed as sent. Please try again.",
      );
      setStatusIsError(true);
    } finally {
      setSubmitting(false);
    }
  }

  function fieldAttributes(field: EnquiryField) {
    const errorId = `enquiry-${field}-error`;
    return {
      "aria-invalid": errors[field] ? true : undefined,
      "aria-describedby": errors[field] ? errorId : undefined,
    };
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="eyebrow">Start a conversation</p>
          <h2>Tell us what you need to understand.</h2>
          <p>
            Share a little context and the kind of support you are looking for.
            ENOCITE will review your enquiry and the work requested.
          </p>
        </div>
        <form
          className="consultation-form"
          onSubmit={handleSubmit}
          onFocusCapture={() => {
            if (formStartTracked.current) return;
            formStartTracked.current = true;
            track("enquiry_form_start", {
              ...(selectedService ? { service: selectedService } : {}),
            });
          }}
          aria-busy={submitting}
        >
          <div className="form-field">
            <label htmlFor="enquiry-name">Full name</label>
            <input
              autoComplete="name"
              id="enquiry-name"
              maxLength={100}
              name="name"
              required
              {...fieldAttributes("name")}
            />
            <FieldError id="enquiry-name-error" message={errors.name} />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-email">Email address</label>
            <input
              autoComplete="email"
              id="enquiry-email"
              maxLength={254}
              name="email"
              required
              type="email"
              {...fieldAttributes("email")}
            />
            <FieldError id="enquiry-email-error" message={errors.email} />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-service">Service requested</label>
            <select
              id="enquiry-service"
              name="service"
              onChange={(event) =>
                setSelectedService(
                  isServiceOption(event.currentTarget.value)
                    ? event.currentTarget.value
                    : "",
                )
              }
              required
              value={selectedService}
              {...fieldAttributes("service")}
            >
              <option disabled value="">
                Select a service
              </option>
              {serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <FieldError id="enquiry-service-error" message={errors.service} />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-organisation">
              Subject or organisation name
            </label>
            <input
              autoComplete="organization"
              id="enquiry-organisation"
              maxLength={160}
              name="organisation"
              required
              {...fieldAttributes("organisation")}
            />
            <FieldError
              id="enquiry-organisation-error"
              message={errors.organisation}
            />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-article-url">
              Existing Wikipedia article URL <span>(optional)</span>
            </label>
            <input
              id="enquiry-article-url"
              maxLength={2048}
              name="articleUrl"
              placeholder="https://"
              type="url"
              {...fieldAttributes("articleUrl")}
            />
            <FieldError
              id="enquiry-articleUrl-error"
              message={errors.articleUrl}
            />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-draft-url">
              Wikipedia draft URL <span>(optional)</span>
            </label>
            <input
              id="enquiry-draft-url"
              maxLength={2048}
              name="draftUrl"
              placeholder="https://"
              type="url"
              {...fieldAttributes("draftUrl")}
            />
            <FieldError id="enquiry-draftUrl-error" message={errors.draftUrl} />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-discussion-url">
              Relevant discussion URL <span>(optional)</span>
            </label>
            <input
              id="enquiry-discussion-url"
              maxLength={2048}
              name="discussionUrl"
              placeholder="https://"
              type="url"
              {...fieldAttributes("discussionUrl")}
            />
            <FieldError
              id="enquiry-discussionUrl-error"
              message={errors.discussionUrl}
            />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-preferred-contact">
              Preferred contact method <span>(optional)</span>
            </label>
            <select
              id="enquiry-preferred-contact"
              name="preferredContact"
              defaultValue="email"
              {...fieldAttributes("preferredContact")}
            >
              <option value="email">Email</option>
              <option value="video-call">Email or video call</option>
              <option value="other">Other (explain below)</option>
            </select>
            <FieldError
              id="enquiry-preferredContact-error"
              message={errors.preferredContact}
            />
          </div>
          <div className="form-field form-field--wide">
            <label htmlFor="enquiry-message">Brief project description</label>
            <textarea
              id="enquiry-message"
              maxLength={1500}
              minLength={20}
              name="message"
              placeholder="What are you looking to have researched, drafted, reviewed or edited?"
              required
              rows={4}
              {...fieldAttributes("message")}
            />
            <FieldError id="enquiry-message-error" message={errors.message} />
          </div>
          <div className="form-field form-field--wide">
            <label htmlFor="enquiry-supporting-information">
              Additional project context <span>(optional)</span>
            </label>
            <textarea
              id="enquiry-supporting-information"
              maxLength={2000}
              name="supportingInformation"
              placeholder="Relevant public source links or other useful context. Do not include confidential or sensitive information."
              rows={3}
              {...fieldAttributes("supportingInformation")}
            />
            <FieldError
              id="enquiry-supportingInformation-error"
              message={errors.supportingInformation}
            />
          </div>
          <div className="form-honeypot" aria-hidden="true">
            <label htmlFor="enquiry-website">Leave this field empty</label>
            <input
              autoComplete="off"
              id="enquiry-website"
              name="website"
              tabIndex={-1}
            />
          </div>
          <p className="form-note">
            Do not include passwords, payment details, confidential material or
            sensitive identity information. If accepted, your enquiry is emailed
            to ENOCITE and an acknowledgement is sent to your address. The form
            confirms receipt only after both emails are accepted by the email
            service. Read our{" "}
            <Link href="/privacy-policy/">privacy policy</Link> and{" "}
            <Link href="/terms-of-service/">terms of service</Link>.
          </p>
          <div className="form-submit-row">
            <button
              className="button button--copper"
              disabled={submitting}
              type="submit"
            >
              {submitting ? "Sending enquiry…" : "Send enquiry"}{" "}
              <span aria-hidden="true">{submitting ? "" : "→"}</span>
            </button>
            <p
              className={`form-status${statusIsError ? " form-status--error" : ""}`}
              aria-live={statusIsError ? "assertive" : "polite"}
              role={statusIsError ? "alert" : "status"}
            >
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
