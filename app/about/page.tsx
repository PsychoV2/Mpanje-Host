import type { Metadata } from "next";
import { PageHero, Section, Button } from "@/components/Ui";
import { site } from "@/config/site";
export const metadata: Metadata = { title: "About Us" };
export default function About() {
  return (
    <>
      <PageHero title={`About ${site.name}`} text="A Malawi-based hosting company building dependable infrastructure for local and international customers." />
      <Section title="What we do"><p className="max-w-2xl text-slate-700">We provide shared hosting, WordPress hosting, VPS, domains, business email and a website builder. We are building the platform step by step and will only describe features once they work.</p><div className="mt-6"><Button href="/contact">Talk to us</Button></div></Section>
    </>
  );
}
