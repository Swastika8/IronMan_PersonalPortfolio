# Validation record

## Completed

- TypeScript strict type checking.
- ESLint with zero warnings required.
- Vite production client build and server-side static generation.
- 22 prerendered routes plus a useful 404 page.
- 21 isolated tests: the original 14 portfolio checks plus armor rotation, keyboard/reset/blueprint controls, motion-preference updates, drag pause, WebGL fallback, context loss, geometry bounds, resource disposal, and animation suspension for hidden/offscreen views. Scene lifecycle tests substitute the GPU renderer; geometry tests use real Three.js objects on the CPU.
- Content/output checks: 300 internal links, route headings and main landmarks, unique slugs, status/contribution/limitation fields, skill evidence targets, public-bundle privacy patterns, and absence of source maps. Private denylist terms and content-review notes stay local and are excluded from Git.
- Original-vault inventory: 431 files, 429 Markdown documents, no supplied media. A local SHA-256 fingerprint inventory is kept in ignored `docs/vault-audit.json`.
- Font license files are shipped alongside locally served fonts.

## Measured build output

The initial client JavaScript is approximately 371 KB raw / 116 KB gzip. The dynamically loaded armor/Three.js chunk is approximately 579 KB raw / 147 KB gzip; Vite reports a size warning for this optional chunk. CSS is approximately 83 KB raw / 17 KB gzip. Local font files total approximately 161 KB. The suit uses 127 meshes and 5,656 triangles, with no textures or external model downloads. These are file-size and geometry measurements, not Lighthouse, frame-rate, or Core Web Vitals scores.

## Verification boundary

Browser inspection of the local preview was declined. No alternate browser, screenshot tool, or indirect browser-control path was used. The isolated component tests operate on local source modules in a DOM emulator and do not open or fetch the declined preview origin.

Visual desktop/tablet/mobile inspection, actual browser keyboard/screen-reader flows, 200% zoom reflow, real-device performance, and the final browser print output remain unverified. Responsive CSS, semantic markup, focus states, motion preferences, and print styles are implemented, with component-level behavior checks where applicable.

## Deployment state

The source and `dist/` output are prepared for Vercel and Netlify. No Vercel account access, deployment, custom domain, or public publishing operation was performed in this build. See `DEPLOYMENT.md`.
