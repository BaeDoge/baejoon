# Cloudflare Pages deployment

Baejoon is exported as a fully static Next.js site. Cloudflare Pages builds the repository and publishes the generated `out/` directory. The Git integration provides automatic production deployments from `main` and preview deployments for pull requests.

## Cloudflare Pages project

1. Open **Cloudflare Dashboard → Workers & Pages → Create application → Pages → Connect to Git**.
2. Authorize GitHub and select **BaeDoge/baejoon**.
3. Set the production branch to `main`.
4. Choose the **Next.js (Static HTML Export)** preset, or enter these settings manually:

   | Setting | Value |
   | --- | --- |
   | Framework preset | Next.js (Static HTML Export) |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Node.js version | `24` |
   | Environment variable | `NEXT_PUBLIC_SITE_URL=https://www.baejoon.com` |

5. Save and complete the first production deployment. Confirm the generated `*.pages.dev` site before changing DNS.

Cloudflare's Git integration rebuilds and deploys when commits are pushed to the connected repository. Pull requests receive preview deployments. GitHub Actions in this repository remain responsible for lint, static-export checks, article-category validation, algorithm runtime validation, and embedding generation.

## Smoke test before domain cutover

Check the Pages preview or `pages.dev` hostname:

- Korean home page and English home page (`/`, `/en`)
- Category archives and representative Korean/English article pages
- Error search, Python lab, and browser-based Pyodide execution
- `/rss.xml`, `/sitemap.xml`, and `/robots.txt`
- Article Open Graph images under `/[category]/[slug]/opengraph-image`
- Legacy article redirects listed in `public/_redirects`

The daily algorithm selection is generated at build time. It changes when a new production build is deployed; the static site does not run a scheduled server-side revalidation.

## Keep the domain registered at Vercel

The domain registration does not need to move. Keep `baejoon.com` registered with Vercel; only delegate DNS to Cloudflare.

1. Add `baejoon.com` as a site in the Cloudflare account and choose the Free plan.
2. Import or recreate the existing DNS records before changing nameservers. Preserve any MX, TXT, CAA, SPF, DKIM, DMARC, verification, and unrelated subdomain records that are still in use.
3. In Cloudflare Pages, open the project → **Custom domains** → **Set up a custom domain**. Add `www.baejoon.com`. Add `baejoon.com` as well so the apex can redirect to the preferred `www` hostname.
4. Cloudflare will show the assigned authoritative nameservers for the zone. Copy those exact values.
5. In Vercel, open **Domains → baejoon.com → Nameservers → Add custom nameservers** and enter the Cloudflare nameservers. This changes the DNS authority; it does not transfer the domain registration or renewal away from Vercel.
6. After the zone is active and both Pages custom domains are verified, create a Cloudflare Redirect Rule that matches `http.host eq "baejoon.com"` and redirects to `https://www.baejoon.com` while preserving the request URI. Keep the `www` hostname as the canonical URL.
7. Verify HTTPS, the apex-to-`www` redirect, email-related DNS records, and the main site from an incognito browser. Keep the previous DNS configuration available until the transition is confirmed.

Vercel supports custom nameservers for domains registered with Vercel. Nameserver changes can take time to propagate, so do not remove the existing Vercel domain assignment or shut down any remaining fallback until Cloudflare Pages is serving the custom domain correctly.

## Static hosting constraints

The production deployment deliberately has no Next.js request-time server. The anonymous guestbook and its Supabase API have been removed. New features must work at build time or in the visitor's browser; features that require request-time secrets, database access, cookies, or server actions need a separate backend and must not be added as Next.js server routes to this static project.
