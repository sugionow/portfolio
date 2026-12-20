"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

const inputClass =
  "w-full rounded-2xl border border-line bg-bg px-5 py-4 text-ink placeholder:text-muted outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15";

// There is no backend for this site, so the form opens the visitor's mail app
// with the message pre-filled instead of posting anywhere.
export default function ContactForm({ email }: { email: string }) {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "") || `Portfolio inquiry from ${name}`;
    const message = String(data.get("message") ?? "");
    const body = `${message}\n\n— ${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-ink">Name</span>
        <input name="name" required placeholder="John Carter" className={inputClass} />
      </label>
      <label className="grid gap-2">
        <span className="text-sm font-semibold text-ink">Email</span>
        <input name="email" type="email" required placeholder="example@email.com" className={inputClass} />
      </label>
      <label className="grid gap-2 sm:col-span-2">
        <span className="text-sm font-semibold text-ink">Subject</span>
        <input name="subject" placeholder="Project collaboration" className={inputClass} />
      </label>
      <label className="grid gap-2 sm:col-span-2">
        <span className="text-sm font-semibold text-ink">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell me about your project..."
          className={`${inputClass} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-on-primary shadow-card transition hover:-translate-y-0.5 hover:bg-primary-hover"
        >
          Send message <Send className="size-4" />
        </button>
        {sent && (
          <p className="text-sm text-muted">
            Your mail app should open now. Thanks for reaching out!
          </p>
        )}
      </div>
    </form>
  );
}
