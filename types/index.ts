import type { LucideIcon } from "lucide-react";
export type Service = { slug: string; href: string; title: string; icon: LucideIcon; summary: string; points: string[] };
export type Plan = { id: string; name: string; blurb: string; monthly: number | null; annual: number | null; storage: string; bandwidth: string; sites: string; email: string; ssl: string; backups: string; support: string; featured?: boolean };
