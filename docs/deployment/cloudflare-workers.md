# Cloudflare Workers Static Assets deployment

Baejoon is exported as static HTML/CSS/JavaScript by Next.js and deployed as **Workers Static Assets**. There is no request-time application Worker script: Cloudflare serves the built files directly from its network. Static asset requests are free and unlimited under Cloudflare Workers pricing.

## Connect GitHub and enable automatic deployment

1. Open **Cloudflare Dashboard → Workers & Pages → Create application → GitHub**.
2. Authorize the Cloudflare Workers & Pages GitHub App for the **BaeDoge** account and grant it access to **BaeDoge/baejoon**.
3. Create the Worker with the exact name **`baejoon`**. This must match the `name` in [`wrangler.jsonc`](../../wrangler.jsonc).
4. Connect the repository and set:
   
   | Setting | Value |
   | --- | --- |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Preview command | `npx wrangler preview` (default) |
   | Build variable | `NEXT_PUBLIC_SITE_URL=https://www.baejoon.com` |
   | Node.js | `24` (also pinned by `.node-version`) |

5. Enable preview builds for non-production branches. A successful PR build will receive an isolated Worker Preview URL.
6. Save and deploy. Verify the site on the generated `workers.dev` hostname before changing DNS.

Workers Builds installs dependencies from the repository lockfile, runs the build command, then runs the deploy command. A push to the connected production branch automatically builds and deploys the site. Preview builds use the configured Preview command for non-production branches.

## What gets deployed

- `next.config.mjs` uses `output: 'export'`; `npm run build` creates `out/`.
- `wrangler.jsonc` points Workers Static Assets to `./out` and serves a custom 404 page.
- `public/_redirects` preserves legacy article and category URLs.
- `public/_headers` sets long-lived caching for content-hashed Next.js assets and the RSS content type.
- All articles, category archives, bilingual routes, Open Graph images, RSS, sitemap, and robots.txt are generated at build time.

The daily algorithm pick is chosen during the build. It changes on the next deployment after a new build; there is no request-time daily revalidation.

## Keep the domain registered with Vercel

The domain purchase and renewal stay with Vercel. Only DNS authority moves to Cloudflare; this is **not** a registrar transfer.

1. Add `baejoon.com` as a site/zone in Cloudflare and select the Free plan.
2. Import the existing DNS records. Compare the imported list with Vercel's current DNS records and recreate any missing records. Preserve email records (MX, SPF, DKIM and DMARC), verification TXT records, CAA records, and any other active subdomains.
3. Keep the existing records in place while preparing the cutover. Lower the TTL of the website records beforehand where possible.
4. In Cloudflare, copy the two authoritative nameservers assigned to the new `baejoon.com` zone.
5. In Vercel, open **Domains → baejoon.com → Nameservers → Edit** and enter the exact Cloudflare nameservers. The domain remains registered and renewable through Vercel; only the authoritative DNS provider changes. Vercel notes propagation can take up to 48 hours.
6. Wait until Cloudflare reports the zone as **Active**. In Workers & Pages → `baejoon` → Settings / Domains, add `www.baejoon.com` as a Custom Domain. Also attach `baejoon.com` to the Worker so the apex hostname is covered.
7. Add a Cloudflare Redirect Rule for the apex hostname:
   - Expression: `http.host eq "baejoon.com"`
   - Dynamic destination: `concat("https://www.baejoon.com", http.request.uri.path)`
   - Enable **Preserve query string** and use a permanent redirect (301).
8. Verify `https://www.baejoon.com`, the apex-to-`www` redirect, HTTPS certificates, RSS, sitemap, representative article URLs, and all email-related DNS records.
9. After the Cloudflare Worker is serving the live domain correctly, remove `www.baejoon.com` and `baejoon.com` from the old Vercel project's assigned domains if they are still attached there. Do not transfer or delete the domain registration in Vercel.

Do not change the nameservers until the Cloudflare zone contains every DNS record that is still needed. Keep the previous Vercel DNS values documented so you can restore them from **Vercel → Domains → baejoon.com → Nameservers** if rollback is needed.

## Static hosting constraints

The production site has no Next.js request-time server, API routes, database credentials, cookies, or server actions. The anonymous guestbook and its Supabase API have been removed. Search, study tracking, and Python execution run in the browser; article generation and related-post ranking run at build time. Future features that require request-time secrets or database access need a separate backend and must not be added as Next.js server routes to this static project.
