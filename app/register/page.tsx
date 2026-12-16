import type { Metadata } from "next";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import Notice from "@/components/Notice";
export const metadata: Metadata = { title: "Register" };
export default function Register() {
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="mb-6 text-2xl font-bold text-navy">Create an account</h1>
      <div className="mb-4"><Notice>Customer accounts are not live yet. This form is an interface preview.</Notice></div>
      <AuthForm mode="register" />
      <p className="mt-6 text-sm">Already registered? <Link href="/login" className="underline">Log in</Link></p>
    </div>
  );
}
