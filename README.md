# Mitambo Hosting Platform (Milestone 1: public website)

Next.js App Router + TypeScript + Tailwind CSS + lucide-react.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run typecheck
    npm run build && npm start

## Configure
Edit `config/site.ts`: brand, contact details (empty = "not configured yet"), services, SAMPLE plans/prices, domain prices, FAQs. Logo: `components/Logo.tsx`.

## Not connected yet
Login/register, contact form, domain availability and ordering are interface previews only. They send and save nothing.

## Deploy
Push to GitHub and import into Vercel (or Cloudflare Pages / any Node host). No environment variables are required for this milestone.

## Milestone 2
Supabase Auth, customer dashboard, orders/invoices, payment gateway with verified webhooks, registrar adapter, contact form email, legal pages.
