import { Cloud, Globe, Mail, Server, LayoutTemplate, Layers } from "lucide-react";
import type { Plan, Service } from "@/types";

export const site = {
  name: "Mpanje Host",
  short: "Mpanje",
  description: "Reliable, affordable and scalable web hosting solutions for individuals, developers and businesses in Malawi and beyond.",
  location: "Malawi",
};

/** Leave a value empty until you have a real one. Empty values show "not configured yet". */
export const contact = { email: "kalulukhama5@gmail.com", whatsapp: "+265997681231", phone: "", supportHours: "" };

export const pricing = { currency: "MWK", isSample: true };

export const nav = [
  { label: "Hosting", href: "/shared-hosting" },
  { label: "WordPress", href: "/wordpress-hosting" },
  { label: "VPS", href: "/vps-hosting" },
  { label: "Domains", href: "/domains" },
  { label: "Email", href: "/business-email" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services: Service[] = [
  { slug: "shared-hosting", href: "/shared-hosting", title: "Shared Web Hosting", icon: Cloud, summary: "Affordable hosting for personal sites, small businesses and portfolios.", points: ["Control panel access", "Free SSL certificate", "One-click app installs", "Email accounts included"] },
  { slug: "wordpress-hosting", href: "/wordpress-hosting", title: "WordPress Hosting", icon: Layers, summary: "Hosting tuned for WordPress sites and online shops.", points: ["WordPress-ready setup", "Caching for faster pages", "Staging and backups", "Security hardening"] },
  { slug: "vps-hosting", href: "/vps-hosting", title: "VPS Hosting", icon: Server, summary: "Dedicated resources and root access for developers and growing projects.", points: ["Root access", "Choice of Linux distributions", "Scalable CPU, RAM and storage", "Snapshots"] },
  { slug: "domains", href: "/domains", title: "Domain Registration", icon: Globe, summary: "Find and register .com, .net, .org and .mw domain names.", points: ["Search popular extensions", "DNS management", "Renewal reminders", "Transfers"] },
  { slug: "business-email", href: "/business-email", title: "Business Email Hosting", icon: Mail, summary: "Email on your own domain, such as you@yourcompany.com.", points: ["Custom domain addresses", "Spam filtering", "Webmail and mobile access", "Shared calendars"] },
  { slug: "website-builder", href: "/website-builder", title: "Website Builder", icon: LayoutTemplate, summary: "Build a professional website without writing code.", points: ["Drag-and-drop editing", "Mobile-ready templates", "Connect your own domain", "Built-in SEO tools"] },
];

/** SAMPLE prices only. Replace before launch; set a value to null to show "Contact us". */
export const plans: Plan[] = [
  { id: "starter", name: "Starter Hosting", blurb: "For a first website.", monthly: 4500, annual: 180000, storage: "10 GB SSD", bandwidth: "Contact us", sites: "1 website", email: "5 accounts", ssl: "Included", backups: "Weekly", support: "Email support" },
  { id: "business", name: "Business Hosting", blurb: "For growing businesses.", monthly: 9500, annual: 1080000, storage: "50 GB SSD", bandwidth: "Contact us", sites: "10 websites", email: "25 accounts", ssl: "Included", backups: "Daily", support: "Priority support", featured: true },
  { id: "premium", name: "Premium Hosting", blurb: "For agencies and busy sites.", monthly: null, annual: null, storage: "100 GB SSD", bandwidth: "Contact us", sites: "Unlimited sites*", email: "100 accounts", ssl: "Included", backups: "Daily", support: "Priority support" },
];

/** SAMPLE yearly prices in MWK. */
export const tlds = [
  { ext: ".com", price: 18000 }, { ext: ".net", price: 20000 }, { ext: ".org", price: 20000 }, { ext: ".mw", price: null as number | null },
];

export const faqs = [
  { q: "Are these prices final?", a: "No. Prices on this site are sample values while the platform is being built." },
  { q: "Can I buy hosting online yet?", a: "Not yet. Ordering, payments and automatic account setup are planned for a later milestone." },
  { q: "Can I register a domain here?", a: "Not yet. Domain search is a demonstration until a registrar is connected." },
  { q: "How do I reach support?", a: "Use the contact page. Contact details will be published when they are confirmed." },
];

/** SAMPLE VPS plans in MWK per month. Replace specs and prices once your server costs are known. */
export const vpsPlans = [
  { id: "vps-start", name: "VPS Start", monthly: 33000, cpu: "2 vCPU", ram: "4 GB RAM", storage: "60 GB SSD", os: "Linux" },
  { id: "vps-grow", name: "VPS Grow", monthly: 55000, cpu: "4 vCPU", ram: "8 GB RAM", storage: "120 GB SSD", os: "Linux", featured: true },
  { id: "vps-scale", name: "VPS Scale", monthly: 84000, cpu: "6 vCPU", ram: "16 GB RAM", storage: "200 GB SSD", os: "Linux" },
];

/** SAMPLE email plans in MWK per month. Set prices above your reseller cost per mailbox. */
export const emailPlans = [
  { id: "email-starter", name: "Email Starter", monthly: 15000, mailboxes: "5 mailboxes", storage: "5 GB per mailbox", extras: "Webmail and spam filtering" },
  { id: "email-business", name: "Email Business", monthly: 40000, mailboxes: "15 mailboxes", storage: "10 GB per mailbox", extras: "Webmail, mobile access, spam filtering", featured: true },
  { id: "email-pro", name: "Email Pro", monthly: 75000, mailboxes: "30 mailboxes", storage: "15 GB per mailbox", extras: "Everything in Business, priority support" },
];
