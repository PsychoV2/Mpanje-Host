"use client";
import Link from "next/link";
import { FormEvent, useState } from "react";
import Field from "./Field";
import Notice from "./Notice";
type Errors = Partial<Record<"email" | "password" | "confirm", string>>;
export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim(), password = String(f.get("password") ?? ""), confirm = String(f.get("confirm") ?? "");
    const next: Errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (password.length < 8) next.password = "Use at least 8 characters.";
    if (mode === "register" && confirm !== password) next.confirm = "Passwords do not match.";
    setErrors(next);
    setDone(Object.keys(next).length === 0);
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field id="email" label="Email" type="email" autoComplete="email" error={errors.email} />
      <Field id="password" label="Password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} error={errors.password} />
      {mode === "register" && <Field id="confirm" label="Confirm password" type="password" autoComplete="new-password" error={errors.confirm} />}
      {mode === "login" && <Link href="/contact" className="block text-sm text-navy-2 underline">Forgot password?</Link>}
      <button className="w-full rounded-lg bg-navy px-4 py-3 font-semibold text-white">{mode === "login" ? "Log in" : "Create account"}</button>
      {done && <Notice>Form is valid, but accounts are not connected yet. Nothing was sent or saved.</Notice>}
    </form>
  );
}
