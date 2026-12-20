"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";

const inputClass =
  "w-full rounded-[10px] border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted outline-none transition-colors duration-150 focus:border-accent";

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
    const body = `${message}\n\n${name}${from ? ` (${from})` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="grid gap-2">
        <span className="text-sm font-medium text-ink">Name</span>
        <input name="name" required autoComplete="name" placeholder="Your name" className={inputClass} />
      </label>
      <label className="grid gap-2">
        <span className="text-sm font-medium text-ink">Email</span>
        <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={inputClass} />
      </label>
      <label className="grid gap-2 sm:col-span-2">
        <span className="text-sm font-medium text-ink">Subject</span>
        <input name="subject" placeholder="Project collaboration" className={inputClass} />
      </label>
      <label className="grid gap-2 sm:col-span-2">
        <span className="text-sm font-medium text-ink">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="What do you need built?"
          className={`${inputClass} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-primary px-5 font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.98]"
        >
          Send message <Send className="size-[18px]" />
        </button>
        <p role="status" className="text-sm text-muted">
          {sent ? "Your mail app should open now" : ""}
        </p>
      </div>
    </form>
  );
}
