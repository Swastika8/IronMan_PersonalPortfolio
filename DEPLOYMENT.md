# Deployment

This is a static React + TypeScript + Vite application. It has no custom backend, database, analytics tracker, connector, secret, or paid-domain requirement.

Configuration follows the [Vercel Vite guide](https://vercel.com/docs/frameworks/frontend/vite) and [static configuration reference](https://vercel.com/docs/project-configuration/vercel-json). The higher-level rewrite configuration checks filesystem output by default, so generated routes remain meaningful static files.

## Vercel (first target)

1. Put **only `swastika-universe-site/`** in a source repository. Do not add the source vault, sibling personal folders, private documents, or employer files.
2. Import the repository into Vercel. If using a larger repository, set Root Directory to `swastika-universe-site`.
3. Framework: **Vite**. Install: `npm ci`. Build: `npm run build`. Output: `dist`.
4. Deploy to the free project domain. This implementation does not create a Vercel account or deployment automatically.
5. After the generated domain is known, set `VITE_SITE_URL=https://your-project.vercel.app` and rebuild. This adds canonical URLs, Open Graph URLs, and `sitemap.xml` without inventing a domain.
6. Confirm every main route and a project route works when opened directly. Review the visual layout at phone, tablet, desktop, and enlarged text sizes.

`vercel.json` includes SPA fallback and basic response headers. The build also prerenders all known routes so their meaningful content and page metadata exist as static HTML.

## Netlify

Build command: `npm run build`. Publish directory: `dist`. Set the same optional `VITE_SITE_URL` variable to the final HTTPS origin. `public/_redirects` provides the SPA fallback; generated route files remain available.

## Other static hosts

Upload `dist/` after a successful build. Serve generated route directories and use `index.html` for application navigation fallback. `404.html` is also generated. Assets use root-relative paths, so deploy at a domain root unless Vite base handling is deliberately adapted.

## Verification before sharing

```sh
npm ci
npm run lint
npm run typecheck
npm run build
npm test
npm run preview
```

Component tests run in an isolated DOM without opening a browser or contacting the local preview origin. They do not substitute for visual device review.

## Environment variables

`VITE_SITE_URL` is optional and public. Use only an HTTPS origin with no path or trailing slash. No API keys are required. Never place secrets in `VITE_*` variables: these variables are intentionally part of a public static build.

## Media and metadata

The initial build omits an Open Graph image because no approved social image was supplied. Add one using `ASSETS-TO-ADD.md`, then configure absolute image metadata using the final origin. Do not advertise a placeholder image or nonexistent URL.
