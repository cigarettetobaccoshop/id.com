# Safe Repository Cleanup Audit — 2026-12-27

## Scope

Repository: `cigarettetobaccoshop/id.com`
Base branch: `main`
Base commit: `4be2a07886661dbef34587580cfae03fc32c7f24`

This cleanup is limited to confirmed duplicate image assets. No application source, stylesheets, routes, API handlers, environment templates, Supabase migrations, product data, authentication, checkout, order processing, or deployment configuration is changed.

## Removed

The following six files under `assets/logo/` were byte-identical to their corresponding deployed copies under `public/assets/logo/` (matching Git blob SHA). The public copies remain in place because runtime CSS, components, and metadata reference the public URLs:

- `assets/logo/footer-bg.jpg`
- `assets/logo/hero-bg.jpg`
- `assets/logo/loader-bg.jpg`
- `assets/logo/logo-halaman-katalog.webp`
- `assets/logo/logo.png`
- `assets/logo/watermark.png`

Also removed:

- `public/assets/logo/preview.jpg` — identical Git blob SHA to `public/assets/logo/footer-bg.jpg`; no repository code reference was found.

## Explicitly retained

- `assets/ekspedisi/*`: courier images are imported by `components/homepage/CourierPartners.js`.
- `public/assets/logo/*` runtime assets.
- All CSS files: the global entrypoint imports the active layered stylesheet stack, and filename-based deletion is unsafe.
- All Supabase migrations, proposed SQL, API routes, auth/admin modules, cart/checkout/order logic, monitoring hooks, and Vercel/Next.js configuration.
- Historical audit documentation.

## Validation

The repository's existing GitHub Actions CI runs lint, smoke tests, Next.js production build, and CSS audits for pull requests targeting `main`. The cleanup must not be merged unless the applicable checks pass and the changed-file list remains limited to this asset cleanup and this report.

No production branch or deployment configuration was modified by this cleanup.
