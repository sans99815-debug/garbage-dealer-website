import emailjs from '@emailjs/browser';
import type { County } from './counties';

export interface FunnelData {
  county: County;
  town: string;
  description: string;
  chips: string[];
  photo: string | null;
  address: string;
  city: string;
  zip: string;
  accessNotes: string;
  budget: string;
  name: string;
  phone: string;
  email: string;
}

function buildSubject(data: FunnelData): string {
  const base = `${data.county.name} — ${data.town} — ${data.budget}`;
  if (data.county.tier === 'core') return `[NEW JOB] ${base}`;
  if (data.county.tier === 'secondary') return `⚠️ [FLAGGED JOB] ${base}`;
  if (data.county.tier === 'selective') return `⚠️ [LOW PRIORITY] ${base}`;
  return `[JOB REQUEST] ${base}`;
}

function buildCountyFlag(tier: County['tier'], name: string): string {
  if (tier === 'core') return '✅ CORE AREA — Gloucester County — proceed normally';
  if (tier === 'secondary') return `⚠️ FLAGGED — ${name} — confirm dump logistics before accepting`;
  if (tier === 'selective') return '⚠️ LOW PRIORITY — Cumberland — large jobs only, verify worth it';
  return 'OUT OF RANGE';
}

export async function sendEstimateEmail(data: FunnelData): Promise<void> {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? '';
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? '';
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? '';

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('EmailJS environment variables not configured.');
  }

  const templateParams = {
    to_email: 'sanfordpropertygroups@gmail.com',
    subject: buildSubject(data),
    customer_name: data.name,
    customer_phone: data.phone,
    customer_email: data.email || 'Not provided',
    county: data.county.name,
    county_flag: buildCountyFlag(data.county.tier, data.county.name),
    town: data.town,
    street_address: data.address,
    city: data.city,
    state: 'NJ',
    zip: data.zip,
    access_notes: data.accessNotes || 'None',
    junk_description: data.description,
    junk_types: data.chips.join(', ') || 'Not specified',
    budget: data.budget,
    has_photo: data.photo ? 'Yes — see attachment' : 'No',
    photo_data: data.photo || '',
    submitted_at: new Date().toLocaleString('en-US', { timeZone: 'America/New_York' }),
  };

  await emailjs.send(serviceId, templateId, templateParams, publicKey);
}

/** Mailto fallback if EmailJS fails */
export function buildMailtoFallback(data: FunnelData): string {
  const subject = encodeURIComponent(buildSubject(data));
  const body = encodeURIComponent(
    `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || 'Not provided'}\n\nCounty: ${data.county.name}\nTown: ${data.town}\nAddress: ${data.address}, ${data.city}, NJ ${data.zip}\n\nJunk: ${data.description}\nTypes: ${data.chips.join(', ')}\nBudget: ${data.budget}\n\n${buildCountyFlag(data.county.tier, data.county.name)}`
  );
  return `mailto:sanfordpropertygroups@gmail.com?subject=${subject}&body=${body}`;
}
