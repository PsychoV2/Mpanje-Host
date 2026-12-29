import Link from "next/link";
import Logo from "./Logo";
import { services, site, contact } from "@/config/site";
export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div><Logo light /><p className="mt-3 text-sm">{site.description}</p></div>
        <div><h2 className="font-semibold text-white">Services</h2><ul className="mt-3 space-y-2 text-sm">{services.map((s) => <li key={s.slug}><Link href={s.href} className="hover:text-white">{s.title}</Link></li>)}</ul></div>
        <div><h2 className="font-semibold text-white">Company</h2><ul className="mt-3 space-y-2 text-sm"><li><Link href="/about" className="hover:text-white">About us</Link></li><li><Link href="/contact" className="hover:text-white">Contact</Link></li><li><Link href="/login" className="hover:text-white">Log in</Link></li><li><Link href="/register" className="hover:text-white">Register</Link></li><li><Link href="/terms" className="hover:text-white">Terms</Link></li><li><Link href="/privacy" className="hover:text-white">Privacy</Link></li><li><Link href="/acceptable-use" className="hover:text-white">Acceptable use</Link></li></ul></div>
        <div><h2 className="font-semibold text-white">Contact</h2><ul className="mt-3 space-y-2 text-sm"><li>Location: {site.location}</li><li>Email: {contact.email || "not configured yet"}</li><li>WhatsApp: {contact.whatsapp || "not configured yet"}</li></ul></div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">&copy; {new Date().getFullYear()} {site.name}. Sample content: prices and features are not final.</p>
    </footer>
  );
}
