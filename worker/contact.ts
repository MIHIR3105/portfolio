import type { Env, OutgoingEmail } from './types';

const MAX_BODY_BYTES = 20_000;
const DEV_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:8787', 'http://127.0.0.1:8787'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const json = (body: unknown, status = 200, extra: HeadersInit = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...extra },
  });

/** Removes CR/LF and control characters so user input can never inject email headers. */
export const oneLine = (s: string, max: number) =>
  s.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// Best-effort, per-isolate throttle. Add a Cloudflare WAF rate-limiting rule for /api/contact for a hard guarantee.
const hits = new Map<string, number[]>();
export function throttled(ip: string, now = Date.now(), limit = 5, windowMs = 10 * 60_000): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}
export const resetThrottle = () => hits.clear();

async function verifyTurnstile(secret: string, token: string | undefined, ip: string): Promise<boolean> {
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function validateInput(raw: Record<string, unknown>): { ok: true; value: ContactInput } | { ok: false; fields: Record<string, string> } {
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  const name = oneLine(str(raw.name), 120);
  const email = str(raw.email).trim().slice(0, 254);
  const subject = oneLine(str(raw.subject), 150);
  const message = str(raw.message).replace(/\r\n/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim();

  const fields: Record<string, string> = {};
  if (!name) fields.name = 'Please tell me your name.';
  if (!EMAIL_RE.test(email) || /[\r\n]/.test(email)) fields.email = 'Please enter a valid email address.';
  if (message.length < 10) fields.message = 'A few more words, please (at least 10 characters).';
  if (message.length > 5000) fields.message = 'Please keep the message under 5,000 characters.';
  return Object.keys(fields).length ? { ok: false, fields } : { ok: true, value: { name, email, subject, message } };
}

export function buildEmail(input: ContactInput, env: Env, meta: { ip: string; country: string }): OutgoingEmail {
  const subject = `[Portfolio] ${input.subject || `New message from ${input.name}`}`.slice(0, 200);
  const text =
    `New message from your portfolio contact form\n\n` +
    `Name:    ${input.name}\nEmail:   ${input.email}\nSubject: ${input.subject || '(none)'}\n\n` +
    `${input.message}\n\n— — —\nSent via mihirpanchal.dev · reply to this email to answer ${input.name}\n`;
  const html =
    `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:640px;margin:auto;color:#27232d">` +
    `<p style="font:600 12px ui-monospace,monospace;letter-spacing:.12em;text-transform:uppercase;color:#7251a3;margin:0 0 16px">New portfolio message</p>` +
    `<table style="border-collapse:collapse;margin-bottom:20px">` +
    `<tr><td style="padding:4px 16px 4px 0;color:#625c69">Name</td><td><strong>${escapeHtml(input.name)}</strong></td></tr>` +
    `<tr><td style="padding:4px 16px 4px 0;color:#625c69">Email</td><td><a href="mailto:${escapeHtml(input.email)}">${escapeHtml(input.email)}</a></td></tr>` +
    `<tr><td style="padding:4px 16px 4px 0;color:#625c69">Subject</td><td>${escapeHtml(input.subject || '(none)')}</td></tr></table>` +
    `<div style="white-space:pre-wrap;border-left:3px solid #b5a2d5;padding:4px 0 4px 16px;line-height:1.6">${escapeHtml(input.message)}</div>` +
    `<p style="margin-top:28px;font-size:12px;color:#625c69">Sent via mihirpanchal.dev. Reply to this email to answer ${escapeHtml(input.name)}.</p></div>`;
  return {
    from: { email: env.MAIL_FROM, name: oneLine(env.MAIL_FROM_NAME ?? 'Portfolio contact form', 80) },
    to: env.MAIL_TO,
    replyTo: { email: input.email, name: input.name },
    subject,
    text,
    html,
    headers: { 'X-Portfolio-Source': 'mihirpanchal.dev', 'X-Portfolio-Country': meta.country },
  };
}

/** Maps Email Service error codes to an HTTP status and a message that is safe to show visitors. */
export function mapSendError(err: unknown): { status: number; message: string; code?: string } {
  if (err instanceof TypeError) return { status: 500, message: 'The message could not be sent right now. Please try again later.' };
  const code = err instanceof Error && 'code' in err ? String((err as { code?: unknown }).code) : undefined;
  switch (code) {
    case 'E_RATE_LIMIT_EXCEEDED':
    case 'E_DAILY_LIMIT_EXCEEDED':
      return { status: 429, message: 'Too many messages right now. Please try again in a little while.', code };
    case 'E_SENDER_DOMAIN_NOT_AVAILABLE':
    case 'E_SENDER_DOMAIN_NOT_CONFIGURED':
    case 'E_EMAIL_SENDING_NOT_READY':
    case 'E_SENDER_NOT_VERIFIED':
    case 'E_RECIPIENT_NOT_ALLOWED':
    case 'E_RECIPIENT_PLAN_RESTRICTED':
      return { status: 503, message: 'The contact form is temporarily unavailable. Please email me directly instead.', code };
    default:
      return { status: 502, message: 'The message could not be delivered. Please try again later.', code };
  }
}

export async function handleContact(request: Request, env: Env): Promise<Response> {
  if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed.' }, 405, { Allow: 'POST' });

  // Browsers always send Origin on cross-origin and same-origin POSTs; require it to match our site.
  const allowed = [...(env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean), ...DEV_ORIGINS];
  const origin = request.headers.get('Origin');
  if (!origin || !allowed.includes(origin)) return json({ ok: false, error: 'Forbidden.' }, 403);

  if (!(request.headers.get('Content-Type') ?? '').includes('application/json')) return json({ ok: false, error: 'Unsupported content type.' }, 415);
  const declared = Number(request.headers.get('Content-Length') ?? '0');
  if (declared > MAX_BODY_BYTES) return json({ ok: false, error: 'Message too large.' }, 413);

  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return json({ ok: false, error: 'Message too large.' }, 413);
  let raw: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('shape');
    raw = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'Invalid request.' }, 400);
  }

  // Honeypot: pretend success so bots learn nothing.
  if (typeof raw.website === 'string' && raw.website.trim() !== '') return json({ ok: true });

  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  if (throttled(ip || 'unknown')) return json({ ok: false, error: 'Too many messages. Please try again later.' }, 429);

  const checked = validateInput(raw);
  if (!checked.ok) return json({ ok: false, error: 'Please check the highlighted fields.', fields: checked.fields }, 400);

  if (env.TURNSTILE_SECRET) {
    const token = typeof raw.turnstileToken === 'string' ? raw.turnstileToken : undefined;
    if (!(await verifyTurnstile(env.TURNSTILE_SECRET, token, ip))) {
      return json({ ok: false, error: 'The security check failed. Please reload and try again.' }, 400);
    }
  }

  try {
    const country = (request as Request & { cf?: { country?: string } }).cf?.country ?? 'unknown';
    await env.EMAIL.send(buildEmail(checked.value, env, { ip, country }));
    return json({ ok: true });
  } catch (err) {
    const mapped = mapSendError(err);
    // Log the error code only (never the visitor's message or address).
    console.error('contact: email send failed', mapped.code ?? (err instanceof Error ? err.name : 'unknown'));
    // The error code is not sensitive; the form shows it so a failure can be diagnosed straight from the page.
    return json({ ok: false, error: mapped.message, code: mapped.code ?? (err instanceof Error ? err.name : 'UNKNOWN') }, mapped.status);
  }
}
