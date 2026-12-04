/** Minimal types for the Cloudflare Email Service `send_email` binding (structured `send()` API). */
export interface EmailAddress {
  email: string;
  name?: string;
}

export interface OutgoingEmail {
  to: string | EmailAddress | Array<string | EmailAddress>;
  from: string | EmailAddress;
  subject: string;
  text?: string;
  html?: string;
  replyTo?: string | EmailAddress;
  headers?: Record<string, string>;
}

export interface SendEmailBinding {
  send(message: OutgoingEmail): Promise<{ messageId?: string } | void>;
}

export interface Env {
  /** Static assets built by Vite (served for every non-API request). */
  ASSETS: Fetcher;
  /** Email Service binding, restricted in wrangler.jsonc to a single destination. */
  EMAIL: SendEmailBinding;
  MAIL_FROM: string;
  MAIL_FROM_NAME?: string;
  MAIL_TO: string;
  ALLOWED_ORIGINS?: string;
  /** Optional secret. When set, a valid Cloudflare Turnstile token is required. */
  TURNSTILE_SECRET?: string;
}
