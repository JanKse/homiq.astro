import type { APIRoute } from 'astro';
import { db } from '../../lib/db';
import { contacts } from '../../lib/schema';
import { Resend } from 'resend';

export const prerender = false;

const resend = new Resend(import.meta.env.RESEND_API_KEY);

const ALLOWED_SERVICES = ['lighting', 'security', 'heating', 'multimedia', 'energy', 'automation', 'other', ''];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FIELD_LENGTH = 500;
const MAX_MESSAGE_LENGTH = 5000;

// Simple in-memory rate limiter (per IP, 5 requests per 15 minutes)
const rateMap = new Map<string, number[]>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateMap.get(ip)?.filter((t) => now - t < RATE_WINDOW_MS) ?? [];
  rateMap.set(ip, timestamps);
  if (timestamps.length >= RATE_LIMIT) return true;
  timestamps.push(now);
  return false;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  try {
    // CSRF: verify Origin matches the site
    const origin = request.headers.get('origin');
    const siteUrl = import.meta.env.SITE || 'https://homiq.cz';
    if (origin && !siteUrl.startsWith(origin)) {
      return new Response(
        JSON.stringify({ success: false, error: 'Forbidden' }),
        { status: 403, headers: { 'Content-Type': 'application/json' } },
      );
    }

    // Rate limiting
    const ip = clientAddress || request.headers.get('x-forwarded-for') || 'unknown';
    if (isRateLimited(ip)) {
      return new Response(
        JSON.stringify({ success: false, error: 'Too many requests' }),
        { status: 429, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const formData = await request.formData();

    const name = formData.get('name')?.toString().trim().slice(0, MAX_FIELD_LENGTH) ?? '';
    const email = formData.get('email')?.toString().trim().slice(0, MAX_FIELD_LENGTH) ?? '';
    const phone = formData.get('phone')?.toString().trim().slice(0, MAX_FIELD_LENGTH) ?? '';
    const service = formData.get('service')?.toString().trim().slice(0, MAX_FIELD_LENGTH) ?? '';
    const message = formData.get('message')?.toString().trim().slice(0, MAX_MESSAGE_LENGTH) ?? '';

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ success: false, error: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid email format' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    if (!ALLOWED_SERVICES.includes(service)) {
      return new Response(
        JSON.stringify({ success: false, error: 'Invalid service' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    // Save to Turso DB
    await db.insert(contacts).values({
      name,
      email,
      phone: phone || null,
      service: service || null,
      message,
      createdAt: new Date().toISOString(),
    });

    // Send email notification
    const notifyEmail = import.meta.env.CONTACT_EMAIL || 'info@homiq.cz';

    await resend.emails.send({
      from: 'HOMIQ Systems <noreply@homiq.cz>',
      to: [notifyEmail],
      subject: `Nová zpráva z webu: ${name}`,
      html: `
        <h2>Nová zpráva z kontaktního formuláře</h2>
        <table style="border-collapse:collapse;width:100%;max-width:600px;">
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Jméno</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Email</td><td style="padding:8px;border-bottom:1px solid #eee;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Telefon</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(phone || '—')}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;border-bottom:1px solid #eee;">Služba</td><td style="padding:8px;border-bottom:1px solid #eee;">${escapeHtml(service || '—')}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;vertical-align:top;">Zpráva</td><td style="padding:8px;">${escapeHtml(message).replace(/\n/g, '<br>')}</td></tr>
        </table>
        <p style="margin-top:16px;color:#888;font-size:12px;">Odesláno z homiq.cz kontaktního formuláře</p>
      `,
    });

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' } },
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return new Response(
      JSON.stringify({ success: false, error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } },
    );
  }
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
