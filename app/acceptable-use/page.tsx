import type { Metadata } from "next";
import Legal from "@/components/Legal";
export const metadata: Metadata = { title: "Acceptable Use Policy" };
export default function Aup() {
  return <Legal title="Acceptable Use Policy" intro="What you may and may not do on our services." items={[
    ["Not allowed", "Illegal content, phishing, malware, spam or bulk unsolicited email, copyright infringement, attacks on other systems, and content that exploits or harms others."],
    ["Resource use", "Do not use shared services in a way that harms other customers. Fair-use limits will be published with each plan."],
    ["Reporting abuse", "Send abuse reports to our contact email so we can act quickly."],
    ["Enforcement", "We may suspend or remove content or services that break this policy, with or without notice when needed to protect others."],
  ]} />;
}
