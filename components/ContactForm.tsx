"use client";
import { FormEvent, useState } from "react";
import Field from "./Field";
import Notice from "./Notice";
export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(f.get("name") ?? "").trim()) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(String(f.get("email") ?? ""))) next.email = "Enter a valid email address.";
    if (String(f.get("message") ?? "").trim().length < 10) next.message = "Write at least 10 characters.";
    setErrors(next);
    setDone(Object.keys(next).length === 0);
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field id="name" label="Name" autoComplete="name" error={errors.name} />
      <Field id="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">Message</label>
        <textarea id="message" name="message" rows={5} aria-invalid={!!errors.message} className="w-full rounded-lg border border-slate-300 px-3 py-3 text-base" />
        {errors.message && <p className="mt-1 text-sm text-red-700">{errors.message}</p>}
      </div>
      <button className="w-full rounded-lg bg-navy px-4 py-3 font-semibold text-white sm:w-auto">Send message</button>
      {done && <Notice>Message form is not connected to email yet. Nothing was sent.</Notice>}
    </form>
  );
}
