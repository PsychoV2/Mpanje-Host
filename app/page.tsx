import { Gauge, Headset, Lock, Wallet } from "lucide-react";
import Pricing from "@/components/Pricing";
import { Button, Faq, PageHero, Section, ServiceGrid } from "@/components/Ui";
const why = [
  { i: Wallet, t: "Affordable", d: "Plans designed for individuals and small businesses." },
  { i: Gauge, t: "Built for speed", d: "Performance is a design goal; measured results will be published once live." },
  { i: Lock, t: "Security-minded", d: "SSL, backups and isolation planned for every package." },
  { i: Headset, t: "Local support", d: "A Malawi-based team that understands your business." },
];
export default function Home() {
  return (
    <>
      <PageHero title="Power Your Online Presence with Mitambo Hosting." text="Reliable, affordable and scalable web hosting solutions for individuals, developers and businesses in Malawi and beyond.">
        <div className="flex flex-wrap gap-3"><Button href="/shared-hosting">View hosting plans</Button><Button href="/domains" ghost>Search a domain</Button></div>
      </PageHero>
      <Section title="Everything you need to get online" tone="mist"><ServiceGrid /></Section>
      <Section title="Hosting packages" intro="Sample prices while we build. Plans are not yet connected to live servers."><Pricing /></Section>
      <Section title="Why choose Mitambo" tone="mist">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{why.map((w) => <div key={w.t}><w.i className="h-7 w-7 text-navy-2" aria-hidden /><h3 className="mt-3 font-bold">{w.t}</h3><p className="mt-1 text-sm text-slate-600">{w.d}</p></div>)}</div>
      </Section>
      <Section title="Support that answers" intro="Questions about plans, migration or domains? Reach out and we will help you choose."><Button href="/contact">Contact support</Button></Section>
      <Section title="Frequently asked questions" tone="mist"><Faq /></Section>
    </>
  );
}
