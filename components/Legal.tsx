import { PageHero, Section } from "@/components/Ui";
import Notice from "@/components/Notice";
import { contact, site } from "@/config/site";
export default function Legal({ title, intro, items }: { title: string; intro: string; items: [string, string][] }) {
  return (
    <>
      <PageHero title={title} text={intro} />
      <Section>
        <div className="max-w-3xl space-y-6">
          <Notice>Draft for review. Have a Malawian lawyer check this page before you launch.</Notice>
          <p className="text-sm text-slate-500">Last updated: December 2026</p>
          {items.map(([h, p]) => <div key={h}><h2 className="text-lg font-bold text-navy">{h}</h2><p className="mt-1 text-slate-700">{p}</p></div>)}
          <div><h2 className="text-lg font-bold text-navy">Contact</h2><p className="mt-1 text-slate-700">{site.name}, {site.location}. Email: {contact.email || "not configured yet"}.</p></div>
        </div>
      </Section>
    </>
  );
}
