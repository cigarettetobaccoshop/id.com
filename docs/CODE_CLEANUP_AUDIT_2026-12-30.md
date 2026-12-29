# Code Cleanup & Refactoring Audit — 2026-12-30

Repository: `cigarettetobaccoshop/id.com`  
Audit base: `main`  
Base commit: `d2828581213678ce39f4f07f022f650346b120bc`  
Working branch: `audit/code-cleanup-2026-12-30`  
Scope: structural/code hygiene review; no production behavior or visual changes.

## Executive decision

**No production file, DOM wrapper, CSS declaration, dependency, API, or integration was deleted or rewritten in this pass.**

The current source confirms substantial CSS cascade layering and repeated selector ownership. It does not yet prove that a complete file or wrapper is unused. Removing a mixed stylesheet or a wrapper based only on filename, selector text, or a static snapshot could change layout at a breakpoint or break dynamically generated UI. The safest immediate execution is to record the verified dependency map and preserve the live baseline while preparing declaration-level consolidation.

## Verified repository state

- Default branch: `main`.
- Base commit audited: `d2828581213678ce39f4f07f022f650346b120bc`.
- Existing branch `fix/audit-r2nusantara-p1-p8` is **124 commits behind main**, with no commits ahead. It was not reused.
- The current recursive tree contains 269 entries and is not truncated.
- `pages/_app.js` imports `styles/r2-global-entry.css`; that entrypoint imports 54 global CSS files in a deliberately ordered cascade.
- `package.json` already provides `lint`, `test`, `build`, `audit:css:rendered`, and `audit:css:duplicates`.
- Existing route/dependency documentation in `docs/CSS_ACTIVE_LAYER_AUDIT_2026-09-19.md` and `docs/CSS_DEPENDENCY_MAP.md` already records that CSS files contain mixed legacy and active selectors.

## Findings

### 1. CSS layers and repeated declarations

**Location:** `styles/r2-global-entry.css` (imports grouped 01–06).

- 54 CSS files are loaded through the global entrypoint on storefront routes.
- The import order is part of the visual cascade. Later files can intentionally override earlier declarations.
- The entrypoint itself labels a group as historical shared rules retained pending declaration-level proof.
- Existing audit documentation confirms that several versioned files mix old `.src-*` selectors with active `.r2-*` and catalog selectors.

**Assessment:** confirmed cascade duplication / layered overrides; not proof that the entire files are dead.  
**Risk if deleted or reordered:** HIGH — typography, spacing, hero composition, catalog cards, responsive breakpoints, accessibility contrast, and cross-page theme may regress.

**Safe next action:** produce a complete declaration inventory per selector/property/media context, identify the last effective declaration per route and viewport, migrate declarations to canonical owners, then remove only files whose remaining declaration count is zero.

### 2. Rendered-selector audit limitations

**Location:** `scripts/css-rendered-selector-inventory.js`.

- The script compares CSS selectors against class and ID tokens extracted from a finite set of rendered HTML snapshots.
- Its own policy correctly states that a no-match result is not safe-to-delete.
- Static snapshots cannot prove absence of classes added by React state, event handlers, portals, pseudo-elements, responsive conditions, or delayed components.
- Its lightweight rule parser does not provide a complete CSS AST/cascade model for nested at-rules.

**Assessment:** useful inventory signal, not deletion authorization.  
**Risk if used as the only deletion gate:** HIGH.

### 3. Duplicate declaration audit limitations

**Location:** `scripts/css-duplicate-audit.js`.

- It groups exact selector + property + value + at-rule-context matches across CSS files.
- Exact duplicates can still be intentional when import order, selector specificity, source order, route ownership, or browser support differs.
- The lightweight parser is not a standards-complete CSS parser.

**Assessment:** confirmed candidate generator; each result still needs cascade and route review.  
**Risk if every reported candidate is removed automatically:** MEDIUM–HIGH.

### 4. Homepage component and wrappers

**Location:** `components/HomepageExperience.js` and `components/homepage/HomepageExperience.module.css`.

