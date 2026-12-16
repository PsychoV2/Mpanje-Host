import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import Notice from "@/components/Notice";
export const metadata: Metadata = { title: "Log in" };
export default function Login() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="mb-6 text-2xl font-bold text-navy">Log in</h1>
      <div className="mb-4"><Notice>Customer accounts are not live yet. This form is an interface preview.</Notice></div>
      <AuthForm mode="login" />
      <p className="mt-6 text-sm">New here? <Link href="/register" className="underline">Create an account</Link></p>
    </div>
  );
}
