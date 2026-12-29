import Link from "next/link";
import { Check } from "lucide-react";
import { emailPlans } from "@/config/site";
import { money, cx } from "@/lib/utils";
export default function EmailPlans() {
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-3">
        {emailPlans.map((p) => (
          <article key={p.id} className={cx("flex flex-col rounded-2xl border p-6", p.featured ? "border-accent bg-navy text-white shadow-xl" : "border-slate-200 bg-white")}>
            <h3 className="text-lg font-bold">{p.name}</h3>
            <p className="mt-4 text-3xl font-bold">{money(p.monthly)}<span className="text-sm font-medium opacity-70">/mo</span></p>
            <p className="text-xs opacity-70">Sample price</p>
            <ul className="my-6 flex-1 space-y-2 text-sm">
              {[p.mailboxes, p.storage, p.extras].map((v) => <li key={v} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-accent" aria-hidden />{v}</li>)}
            </ul>
            <Link href="/contact" className={cx("rounded-lg px-4 py-3 text-center text-sm font-semibold", p.featured ? "bg-accent text-navy" : "bg-navy text-white")}>Ask about this plan</Link>
          </article>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-slate-500">Email plans are not connected to a live email provider yet. Specifications are samples.</p>
    </div>
  );
}
