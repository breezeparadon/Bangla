"use client";

import { type FormEvent, useEffect, useState } from "react";

const dialCodes = [
  ["Thailand", "+66"], ["Australia", "+61"], ["Canada", "+1"], ["China", "+86"], ["France", "+33"],
  ["Germany", "+49"], ["Hong Kong", "+852"], ["India", "+91"], ["Indonesia", "+62"], ["Israel", "+972"],
  ["Japan", "+81"], ["Malaysia", "+60"], ["Netherlands", "+31"], ["New Zealand", "+64"],
  ["Philippines", "+63"], ["Russia", "+7"], ["Singapore", "+65"], ["South Korea", "+82"], ["Spain", "+34"],
  ["Sweden", "+46"], ["Taiwan", "+886"], ["United Arab Emirates", "+971"], ["United Kingdom", "+44"],
  ["United States", "+1"], ["Vietnam", "+84"],
] as const;

export type GuestDetails = { name: string; country: string; customCode: string; phone: string; email: string };
export const emptyDetails: GuestDetails = { name: "", country: "Thailand", customCode: "", phone: "", email: "" };

export function dialCodeFor(details: GuestDetails) {
  return details.country === "Other" ? details.customCode.trim() : dialCodes.find(([country]) => country === details.country)?.[1] ?? "";
}

export function CheckoutDetails({ details, onChange, onContinue, actions }: {
  details: GuestDetails;
  onChange: (details: GuestDetails) => void;
  onContinue: (details: GuestDetails) => void;
  actions: React.ReactNode;
}) {
  const [error, setError] = useState<{ field: "name" | "phone" | "code"; message: string } | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const update = (field: keyof GuestDetails, value: string) => {
    setError(null);
    onChange({ ...details, [field]: value });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = details.name.trim();
    const phone = details.phone.trim();
    const code = dialCodeFor(details);
    const numberLength = code.length - 1 + phone.replace(/\D/g, "").length;
    const issue = !name ? { field: "name", message: "Enter your full name." } as const
      : !/^\+[1-9]\d{0,2}$/.test(code) ? { field: "code", message: "Enter a calling code such as +66." } as const
      : !/^[\d() .-]+$/.test(phone) || numberLength < 7 || numberLength > 15
        ? { field: "phone", message: "Enter a valid phone number without the country code." } as const
        : null;
    if (issue) {
      setError(issue);
      form.querySelector<HTMLInputElement>(`[name="${issue.field}"]`)?.focus();
      return;
    }
    onContinue({ ...details, name, phone, email: details.email.trim(), customCode: details.customCode.trim() });
  };

  return (
    <form method="post" onSubmit={submit} className="mt-5 space-y-5">
      <div className="grid gap-1.5">
        <label htmlFor="guest-name" className="text-sm font-semibold">Full name</label>
        <input id="guest-name" name="name" autoComplete="name" maxLength={100} required value={details.name} onChange={(event) => update("name", event.target.value)} aria-invalid={error?.field === "name" || undefined} aria-describedby={error?.field === "name" ? "guest-error" : undefined} className="field" />
      </div>
      <fieldset className="min-w-0">
        <legend className="text-sm font-semibold">Phone number</legend>
        <div className="mt-1.5 grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="grid gap-1">
            <label htmlFor="guest-country" className="text-xs text-neutral-600">Country calling code</label>
            <select id="guest-country" name="country" autoComplete="tel-country-code" value={details.country} onChange={(event) => update("country", event.target.value)} className="field">
              {dialCodes.map(([country, code]) => <option key={country} value={country}>{country} ({code})</option>)}
              <option value="Other">Other calling code</option>
            </select>
          </div>
          <div className="grid gap-1">
            <label htmlFor="guest-phone" className="text-xs text-neutral-600">Local number</label>
            <input id="guest-phone" name="phone" type="tel" autoComplete="tel-national" maxLength={25} required value={details.phone} onChange={(event) => update("phone", event.target.value)} aria-invalid={error?.field === "phone" || undefined} aria-describedby={error?.field === "phone" ? "guest-error" : undefined} className="field" />
          </div>
        </div>
        {details.country === "Other" && (
          <div className="mt-2 grid max-w-44 gap-1">
            <label htmlFor="guest-code" className="text-xs text-neutral-600">Calling code</label>
            <input id="guest-code" name="code" type="tel" placeholder="+66" autoComplete="tel-country-code" maxLength={4} required value={details.customCode} onChange={(event) => update("customCode", event.target.value)} aria-invalid={error?.field === "code" || undefined} aria-describedby={error?.field === "code" ? "guest-error" : undefined} className="field" />
          </div>
        )}
      </fieldset>
      <div className="grid gap-1.5">
        <label htmlFor="guest-email" className="text-sm font-semibold">Email</label>
        <input id="guest-email" name="email" type="email" autoComplete="email" maxLength={254} required value={details.email} onChange={(event) => update("email", event.target.value)} aria-describedby="voucher-email" className="field" />
        <p id="voucher-email" className="text-xs text-neutral-600">Your voucher goes to this address after a live booking.</p>
      </div>
      {error && <p id="guest-error" role="alert" className="text-sm font-medium text-brand">{error.message}</p>}
      <fieldset disabled={!ready} className="min-w-0 disabled:opacity-60">{actions}</fieldset>
    </form>
  );
}
