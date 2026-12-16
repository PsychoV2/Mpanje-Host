import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHero, Section } from "@/components/Ui";
import { contact, site } from "@/config/site";
export const metadata: Metadata = { title: "Contact Us" };
export default function Contact() {
  const rows = [["Email", contact.email], ["WhatsApp", contact.whatsapp], ["Phone", contact.phone], ["Support hours", contact.supportHours]];
  return (
    <>
      <PageHero title="Contact us" text="Tell us what you need and we will point you to the right plan." />
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <ContactForm />
          <dl className="space-y-3 text-sm">
            <div><dt className="font-semibold">Location</dt><dd>{site.location}</dd></div>
            {rows.map(([k, v]) => <div key={k}><dt className="font-semibold">{k}</dt><dd className="text-slate-600">{v || "Not configured yet"}</dd></div>)}
          </dl>
        </div>
      </Section>
    </>
  );
}
