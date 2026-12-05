export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot: real visitors never fill this in. */
  website: string;
  turnstileToken?: string;
}

export type ContactResult = { ok: true } | { ok: false; error: string; fields?: Record<string, string>; code?: string };

/**
 * Posts to the Worker (see worker/index.ts). Success is reported ONLY when the Worker confirms the email
 * was handed to Cloudflare Email Service; anything else surfaces as an error. No fake success states.
 */
export async function sendContact(payload: ContactPayload): Promise<ContactResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; fields?: Record<string, string>; code?: string } | null;
    if (res.ok && data?.ok) return { ok: true };
    return { ok: false, error: data?.error ?? `The message could not be sent (HTTP ${res.status}).`, fields: data?.fields, code: data?.code };
  } catch (err) {
    const aborted = err instanceof DOMException && err.name === 'AbortError';
    return { ok: false, error: aborted ? 'The request timed out. Please try again.' : 'Network error. Check your connection and try again.' };
  } finally {
    clearTimeout(timer);
  }
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(p: Pick<ContactPayload, 'name' | 'email' | 'message'>): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!p.name.trim()) errors.name = 'Please tell me your name.';
  if (!EMAIL_RE.test(p.email.trim())) errors.email = 'Please enter a valid email address.';
  if (p.message.trim().length < 10) errors.message = 'A few more words, please (at least 10 characters).';
  if (p.message.length > 5000) errors.message = 'Please keep the message under 5,000 characters.';
  return errors;
}
