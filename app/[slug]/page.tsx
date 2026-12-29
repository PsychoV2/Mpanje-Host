import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import Pricing from "@/components/Pricing";
import VpsPlans from "@/components/VpsPlans";
import EmailPlans from "@/components/EmailPlans";
import { Button, Faq, PageHero, Section } from "@/components/Ui";
import { services } from "@/config/site";

const pages = services.filter((s) => s.slug !== "domains");
export const dynamicParams = false;
export const generateStaticParams = () => pages.map((s) => ({ slug: s.slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = pages.find((p) => p.slug === slug);
  return s ? { title: s.title, description: s.summary } : {};
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = pages.find((p) => p.slug === slug);
  if (!s) notFound();
  const showPricing = ["shared-hosting", "wordpress-hosting"].includes(s.slug);
  return (
    <>
      <PageHero title={s.title} text={s.summary}><Button href="/contact">Ask about {s.title}</Button></PageHero>
      <Section title="What to expect" intro="Planned features. Final specifications will be confirmed before launch.">
        <ul className="grid gap-3 sm:grid-cols-2">{s.points.map((p) => <li key={p} className="flex gap-2"><Check className="h-5 w-5 text-navy-2" aria-hidden />{p}</li>)}</ul>
      </Section>
      {showPricing ? <Section title="Packages" tone="mist"><Pricing /></Section> : s.slug === "business-email" ? <Section title="Email plans" tone="mist"><EmailPlans /></Section> : s.slug === "vps-hosting" ? <Section title="VPS plans" tone="mist"><VpsPlans /></Section> : <Section title="Pricing" tone="mist"><p className="text-slate-600">Pricing for this service is not published yet. Contact us for details.</p></Section>}
      <Section title="Questions"><Faq /></Section>
    </>
  );
}
