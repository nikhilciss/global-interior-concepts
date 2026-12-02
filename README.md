# Global Interior Concepts

A premium, static multi-vendor interior and furniture discovery marketplace built inside `/var/www/html/global-interior-concept`.

## Run locally

Requires Node.js 22 and npm (`nvm use` reads the bundled `.nvmrc`). No environment variables, database, backend services or API keys are needed.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The discreet **Demo access** menu at the bottom right opens customer, vendor and admin accounts in one click.

```bash
npm run typecheck
npm test
npm run build
```

The production build exports the complete site to `out/`. To inspect the static export, run `python3 -m http.server 3100 --directory out` and open http://localhost:3100. `npm start` also serves this static build on port 3000 (use `PORT=3100 npm start` to choose another port).

## Demo access

- Marketplace: `/`
- Customer sign in: `/login/` — `customer@demo.example` / `Demo@123`
- Vendor sign in: `/vendor/login/` — `vendor@demo.example` / `Demo@123`
- Admin sign in: `/admin/login/` — `admin@demo.example` / `Admin@123`
- Customer workspace: `/customer/dashboard/`
- Vendor workspace: `/vendor/dashboard/`
- Admin workspace: `/admin/dashboard/`

The vendor demo represents **Maison Atelier Interiors**. Other seed studios can be signed into using their fictional email from Admin → Vendors and `Demo@123`. The demo menu always returns to the three primary demonstration accounts.

## Present the connected workflows

1. **Discover and enquire:** Sign in as Customer Demo, open a project, select Contact Designer, complete the form. Switch to the corresponding studio account to see the enquiry. Nordic Oak Kitchen belongs to the primary vendor demo.
2. **Two-way conversation:** Open Vendor → Messages, select the customer enquiry and respond. Switch to Customer → Messages to see the response and reply. Each studio sees only its own conversations; customers see their own enquiries.
3. **Vendor application:** Submit `/become-a-vendor/` with fictional details. The studio is initially pending and absent from the directory. Approve it in Admin → Vendors. Its new public profile is then available through the directory.
4. **Design publication:** Vendor → My portfolio → Add new design. Submit for approval, then switch to Admin → Designs & projects and approve the submission. It becomes visible in the marketplace, category and studio portfolio. Drafts, pending, rejected and inactive designs remain private.
5. **Suspend and restore:** Admin → Vendors → Suspend hides the studio and its designs. Activate restores approved listings. Confirmation dialogs protect removals and status changes.
6. **Manage categories:** Admin → Categories supports additions, edits, parent categories, ordering, image uploads and visibility. Associated designs must be reassigned through their editors before category deletion.
7. **Edit a studio:** Vendor → Studio profile changes are reflected on the public profile.
8. **Manage editorial content:** Admin → Featured designs controls selection and ordering; Homepage banners controls images, copy, visibility, CTA destination and ordering. Content pages edits public prose; FAQ editing accepts JSON pairs with validation.
9. **Reset:** Admin → Settings → Reset Demo Data restores all original records and removes local uploads and edits.

## Implementation

- Next.js App Router, React, TypeScript and Tailwind CSS.
- Cormorant Garamond and Manrope bundled locally.
- Framer Motion for subtle reveals, Lucide for icons and Recharts for workspace analytics.
- Local TypeScript seed data: 10 vendors, 70 designs, 14 actual categories plus the unified All Designs feed, 15 customers, 25 enquiries, 10 seeded conversations, five homepage banners, 12 featured designs, eight FAQs and six testimonials.
- Original SVG architectural brand mark, fictional studio monograms and favicon.
- Original generated interior photography and designer portraits stored in `public/images/`. See [ASSET-SOURCES.md](ASSET-SOURCES.md) for provenance and [public/images/asset-manifest.json](public/images/asset-manifest.json) for the asset index.
- All seed detail routes are generated during build. New local designs, studios and categories use `/design/view/?id=…`, `/designer/view/?id=…` and `/category/view/?id=…`, so static hosting requires no dynamic route server.
- Storage changes are persisted atomically before UI state is committed. Uploaded images are compressed to WebP (maximum 1200 pixels wide); storage quota errors are shown without losing the prior saved state.
- Responsive public navigation and category scrolling, collapsible portal navigation, table scrolling, mobile enquiry actions, keyboard focus styles, modal focus trapping, Escape dismissal, reduced motion support and semantic page landmarks.

## Deploy to Vercel

The repository is configured for a static Next.js deployment. After pushing `main` to GitHub:

