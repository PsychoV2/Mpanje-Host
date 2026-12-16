import Link from "next/link";
import { site } from "@/config/site";
/** Text logo. Replace the contents with an <Image> when a real logo exists. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-navy"}`} aria-label={`${site.name} home`}>
      Mitambo<span className="text-accent">.</span>
      <span className="ml-1 text-sm font-medium opacity-70">Hosting</span>
    </Link>
  );
}
