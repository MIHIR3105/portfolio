// Usage (macOS/Linux):  PORTFOLIO_EMAIL=you@yourinbox.com npm run configure
//        (PowerShell):  $env:PORTFOLIO_EMAIL="you@yourinbox.com"; npm run configure
// Optional: PORTFOLIO_PHONE="+1 555 000 0000"
// Fills your inbox address into wrangler.jsonc and .env.local so it never has to be typed into source files.
import { readFileSync, writeFileSync } from 'node:fs';

const email = process.env.PORTFOLIO_EMAIL?.trim();
const phone = process.env.PORTFOLIO_PHONE?.trim() ?? '';
if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
  console.error('Set PORTFOLIO_EMAIL to a valid address first (see README, "Configure").');
  process.exit(1);
}
const wrangler = readFileSync('wrangler.jsonc', 'utf8');
writeFileSync('wrangler.jsonc', wrangler.replaceAll('YOUR_EMAIL_HERE', email));
writeFileSync('.env.local', `VITE_CONTACT_EMAIL=${email}\nVITE_CONTACT_PHONE=${phone}\nVITE_TURNSTILE_SITE_KEY=\n`);
console.log('Updated wrangler.jsonc and wrote .env.local');