- The homepage component owns the active `.r2-hp-final-*` markup, interactive four-pillar carousel, live catalog fetch state, reveal behavior, distributor details, FAQ/location content, and related presentation.
- The component contains a large JSX-local style block alongside the imported CSS Module and globally imported refinement layers.
- The current wrappers include semantic sections, carousel viewport/track, card/list structures, and layout containers used by responsive CSS or interaction state.

**Assessment:** CSS ownership is fragmented and the component is large; no wrapper was proven redundant by source evidence alone.  
**Risk if wrappers or inline styles are removed/extracted without computed-style and interaction comparison:** HIGH.

**Safe next action:** extract styles in small groups only after preserving exact declaration order and selector scope; compare computed styles and screenshots at 360, 390, 430, 768, 1024, and 1440 px.

### 5. Shared application shell and integrations

**Location:** `pages/_app.js`.

- Shared runtime includes `HomeHeader`, `RouteIconNav`, `BrandAssetLoader`, `R2AiChatWidget`, `ActivityMonitoringRuntime`, Vercel Analytics, the global checkout prompt, and the global interaction/theme guard.
- The interaction guard includes theme persistence, cart navigation, product-card interaction delegation, search keyboard handling, and a MutationObserver to synchronize dynamic theme controls.
- The checkout prompt observes cart state and is not a decorative dead layer.

**Assessment:** shared shell is active and cross-route. No element or observer is safe to remove from a static markup audit.  
**Risk if modified:** HIGH — global navigation, theme, cart, monitoring, analytics, or chat behavior.

### 6. JavaScript imports

**Location:** `components/HomepageExperience.js`.

- A first-pass symbol occurrence check found no imported icon in the inspected import list with only its import occurrence; the imports have additional references in the component.
- This is not a substitute for ESLint or AST-based unused-symbol analysis, but it provides no evidence for removing those imports now.

**Assessment:** no confirmed unused import from this pass.

## Protected areas — do not modify during this cleanup

- Supabase clients, schema, migrations, RLS, data, and storage.
- All `pages/api/**` handlers and API contracts.
- Cart persistence, checkout, order creation, inventory reservations, payment validation, and order status.
- Authentication, OAuth callbacks, admin authorization/session, and middleware.
- `pages/_app.js` shared integrations and global interaction guard.
- Product data, stock/price mapping, and catalog query behavior.
- `next.config.js`, `vercel.json`, environment variables, and deployment configuration.
- Existing route names and compatibility route `/katalog`.

## Recommended staged cleanup

| Stage | Action | Gate |
|---|---|---|
| 1 | Build a route-aware CSS declaration inventory with media/supports context and import order | Inventory completeness reviewed |
| 2 | Capture baseline screenshots and computed styles for 360/390/430/768/1024/1440 px | Baseline retained |
| 3 | Consolidate exact duplicate declarations within one route/selector owner | No visual or behavior delta |
| 4 | Extract homepage JSX-local CSS in small, order-preserving groups | Screenshot and interaction parity |
| 5 | Re-run unused import/dependency analysis with AST-aware tooling | No unresolved dynamic references |
| 6 | Remove only empty stylesheet files and their imports | Build, lint, smoke, route regression pass |

## Validation required before any source deletion

1. `npm run lint`
2. `npm test`
3. `npm run build`
4. CSS rendered-selector and duplicate inventories.
5. Regression review for `/`, `/products`, `/katalog`, `/checkout`, `/login`, and `/admin/dashboard`.
6. Verify cart, checkout, login, admin session, catalog API, and chat remain operational.
7. Review the Vercel Preview before merging. Do not deploy directly from this audit branch.

## Final status

- Production source changes: **0**
- Production files deleted: **0**
- CSS import order changed: **No**
- Dependencies changed: **No**
- API / Supabase / auth / checkout changes: **0**
- Audit report added: **Yes**

This is an intentional safety outcome: the audit confirms where duplication and layering exist, but does not label uncertain code as dead or claim a deletion is 100% safe without runtime and visual proof.
