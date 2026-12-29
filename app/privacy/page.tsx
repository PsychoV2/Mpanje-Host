import type { Metadata } from "next";
import Legal from "@/components/Legal";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Privacy() {
  return <Legal title="Privacy Policy" intro="How we handle your personal information." items={[
    ["What we collect", "Details you give us, such as your name, email address and messages, and the information needed to provide your services."],
    ["How we use it", "To provide and support our services, send notices about your account, and improve our website."],
    ["Payments", "Card and mobile money details are handled by our payment providers. We do not store raw card numbers."],
    ["Sharing", "We share data only with providers needed to run the service (such as payment and domain providers), or when the law requires it."],
    ["Your rights", "You can ask to see, correct or delete your personal information by contacting us."],
    ["Security", "We use reasonable technical and organisational measures to protect your data."],
  ]} />;
}
