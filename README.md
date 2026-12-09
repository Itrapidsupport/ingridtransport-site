# INGRID Transport Inc. - ingridtransport.ca

Production site for https://ingridtransport.ca (and www), hosted on Cloudflare Pages project `ingridtransport` (INGRID's own Cloudflare account).

- Push to `main` -> GitHub Actions builds (Vite + React SSR prerender, `INGRID_LAUNCH=1`) and deploys `dist/` with wrangler. Other branches -> `<branch>.ingridtransport.pages.dev` previews.
- Repo secrets: `CLOUDFLARE_API_TOKEN` (itrs-ingrid-pages), `CLOUDFLARE_ACCOUNT_ID`.
- Content: `src/data/site.ts`. Old-site URL redirects: `launch/_redirects`. Security headers: `launch/_headers`.
- Local build: `npm ci && INGRID_LAUNCH=1 npm run build`.

Maintained by IT Rapid Support.
