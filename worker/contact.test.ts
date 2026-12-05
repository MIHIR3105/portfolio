/** Tests for the contact endpoint: origin allow-list, honeypot, validation, throttling and the email hand-off. Run with `npm test`. */
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { handleContact, resetThrottle, mapSendError, oneLine } from './contact';
import type { Env, OutgoingEmail } from './types';

const sent: OutgoingEmail[] = [];
let failWith: unknown = null;
const env = {
  ASSETS: {} as never,
  EMAIL: {
    async send(m: OutgoingEmail) {
      if (failWith) throw failWith;
      sent.push(m);
      return { messageId: 'test-id' };
    },
  },
  MAIL_FROM: 'contact@example.test',
  MAIL_FROM_NAME: 'Portfolio',
  MAIL_TO: 'inbox@example.test',
  ALLOWED_ORIGINS: 'https://mihirpanchal.dev',
} satisfies Env;

const req = (body: unknown, init: { origin?: string | null; method?: string; type?: string } = {}) =>
  new Request('https://mihirpanchal.dev/api/contact', {
    method: init.method ?? 'POST',
    headers: {
      ...(init.origin === null ? {} : { Origin: init.origin ?? 'https://mihirpanchal.dev' }),
      'Content-Type': init.type ?? 'application/json',
      'CF-Connecting-IP': '203.0.113.9',
    },
    body: init.method === 'GET' ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
const good = { name: 'Ada Lovelace', email: 'ada@example.org', subject: 'Hello', message: 'I would like to talk about a role.', website: '' };

beforeEach(() => {
  sent.length = 0;
  failWith = null;
  resetThrottle();
});

test('sends a valid message with reply-to set to the visitor', async () => {
  const res = await handleContact(req(good), env);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true });
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, 'inbox@example.test');
  assert.deepEqual(sent[0].replyTo, { email: 'ada@example.org', name: 'Ada Lovelace' });
  assert.match(sent[0].subject, /^\[Portfolio\] Hello$/);
  assert.match(sent[0].text ?? '', /I would like to talk/);
});

test('rejects invalid fields with field-level errors and sends nothing', async () => {
  const res = await handleContact(req({ ...good, email: 'nope', message: 'short' }), env);
  assert.equal(res.status, 400);
  const data = (await res.json()) as { ok: boolean; fields: Record<string, string> };
  assert.equal(data.ok, false);
  assert.ok(data.fields.email && data.fields.message);
  assert.equal(sent.length, 0);
});

test('honeypot returns success but sends nothing', async () => {
  const res = await handleContact(req({ ...good, website: 'http://spam.example' }), env);
  assert.equal(res.status, 200);
  assert.equal(sent.length, 0);
});

test('blocks foreign and missing origins', async () => {
  assert.equal((await handleContact(req(good, { origin: 'https://evil.example' }), env)).status, 403);
  assert.equal((await handleContact(req(good, { origin: null }), env)).status, 403);
});

test('rejects non-POST, wrong content type, bad JSON and oversized bodies', async () => {
  assert.equal((await handleContact(req(good, { method: 'GET' }), env)).status, 405);
  assert.equal((await handleContact(req(good, { type: 'text/plain' }), env)).status, 415);
  assert.equal((await handleContact(req('{not json'), env)).status, 400);
  assert.equal((await handleContact(req({ ...good, message: 'x'.repeat(30_000) }), env)).status, 413);
});

test('header injection attempts are flattened to one line', async () => {
  const res = await handleContact(req({ ...good, name: 'Eve\r\nBcc: victim@example.org', subject: 'Hi\r\nX-Evil: 1' }), env);
  assert.equal(res.status, 200);
  assert.ok(!/[\r\n]/.test(sent[0].subject));
  assert.ok(!/[\r\n]/.test((sent[0].replyTo as { name: string }).name));
  assert.equal(oneLine('a\r\nb', 10), 'a b');
});

test('html body escapes user content', async () => {
  await handleContact(req({ ...good, message: '<script>alert(1)</script> hello there friend' }), env);
  assert.ok(!(sent[0].html ?? '').includes('<script>'));
  assert.match(sent[0].html ?? '', /&lt;script&gt;/);
});

test('throttles repeated submissions from one IP', async () => {
  let last = 200;
  for (let i = 0; i < 7; i++) last = (await handleContact(req(good), env)).status;
  assert.equal(last, 429);
});

test('email service failures are reported as errors, never as success', async () => {
  failWith = Object.assign(new Error('x'), { code: 'E_SENDER_DOMAIN_NOT_AVAILABLE' });
  const res = await handleContact(req(good), env);
  assert.equal(res.status, 503);
  const body = (await res.json()) as { ok: boolean; code?: string };
  assert.equal(body.ok, false);
  assert.equal(body.code, 'E_SENDER_DOMAIN_NOT_AVAILABLE'); // surfaced so the owner can diagnose from the page
  assert.equal(mapSendError(Object.assign(new Error('x'), { code: 'E_RATE_LIMIT_EXCEEDED' })).status, 429);
});
