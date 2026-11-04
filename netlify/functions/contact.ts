import { getStore } from '@netlify/blobs';

const OWNER_EMAIL = 'swainabinash839@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;
const MAX_PER_DAY = 2;
const WINDOW_MS = 24 * 60 * 60 * 1000;

const json = (statusCode: number, body: unknown) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body)
});

const clientIp = (headers: Record<string, string | undefined> = {}): string => {
  const forwarded = headers['x-forwarded-for'] || headers['X-Forwarded-For'] || '';
  const first = forwarded.split(',')[0].trim();
  return first || 'unknown';
};

export const handler = async (event: any) => {
  if (event.httpMethod !== 'POST') return json(405, { error: { message: 'Method Not Allowed' } });

  let data: any;
  try {
    data = JSON.parse(event.body || '{}');
  } catch {
    return json(400, { error: { message: 'Invalid request body.' } });
  }

  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const subject = String(data.subject || '').trim();
  const message = String(data.message || '').trim();
  const honeypot = String(data.website || '').trim();

  // Bots fill the hidden field; pretend success so they never retry.
  if (honeypot) return json(200, { success: true, message: 'Message delivered.' });

  if (name.length < 2) return json(400, { error: { message: 'Please enter your name.' } });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(400, { error: { message: 'Enter a valid reply email address.' } });
  if (subject.length < 3) return json(400, { error: { message: 'Please add a subject.' } });
  if (message.length < 10) return json(400, { error: { message: 'Please write at least 10 characters.' } });

  const ip = clientIp(event.headers);
  const store = getStore('contact-rate-limit');
  const now = Date.now();
  let stamps: number[] = [];
  try {
    stamps = JSON.parse((await store.get(ip, { type: 'text' })) || '[]');
    if (!Array.isArray(stamps)) stamps = [];
  } catch {
    stamps = [];
  }
  const recent = stamps.filter((t) => typeof t === 'number' && now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_DAY) {
    const waitHours = Math.ceil((WINDOW_MS - (now - recent[recent.length - 1])) / 3600000);
    return json(429, {
      error: {
        message: `Daily limit reached: ${MAX_PER_DAY} messages per 24 hours from one address. Try again in about ${waitHours} hour${waitHours === 1 ? '' : 's'}, or use the mailto fallback.`,
        retryAfterHours: waitHours
      }
    });
  }

  let relay: Response;
  try {
    relay = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        message: `${message}\n\n---\nFrom: ${name} <${email}>\nSent from the portfolio site (${ip})`,
        _subject: subject || 'Portfolio contact',
        _replyto: email,
        _template: 'table',
        _captcha: 'false'
      })
    });
  } catch {
    return json(502, { error: { message: 'The mail service could not be reached. Use the mailto fallback below.', fallback: 'mailto' } });
  }

  if (!relay.ok) {
    return json(502, { error: { message: 'The mail service rejected the message. Use the mailto fallback below.', fallback: 'mailto' } });
  }

  recent.push(now);
  try {
    await store.set(ip, JSON.stringify(recent.slice(-10)));
  } catch {
    // Rate-limit bookkeeping must never block a successful delivery.
  }

  return json(200, { success: true, message: `Message delivered to ${OWNER_EMAIL}.` });
};
