import { handleContact } from './contact';
import type { Env } from './types';

/**
 * One Worker serves the whole site:
 *   /api/contact  -> handled here (validation, spam checks, Cloudflare Email Service)
 *   everything else -> static assets built by Vite (SPA fallback configured in wrangler.jsonc)
 */
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contact') return handleContact(request, env);
    if (pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ ok: false, error: 'Not found.' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
