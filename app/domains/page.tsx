import type { Metadata } from "next";
import DomainSearch from "@/components/DomainSearch";
import { PageHero, Section } from "@/components/Ui";
import { tlds } from "@/config/site";
import { money } from "@/lib/utils";
export const metadata: Metadata = { title: "Domain Registration", description: "Search for .com, .net, .org and .mw domain names." };
export default function Domains() {
  return (
    <>
      <PageHero title="Find the right domain name" text="Search popular extensions. This is a demonstration until a registrar is connected."><DomainSearch /></PageHero>
      <Section title="Popular extensions" intro="Sample yearly prices.">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{tlds.map((t) => <div key={t.ext} className="rounded-2xl border border-slate-200 p-5"><p className="text-2xl font-bold text-navy">{t.ext}</p><p className="text-sm text-slate-600">{money(t.price)}/yr</p></div>)}</div>
        <p className="mt-4 text-sm text-slate-600">.mw registration may need a manual process through the local registry.</p>
      </Section>
    </>
  );
}
