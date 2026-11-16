"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { stadium } from "@/lib/stadium";

export function ContactForm() {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const draftLink = useRef<HTMLAnchorElement>(null);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const phone = String(fields.get("phone") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();

    if (!name || !message) {
      setError(!name ? "Enter your name." : "Enter a message for the stadium.");
      form.querySelector<HTMLElement>(!name ? "#contact-name" : "#contact-message")?.focus();
      return;
    }

    const body = [message, "", `Name: ${name}`, `Email: ${email}`, ...(phone ? [`Phone: ${phone}`] : [])].join("\r\n");
    setDraft(`mailto:${stadium.email}?subject=${encodeURIComponent("Bangla Boxing Stadium enquiry")}&body=${encodeURIComponent(body)}`);
    requestAnimationFrame(() => draftLink.current?.focus());
  }

  return (
    <form method="post" onSubmit={prepareEmail} onChange={() => { setDraft(""); setError(""); }} className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor="contact-name" className="text-sm font-semibold">Name</label>
          <input id="contact-name" name="name" required autoComplete="name" maxLength={100} className="field" />
        </div>
        <div className="grid gap-1.5">
          <label htmlFor="contact-email" className="text-sm font-semibold">Email</label>
          <input id="contact-email" name="email" type="email" required autoComplete="email" maxLength={254} className="field" />
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <label htmlFor="contact-phone" className="text-sm font-semibold">Phone Number <span className="text-xs font-normal text-neutral-600">(optional)</span></label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={32} className="field" />
        </div>
        <div className="grid gap-1.5 sm:col-span-2">
          <label htmlFor="contact-message" className="text-sm font-semibold">Message</label>
          <textarea id="contact-message" name="message" required rows={5} maxLength={1200} className="field resize-y py-3" />
        </div>
      </div>
      {error && <p role="alert" className="mt-4 text-sm font-medium text-brand">{error}</p>}
      {draft ? (
        <div className="mt-5 rounded-lg bg-mist p-4">
          <p role="status" className="text-sm leading-relaxed text-neutral-700">Your message is ready. Open it in your email app to send it to the stadium.</p>
          <a href={draft} ref={draftLink} className="button button-primary mt-3">Open Email Draft <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      ) : <button type="submit" disabled={!ready} className="button button-primary mt-5 disabled:opacity-60">Prepare Email <Mail size={16} aria-hidden="true" /></button>}
    </form>
  );
}