1. Open Vercel → **Add New → Project** and import `nikhilciss/global-interior-concepts`.
2. Keep **Root Directory** at the repository root (`./`) and **Framework Preset** at **Next.js**.
3. Use **Node.js 22.x**. The repository pins this with `package.json` and `.nvmrc`.
4. The checked-in `vercel.json` supplies **Install Command** `npm ci`, **Build Command** `npm run build`, and trailing-slash routing. **Output Directory** is reset to the framework default with `null`; keep the dashboard override disabled. Vercel’s Next.js adapter reads build manifests from `.next/` and detects the static export in `out/`. Do not override the Vercel output directory to `out` while using the Next.js preset.
5. No environment variables or backend services are required. Select **Deploy**. Later pushes to `main` trigger new production deployments when Git integration is connected.

If a deployment fails with `NEXT_NO_ROUTES_MANIFEST` pointing to `out/routes-manifest.json`, deploy the corrected `vercel.json` from the latest commit. In Vercel → Project Settings → Build and Deployment, keep **Framework Preset: Next.js** and disable the **Output Directory** override. Start a new deployment of the updated commit; if retrying an existing deployment, disable **Use existing Build Cache**. The manifest belongs in `.next/routes-manifest.json`; it should not be copied into `out/`.

All image and font files required by the application are committed under `public/`. Dependencies, compiled output, local environment files, Vercel account linkage and generated QA screenshots are excluded from Git. Vercel builds the static output itself; do not upload `node_modules/`, `.next/` or `out/` to GitHub.

Metadata, sitemap and robots URLs use Vercel's automatically provided production hostname (falling back to the deployment hostname). An optional `NEXT_PUBLIC_SITE_URL`, including `https://`, can explicitly set a custom production domain; redeploy after changing it. Local builds default to `http://localhost:3000`. If system environment exposure has been disabled in Vercel, re-enable it or set this optional URL explicitly. Vendor contact addresses remain fictional demo content.

Other static hosts can serve `out/` with directory indexes and the included `404.html`. Deploy at the domain root; subdirectory hosting would require a base path. `npm start` is a local static preview command; Vercel does not need a running Node.js application server for this export.

Configuration references: [Vercel project configuration](https://vercel.com/docs/project-configuration), [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables), and [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports).

## Validation

`npm test` verifies publication visibility, suspension/reactivation, studio/customer inbox scoping, protected category removal and seed relationships.

Browser workflow tests live in `tests/browser/workflows.spec.ts`:

```bash
# Start the app on port 3100 in a separate terminal first:
npm run dev -- --port 3100
npx playwright install chromium
npx playwright test
```

If using an existing Chromium installation, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to its executable path. The browser checks exercise enquiry routing, two-way messaging, vendor registration/approval, design submission/approval, studio suspension/reactivation, new static-compatible detail pages, category creation, profile persistence, all three primary login forms, search and mobile navigation. Screenshots are saved to `artifacts/`.

## Verified result (2 December 2026)

- `npm install`, `npm run dev`, `npm run typecheck`, `npm test` and `npm run build` succeeded.
- Five model tests and eight Chromium browser tests passed, including the full workflow suite against the actual static `out/` export.
- All 213 exported HTML pages and 219 unique internal asset/navigation paths validated without broken paths.
- All 95 referenced image paths exist. The library contains 85 unique generated photographs plus 14 category representative copies and original SVG branding.
- Desktop and 390px mobile layouts were rendered and inspected. Public category/project/studio pages, gallery lightbox, dashboard charts, navigation drawers and enquiry actions were checked. Screenshots are available in `artifacts/`.
- Dependency audit reported zero vulnerabilities. Public first-load JavaScript is approximately 171 kB; portal charts load separately.
- Vercel-compatible static output is ready in `out/`. This local project has not been published to a hosting service.

## Static-demo boundaries

Everything is simulated within one browser using localStorage. There is no actual authentication, secure role authorization, remote messaging, email delivery, cloud image storage, database, payment processing or cross-device synchronization. Demo passwords are intentionally stored with fictional local records. Do not enter real passwords or confidential customer information. Historical analytics are labelled sample data; current counts derive from local records. Generated collection images are illustrative and do not represent completed real commissions. Gallery images show related collection inspiration, not verified photographic angles of one real property.

The future Magento 2 / Microsoft Azure implementation is outside this visual demonstration. Production requires server-side authentication, authorization, messaging, moderation, storage and applicable legal policies.
