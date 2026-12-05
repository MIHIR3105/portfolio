# Contact form + Cloudflare email: setup guide

The form posts to `/api/contact`, handled by `worker/index.ts`. The Worker validates the message, checks for spam,
and sends it to your inbox with **Cloudflare Email Service** (the `send_email` binding). Success is shown to
visitors only when Cloudflare accepts the message.

> **Why a Worker and not Pages Functions?** Cloudflare's docs list the bindings Pages Functions support, and
> `send_email` is not among them. So this project deploys as one Worker that serves the built site (Static Assets)
> and the API. See [Pages bindings](https://developers.cloudflare.com/pages/functions/bindings/).

## 1. Free inbound address (Email Routing), optional but recommended
1. Cloudflare dashboard → your domain → **Email → Email Routing** → enable it (Cloudflare adds the MX/TXT records).
2. Add your real inbox as a **destination address** and click the verification link Cloudflare emails you.
3. Create a custom address such as `hello@mihirpanchal.dev` that forwards to that inbox.
   People can now email `hello@…` and it reaches you, at no cost.

## 2. Outbound mail (Email Service)
1. Dashboard → **Compute → Email Service → Email Sending → Onboard Domain** → pick your domain (it must use Cloudflare DNS).
2. Cloudflare adds MX/SPF/DKIM records on `cf-bounce.<domain>` (and DMARC if you have none). Allow 5–15 minutes, up to 24 hours.
3. The sender is `contact@mihirpanchal.dev` (set in `wrangler.jsonc`; it only has to be on the onboarded domain).
4. On the Workers **Free** plan Email Service only sends to **verified destination addresses**. Step 1.2 already verifies your inbox, which is exactly where this form sends.

Docs: [Send emails](https://developers.cloudflare.com/email-service/get-started/send-emails/) ·
[Workers API](https://developers.cloudflare.com/email-service/api/send-emails/workers-api/) ·
[Send bindings](https://developers.cloudflare.com/email-service/configuration/send-bindings/). Email Sending is labelled Beta in the docs, so check them if anything differs.

## 3. Put your address into the project (never typed into source files)
```bash
# macOS / Linux
PORTFOLIO_EMAIL=you@yourinbox.com PORTFOLIO_PHONE="+1 555 000 0000" npm run configure
# Windows PowerShell
$env:PORTFOLIO_EMAIL="you@yourinbox.com"; npm run configure
```
This replaces `YOUR_EMAIL_HERE` in `wrangler.jsonc` and writes `.env.local` for the site's public contact details
(phone is optional). On Cloudflare's build system, set `VITE_CONTACT_EMAIL` (and optionally `VITE_CONTACT_PHONE`) as build variables.

## 4. Deploy
```bash
npm install
npm run deploy        # builds the site, then `wrangler deploy`
```
`wrangler.jsonc` attaches `mihirpanchal.dev` and `www.mihirpanchal.dev` as custom domains. If the old Pages project
holds those hostnames, remove them from it first. Prefer Git deploys? Connect the repo in **Workers & Pages → Create → Import a repository** with
build command `npm run build` and deploy command `npx wrangler deploy`.

## 5. Optional but recommended: Turnstile (invisible bot check)
1. Dashboard → **Turnstile → Add widget** for your domain; copy the **site key** and **secret key**.
2. `npx wrangler secret put TURNSTILE_SECRET` (paste the secret).
3. Set `VITE_TURNSTILE_SITE_KEY` in `.env.local` / build variables and redeploy.
The form then shows the widget and the Worker rejects submissions without a valid token.

## 6. Test it
Local: `npm run build && npx wrangler dev`, open http://localhost:8787, send a message (`remote: true` makes it send real mail).
Live: submit the form on your domain; the message should arrive with **Reply-To set to the visitor**.

## 7. If the form shows an error: read the "Reference" code
When sending fails, the form now prints **Reference: CODE** under the message. The same code is in the Worker logs
(dashboard → Workers → `portfolio` → Logs, or `npx wrangler tail portfolio`). What to do:

| Code / status | Meaning | Fix |
|---|---|---|
| `E_SENDER_DOMAIN_NOT_AVAILABLE` | Domain is not onboarded for sending | Section 2: Onboard Domain under Email Sending |
| `E_EMAIL_SENDING_NOT_READY` | DNS records still propagating | Wait 5–15 min (up to 24 h) and retry |
| `E_RECIPIENT_NOT_ALLOWED` / `E_RECIPIENT_PLAN_RESTRICTED` | Free plan only sends to verified addresses | Email Routing → Destination addresses: verify your inbox (click the emailed link), or move to the Paid plan |
| `E_SENDER_NOT_VERIFIED` | Sender address not accepted | Keep `MAIL_FROM` on the onboarded domain |
| `E_RATE_LIMIT_EXCEEDED` | Too many sends | Wait, then retry |
| HTTP 403 | Page Origin not in `ALLOWED_ORIGINS` | Test on `mihirpanchal.dev`, not the `*.workers.dev` preview, or add that origin to `ALLOWED_ORIGINS` |

**One restriction key only.** The `send_email` binding accepts a single restriction: `destination_address`,
`allowed_destination_addresses` or `allowed_sender_addresses`. Keep only `destination_address` in `wrangler.jsonc`.

## Built-in protections
Origin allow-list · JSON only · 20 kB cap · honeypot field · per-IP throttle (5 per 10 min, best effort) ·
header-injection stripping · HTML-escaped email body · Turnstile (optional) · error codes mapped to friendly messages.
For a hard guarantee, add a Cloudflare **WAF rate-limiting rule** on `/api/contact`.

## Troubleshooting
| Symptom | Likely cause |
|---|---|
| "temporarily unavailable" | Domain not onboarded yet, DNS still propagating, or sender not on the onboarded domain (`E_SENDER_*`) |
| `E_RECIPIENT_NOT_ALLOWED` in `wrangler tail` | Inbox not a verified destination address, or `destination_address` differs from `MAIL_TO` |
| 403 from `/api/contact` | Origin not in `ALLOWED_ORIGINS` (add your preview URL) |
| Lands in spam | Wait for DKIM/SPF to finish propagating; keep the DMARC record |
Watch logs with `npx wrangler tail`. Only error codes are logged, never visitors' messages or addresses.
