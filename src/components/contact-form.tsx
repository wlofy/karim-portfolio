"use client";

import { useState } from "react";
import { site } from "@/lib/content";

const fieldBase =
  "w-full rounded-2xl border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40";

const labelBase = "block text-sm font-medium text-ink-soft";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const company = String(data.get("company") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `New project inquiry from ${name || "your site"}`;
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      "",
      message,
    ].filter((line) => line !== null);

    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    window.location.href = mailto;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      action={`mailto:${site.email}`}
      method="post"
      encType="text/plain"
      className="rounded-3xl border border-line bg-paper-2/40 p-6 sm:p-8"
      noValidate
    >
      <div className="grid gap-6">
        <div className="grid gap-2">
          <label htmlFor="name" className={labelBase}>
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your name"
            className={fieldBase}
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="email" className={labelBase}>
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            className={fieldBase}
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="company" className={labelBase}>
            Company <span className="text-muted">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Brand or organization"
            className={fieldBase}
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="message" className={labelBase}>
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="What are you working on, and what does success look like?"
            className={`${fieldBase} resize-y`}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Send message</span>
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
          <p
            role="status"
            aria-live="polite"
            className="text-sm text-muted"
          >
            {sent
              ? "Opening your email app — hit send to reach me."
              : "Opens in your email app. No account needed."}
          </p>
        </div>
      </div>
    </form>
  );
}
