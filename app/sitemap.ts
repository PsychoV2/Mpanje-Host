import type { MetadataRoute } from "next";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const paths = ["", "/shared-hosting", "/wordpress-hosting", "/vps-hosting", "/domains", "/business-email", "/website-builder", "/about", "/contact", "/login", "/register", "/terms", "/privacy", "/acceptable-use"];
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
