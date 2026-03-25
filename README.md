# Garbage Dealer — Customer Funnel Website

Junk removal lead capture funnel for South Jersey.
Domain: garbagedealer.com

## Stack
- Next.js 16 + TypeScript + Tailwind CSS
- EmailJS (no backend — sends directly from browser)
- Vercel deployment

## Run locally
```bash
npm install
cp .env.local.example .env.local
# Fill in your EmailJS credentials in .env.local
npm run dev
```

## EmailJS Setup

1. Create a free account at emailjs.com
2. Add an Email Service (Gmail recommended) — copy the Service ID
3. Create an Email Template with these variables:
   `{{to_email}}`, `{{subject}}`, `{{customer_name}}`, `{{customer_phone}}`,
   `{{customer_email}}`, `{{county}}`, `{{county_flag}}`, `{{town}}`,
   `{{street_address}}`, `{{city}}`, `{{state}}`, `{{zip}}`, `{{access_notes}}`,
   `{{junk_description}}`, `{{junk_types}}`, `{{budget}}`,
   `{{has_photo}}`, `{{photo_data}}`, `{{submitted_at}}`
4. Copy your Template ID and Public Key
5. Add to `.env.local`:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   ```
6. Add the same variables to Vercel dashboard under Settings > Environment Variables

## Deploy to Vercel

1. Push to GitHub repo: garbage-dealer-website
2. Connect repo at vercel.com
3. Add environment variables (EmailJS keys above)
4. Deploy

## DNS Setup (Namecheap to Vercel)

In Namecheap DNS settings for garbagedealer.com:
- Type: A, Host: @, Value: 76.76.21.21
- Type: CNAME, Host: www, Value: cname.vercel-dns.com

Then add garbagedealer.com as a custom domain in Vercel.

## County Tiers

Edit lib/counties.ts to change service areas:
- core — Gloucester County (green, no flag)
- secondary — Camden, Salem (yellow warning in email subject)
- selective — Cumberland (orange, large jobs only)
- out_of_range — blocked at Step 1, no submission possible

## Project Structure

```
app/
  page.tsx                  — Homepage
  estimate/page.tsx         — 5-step funnel
  estimate/confirmation/    — Confirmation screen
components/
  layout/Logo.tsx, Header.tsx
  home/Hero, TrustBar, HowItWorks, ServiceArea
  funnel/FunnelShell + Step1 through Step5
lib/
  counties.ts               — All county/town data + tier logic
  emailjs.ts                — Email sending logic
  imageCompress.ts          — Client-side photo compression
```
