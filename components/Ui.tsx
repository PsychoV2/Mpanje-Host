import Link from "next/link";
import { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { faqs, services } from "@/config/site";
export const Section = ({ title, intro, children, tone = "white" }: { title?: string; intro?: string; children: ReactNode; tone?: "white" | "mist" }) => (
  <section className={tone === "mist" ? "bg-mist" : "bg-white"}>
    <div className="mx-auto max-w-6xl px-4 py-14">
      {title && <h2 className="text-2xl font-bold text-navy sm:text-3xl">{title}</h2>}
      {intro && <p className="mt-2 max-w-2xl text-slate-600">{intro}</p>}
      <div className={title ? "mt-8" : ""}>{children}</div>
    </div>
  </section>
);
export const PageHero = ({ title, text, children }: { title: string; text: string; children?: ReactNode }) => (
  <div className="bg-gradient-to-br from-navy to-navy-2 text-white">
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-200">{text}</p>
      {children && <div className="mt-8">{children}</div>}
    </div>
  </div>
);
export const Button = ({ href, children, ghost }: { href: string; children: ReactNode; ghost?: boolean }) => (
  <Link href={href} className={`inline-block rounded-lg px-5 py-3 text-sm font-semibold ${ghost ? "border border-white/40 text-white" : "bg-accent text-navy"}`}>{children}</Link>
);
export const ServiceGrid = () => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {services.map((s) => (
      <Link key={s.slug} href={s.href} className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-navy-2">
        <s.icon className="h-7 w-7 text-navy-2" aria-hidden /><h3 className="mt-3 font-bold">{s.title}</h3><p className="mt-1 text-sm text-slate-600">{s.summary}</p>
      </Link>
    ))}
  </div>
);
export const Faq = () => (
  <div className="max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
    {faqs.map((f) => (
      <details key={f.q} className="group p-5"><summary className="flex cursor-pointer items-center justify-between font-semibold">{f.q}<ChevronDown className="h-4 w-4 transition group-open:rotate-180" aria-hidden /></summary><p className="mt-2 text-slate-600">{f.a}</p></details>
    ))}
  </div>
);
