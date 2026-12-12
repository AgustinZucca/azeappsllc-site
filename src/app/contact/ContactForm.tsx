"use client";

import { useState } from "react";

/** Each topic goes to the inbox that handles it. */
const topics = [
  { value: "general", label: "General inquiry", to: "admin@azeappsllc.com" },
  { value: "tranqui", label: "Tranqui support", to: "tranquiapp@azeappsllc.com" },
  { value: "nightlog", label: "Nightlog support", to: "support@azeappsllc.com" },
  { value: "partnership", label: "Partnership / Business", to: "admin@azeappsllc.com" },
  { value: "press", label: "Press / Media", to: "admin@azeappsllc.com" },
  { value: "other", label: "Other", to: "admin@azeappsllc.com" },
];

/**
 * The site is a static export with no server to receive messages, so the form
 * opens the visitor's email app with the message ready to send. Nothing is
 * sent or stored by the site itself.
 */
export default function ContactForm() {
  const [opened, setOpened] = useState<{ to: string } | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const topic = topics.find((t) => t.value === form.get("topic")) ?? topics[0];
    const name = String(form.get("name") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const subject = `${topic.label}${name ? ` from ${name}` : ""}`;
    const body = `${message}\n\n${name}`.trim();
    window.location.href = `mailto:${topic.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened({ to: topic.to });
  }

  const field =
    "w-full rounded-lg border border-navy/20 bg-white px-4 py-3 text-navy text-base focus:outline-none focus:ring-2 focus:ring-navy/40";
  const label = "block text-navy font-medium mb-1.5 text-sm";

  return (
    <div className="bg-white rounded-2xl border border-navy/10 p-6 md:p-8">
      <h2 className="font-serif text-xl font-bold text-navy mb-6">Send a message</h2>
      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className={label}>
              Name
            </label>
            <input id="name" name="name" type="text" autoComplete="name" required className={`${field} h-12`} />
          </div>
          <div>
            <label htmlFor="topic" className={label}>
              Topic
            </label>
            <select id="topic" name="topic" required defaultValue="" className={`${field} h-12`}>
              <option value="" disabled>
                Choose a topic
              </option>
              {topics.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="message" className={label}>
            Message
          </label>
          <textarea id="message" name="message" rows={6} required className={field} />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <button
            type="submit"
            className="bg-navy text-cream px-6 py-3 rounded-lg font-medium hover:bg-navy-light transition-colors text-base"
          >
            Open in my email app
          </button>
          <p className="text-sm text-navy/60 m-0">Your email app opens with the message ready to send.</p>
        </div>
      </form>

      {opened && (
        <p className="mt-6 text-sm text-navy/70 leading-relaxed" aria-live="polite">
          If your email app didn&apos;t open, write to us at{" "}
          <a href={`mailto:${opened.to}`} className="text-navy underline underline-offset-2">
            {opened.to}
          </a>
          .
        </p>
      )}
    </div>
  );
}
