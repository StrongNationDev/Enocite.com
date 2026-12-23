"use client";

import { useState, type FormEvent } from "react";

export default function ConsultationForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "This enquiry form is not connected yet. Your information has not been sent.",
    );
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="eyebrow">Start a conversation</p>
          <h2>Tell us what you need to understand.</h2>
          <p>
            Share a little context and the kind of support you are looking for.
            This form is a frontend template only; it does not send or store
            your information.
          </p>
        </div>
        <form className="consultation-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="enquiry-name">Your name</label>
            <input
              autoComplete="name"
              id="enquiry-name"
              maxLength={100}
              name="name"
              required
            />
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
            />
          </div>
          <div className="form-field form-field--wide">
            <label htmlFor="enquiry-service">What would you like help with?</label>
            <select defaultValue="" id="enquiry-service" name="service" required>
              <option disabled value="">
                Select a topic
              </option>
              <option>Notability or eligibility assessment</option>
              <option>Independent source research</option>
              <option>Article drafting or editing</option>
              <option>Declined draft or deletion discussion review</option>
              <option>Editorial consultation</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div className="form-field form-field--wide">
            <label htmlFor="enquiry-message">A little about your project</label>
            <textarea
              id="enquiry-message"
              maxLength={2000}
              minLength={20}
              name="message"
              placeholder="Please avoid confidential or sensitive information."
              required
              rows={5}
            />
          </div>
          <p className="form-note">
            Please do not include passwords, payment details or sensitive
            identity information. Messages are limited to 20–2,000 characters.
          </p>
          <div className="form-submit-row">
            <button className="button button--copper" type="submit">
              Validate enquiry <span aria-hidden="true">→</span>
            </button>
            <p className="form-status" aria-live="polite" role="status">
              {status}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
