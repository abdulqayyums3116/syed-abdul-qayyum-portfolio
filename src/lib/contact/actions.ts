'use server';

import { headers } from 'next/headers';
import { contactSchema, type ContactField, type ContactState } from './schema';

/**
 * Contact form handler. Runs only on the server, so the Supabase key never reaches the browser
 * and nothing on the page can read stored messages.
 *
 * Env: SUPABASE_URL, SUPABASE_ANON_KEY (insert only, see supabase/migrations),
 * optional RESEND_API_KEY + CONTACT_NOTIFY_EMAIL (+ CONTACT_FROM_EMAIL) for an email alert.
 */
export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get('company_website') ?? '').length > 0) return { status: 'success' };

  const raw = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    subject: String(formData.get('subject') ?? ''),
    message: String(formData.get('message') ?? ''),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<ContactField, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField;
      fieldErrors[key] ??= issue.message;
    }
    return { status: 'error', message: 'Check the highlighted fields.', fieldErrors, values: raw };
  }

  if (await isRateLimited()) {
    return { status: 'error', message: 'Too many messages from this connection. Try again in a few minutes, or email me directly.', values: raw };
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error('[contact] SUPABASE_URL or SUPABASE_ANON_KEY is not set');
    return { status: 'error', message: 'The form is not available right now. Please email me instead.', values: raw };
  }

  try {
    const res = await fetch(`${url}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(parsed.data),
      cache: 'no-store',
    });
    if (!res.ok) {
      console.error('[contact] Supabase insert failed', res.status, await res.text());
      return { status: 'error', message: 'Your message could not be sent. Please try again, or email me instead.', values: raw };
    }
  } catch (err) {
    console.error('[contact] Supabase request error', err);
    return { status: 'error', message: 'Your message could not be sent. Please try again, or email me instead.', values: raw };
  }

  // The message is saved; a failed alert should not fail the visitor's submission.
  await notifyByEmail(parsed.data).catch((err) => console.error('[contact] email alert failed', err));

  return { status: 'success' };
}

async function notifyByEmail(data: { name: string; email: string; subject: string; message: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_EMAIL;
  if (!apiKey || !to) return;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>',
      to: [to],
      reply_to: data.email,
      subject: `Portfolio: ${data.subject}`,
      text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

/**
 * Light, per-instance limit (5 messages per 10 minutes per IP). Serverless instances do not share
 * memory, so this only slows down casual abuse; the database limits keep each row small.
 */
const hits = new Map<string, number[]>();
async function isRateLimited() {
  const h = await headers();
  const ip = h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}
