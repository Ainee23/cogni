import type { Handler } from '@netlify/functions';
import { validateEnquiry } from '../../server/enquiry.js';
import { sendWhatsAppNotification } from '../../server/whatsapp.js';

const MAX_BODY_BYTES = 12_000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;
const requestsByIp = new Map<string, number[]>();

const json = (statusCode: number, body: object, origin?: string) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': origin || 'https://coggnisphere.com',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  },
  body: JSON.stringify(body),
});

const allowedOrigin = (origin?: string) => {
  if (!origin) return 'https://coggnisphere.com';
  if (origin === 'https://coggnisphere.com' || origin === 'https://www.coggnisphere.com') return origin;
  if (process.env.NODE_ENV !== 'production' && /^http:\/\/localhost:\d+$/.test(origin)) return origin;
  return null;
};

export function isRateLimited(ip: string, now = Date.now()) {
  const recent = (requestsByIp.get(ip) || []).filter((time) => now - time < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;
  recent.push(now);
  requestsByIp.set(ip, recent);
  return false;
}

export async function deliverToRecipients(enquiry: Parameters<typeof sendWhatsAppNotification>[1]) {
  const recipients = [process.env.WHATSAPP_RECIPIENT_1?.trim() || '', process.env.WHATSAPP_RECIPIENT_2?.trim() || ''];
  return Promise.allSettled(recipients.map((recipient) => sendWhatsAppNotification(recipient, enquiry)));
}

export function classifyDeliveryResults(results: PromiseSettledResult<void>[]) {
  const delivered = results.filter((result) => result.status === 'fulfilled').length;
  return delivered === 2 ? 'complete' : delivered === 1 ? 'partial' : 'failed';
}

export const handler: Handler = async (event) => {
  const origin = allowedOrigin(event.headers.origin);
  if (!origin) return json(403, { success: false, message: 'Origin not allowed.' });
  if (event.httpMethod === 'OPTIONS') return { ...json(204, {}, origin), body: '' };
  if (event.httpMethod !== 'POST') return json(405, { success: false, message: 'Method not allowed.' }, origin);
  if (!event.body || Buffer.byteLength(event.body, 'utf8') > MAX_BODY_BYTES) return json(413, { success: false, message: 'Request is too large.' }, origin);

  try {
    let raw: unknown;
    try { raw = JSON.parse(event.body); } catch { return json(400, { success: false, message: 'Invalid JSON.' }, origin); }
    const validation = validateEnquiry(raw);
    if (!validation.success) return json(422, { success: false, message: 'Please check the form.', errors: validation.errors }, origin);

    const ip = event.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'unknown';
    if (isRateLimited(ip)) return json(429, { success: false, message: 'Too many requests. Please try again later.' }, origin);

    const results = await deliverToRecipients(validation.data);
    const delivery = classifyDeliveryResults(results);
    if (delivery === 'failed') {
      console.error('Enquiry delivery failed for both configured recipients.');
      return json(502, { success: false, message: 'We could not send your enquiry right now. Please try again or contact us on WhatsApp.' }, origin);
    }
    if (delivery === 'partial') console.warn('Enquiry delivered to one of two configured recipients.');

    return json(200, { success: true, message: 'Thank you. Your enquiry has been shared with our team. We will contact you shortly.' }, origin);
  } catch {
    console.error('Unexpected enquiry delivery error.');
    return json(500, { success: false, message: 'We could not send your enquiry right now. Please try again or contact us on WhatsApp.' }, origin);
  }
};
