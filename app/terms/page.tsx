import type { Metadata } from "next";
import Legal from "@/components/Legal";
export const metadata: Metadata = { title: "Terms and Conditions" };
export default function Terms() {
  return <Legal title="Terms and Conditions" intro="The rules for using our website and services." items={[
    ["Using this site", "By using this website you agree to these terms. If you do not agree, please do not use it."],
    ["Services", "Hosting, domain, email and related services are described on our service pages. Plans, prices and features may change, and are confirmed at the time of order."],
    ["Accounts", "You are responsible for keeping your login details safe and for activity on your account."],
    ["Payments and renewals", "Prices, billing periods, renewal and refund terms will be shown at checkout before you pay."],
    ["Suspension", "We may suspend a service for non-payment or for breaking our Acceptable Use Policy."],
    ["Liability", "We work to keep services reliable but cannot promise they will always be uninterrupted or error free."],
    ["Changes", "We may update these terms. Continued use means you accept the updated terms."],
  ]} />;
}
