"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { nav } from "@/config/site";
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex" aria-label="Main">
          {nav.map((n) => <Link key={n.href} href={n.href} className="hover:text-navy-2">{n.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="text-sm font-medium">Log in</Link>
          <Link href="/register" className="rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-2">Register</Link>
        </div>
        <button className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 pb-4 lg:hidden" aria-label="Mobile">
          {[...nav, { label: "Log in", href: "/login" }, { label: "Register", href: "/register" }].map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-base font-medium">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
