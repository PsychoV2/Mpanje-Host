"use client";
import { FormEvent, useState } from "react";
import { Search } from "lucide-react";
import { tlds, pricing } from "@/config/site";
import { money } from "@/lib/utils";
import Notice from "./Notice";
export default function DomainSearch() {
  const [name, setName] = useState<string | null>(null);
  const [error, setError] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = String(new FormData(e.currentTarget).get("domain") ?? "").trim().toLowerCase().replace(/\..*$/, "");
    if (!/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(v)) { setError("Use letters, numbers and hyphens only, for example mybusiness."); setName(null); return; }
    setError(""); setName(v);
  }
  return (
    <div>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row" noValidate>
        <label htmlFor="domain" className="sr-only">Domain name</label>
        <input id="domain" name="domain" placeholder="Find your domain, e.g. mybusiness" className="min-w-0 flex-1 rounded-lg px-4 py-3 text-base text-ink" aria-invalid={!!error} />
        <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-navy"><Search className="h-4 w-4" aria-hidden />Search</button>
      </form>
      {error && <p role="alert" className="mt-2 text-sm text-amber-200">{error}</p>}
      {name && (
        <div className="mt-6 rounded-2xl bg-white p-4 text-ink">
          <Notice>Demonstration only. Availability is not checked and domains cannot be registered until a registrar is connected.</Notice>
          <ul className="mt-3 divide-y divide-slate-200">
            {tlds.map((t) => (
              <li key={t.ext} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span className="break-all font-semibold">{name}{t.ext}</span>
                <span className="text-right">{money(t.price)}/yr{pricing.isSample && " (sample)"}<br /><span className="text-xs text-slate-500">Availability not checked</span></span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
