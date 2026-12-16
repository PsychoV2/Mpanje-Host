"use client";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { plans, pricing } from "@/config/site";
import { money, cx } from "@/lib/utils";
export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <div>
      <div className="mb-8 flex items-center justify-center gap-3" role="group" aria-label="Billing period">
        {[false, true].map((a) => (
          <button key={String(a)} onClick={() => setAnnual(a)} aria-pressed={annual === a} className={cx("rounded-full px-4 py-2 text-sm font-semibold", annual === a ? "bg-navy text-white" : "bg-mist")}>{a ? "Annual" : "Monthly"}</button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((p) => {
          const price = annual ? p.annual : p.monthly;
          const rows = [["Storage", p.storage], ["Bandwidth", p.bandwidth], ["Websites", p.sites], ["Email accounts", p.email], ["SSL", p.ssl], ["Backups", p.backups], ["Support", p.support]];
          return (
            <article key={p.id} className={cx("flex flex-col rounded-2xl border p-6", p.featured ? "border-accent bg-navy text-white shadow-xl" : "border-slate-200 bg-white")}>
              <h3 className="text-lg font-bold">{p.name}</h3>
              <p className={cx("text-sm", p.featured ? "text-slate-300" : "text-slate-600")}>{p.blurb}</p>
              <p className="mt-4 text-3xl font-bold">{money(price)}{price !== null && <span className="text-sm font-medium opacity-70">/{annual ? "yr" : "mo"}</span>}</p>
              {pricing.isSample && <p className="text-xs opacity-70">Sample price</p>}
              <ul className="my-6 flex-1 space-y-2 text-sm">
                {rows.map(([k, v]) => <li key={k} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-accent" aria-hidden />{k}: {v}</li>)}
              </ul>
              <Link href="/contact" className={cx("rounded-lg px-4 py-3 text-center text-sm font-semibold", p.featured ? "bg-accent text-navy" : "bg-navy text-white")}>Ask about this plan</Link>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-center text-xs text-slate-500">Packages are not connected to live servers yet. *Fair-use limits will be published before launch.</p>
    </div>
  );
}
