# Validation record

## Completed

- TypeScript strict type checking.
- ESLint with zero warnings required.
- Vite production client build and server-side static generation.
- 22 prerendered routes plus a useful 404 page.
- 21 isolated tests: the original portfolio checks (now verifying the actual résumé PDF links) plus armor rotation, keyboard/reset/blueprint controls, motion-preference updates, drag pause, WebGL fallback, context loss, geometry bounds, resource disposal, and animation suspension for hidden/offscreen views. Scene lifecycle tests substitute the GPU renderer; geometry tests use real Three.js objects on the CPU.
- The armor geometry, materials, lighting, and scene implementation were restored exactly from `b3bc8f1` at the user's request. The original résumé PDF integration remains in place.
- Content/output checks: 276 internal route links, linked local assets, route headings and main landmarks, unique slugs, status/contribution/limitation fields, skill evidence targets, public-bundle privacy patterns, and absence of source maps. Private denylist terms and content-review notes stay local and are excluded from Git.
- Résumé PDF: one page, copied unchanged from the user's `portfolio_website` source. The Git blob identifier and SHA-256 match. The page was rendered locally with Poppler and visually inspected; the production copy is checked against the recorded SHA-256. The PDF's authored claims were not independently revalidated.
- Original-vault inventory: 431 files, 429 Markdown documents, no supplied media. A local SHA-256 fingerprint inventory is kept in ignored `docs/vault-audit.json`.
- Font license files are shipped alongside locally served fonts.

## Measured build output

The initial client JavaScript is approximately 369 KB raw / 115 KB gzip. The dynamically loaded armor/Three.js chunk is approximately 579 KB raw / 147 KB gzip; Vite reports a size warning for this optional chunk. CSS is approximately 83 KB raw / 18 KB gzip. Local font files total approximately 161 KB. The original résumé PDF is 179,104 bytes. The restored suit uses 127 meshes and 5,656 triangles, with no external textures or model downloads. These are file-size and geometry measurements, not Lighthouse, frame-rate, or Core Web Vitals scores.

## Verification boundary

Browser inspection of the local preview was declined. No alternate browser, screenshot tool, or indirect browser-control path was used. The isolated component tests operate on local source modules in a DOM emulator and do not open or fetch the declined preview origin.

Visual desktop/tablet/mobile inspection, actual browser keyboard/screen-reader flows, 200% zoom reflow, real-device performance, GPU rendering, and native PDF embed behavior remain unverified. Responsive CSS, semantic markup, focus states, and motion preferences are implemented, with component-level behavior checks where applicable. Local PDF rendering does not inspect the declined website preview.

## Deployment state

The source and `dist/` output are prepared for Vercel and Netlify. No Vercel account access, deployment, custom domain, or public publishing operation was performed in this build. See `DEPLOYMENT.md`.

Source is maintained on `codex/iron-man-universe` in `Swastika8/IronMan_PersonalPortfolio`. The initial armor-bay version was pushed before the realism refinements and original résumé integration. Git push is separate from merging into the production branch or verifying a hosting deployment.
