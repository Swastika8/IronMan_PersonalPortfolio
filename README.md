# The Swastika Universe

An expandable personal portfolio for **Swastika Sinha**: engineering at the foundation, with design, writing, Marvel/anime influences, and the person behind the code.

Built in `D:\ChhatGPT\Personal_Site\swastika-universe-site`, separately from the original portfolio vault. The vault is never imported wholesale into the app or public output.

## Run locally

Requires a current Node.js release compatible with Vite 8 (Node 22.12+ or 24+).

```sh
npm ci
npm run dev
```

The development address is printed by Vite, normally `http://127.0.0.1:5173`. For a production preview:

```sh
npm run build
npm run preview
```

## Pages and features

- Iron Man armor-bay homepage with a real, original geometry-built Three.js sculpture in the center.
- Slow automatic rotation, horizontal drag, keyboard/button rotation, reset, and a blueprint view.
- Interactive identity orbit and bounded workshop companion further down the homepage.
- Hanging web companion with an accessible click/keyboard interaction.
- Work archive with category filters, search, empty state, honest statuses, and individual case studies.
- About, engineering origin, six meaningful character influences, and Outside the IDE.
- Experience/education timeline with confirmed details and no invented roles or awards.
- Skills map and readable list, organized by **Built with / Practiced / Currently learning / Interested in**.
- Creative work and clearly labeled concept treatments.
- Writing index, two edited portfolio reflections, and a research-draft entry.
- Contact links, honest copy-to-clipboard feedback, and the original résumé PDF from Swastika’s other portfolio, with open/download controls and an embedded view.
- Credits, source context, missing-media fallbacks, reduced-motion support, and a persistent effects toggle.
- Direct-route static HTML, route-specific metadata, a 404 page, Vercel/Netlify configuration, and optional final-domain sitemap generation.

## Edit content

| File                     | Purpose                                                              |
| ------------------------ | -------------------------------------------------------------------- |
| `src/data/profile.ts`    | Identity, public contacts, timeline, current focus                   |
| `src/data/projects.ts`   | Project status, evidence, architecture, contributions, limits, media |
| `src/data/skills.ts`     | Honest skill levels and project evidence links                       |
| `src/data/influences.ts` | Character meanings and extensible visual motifs                      |
| `src/data/assets.ts`     | Approved character-image replacement paths                           |
| `src/data/writing.ts`    | Edited notes and future writing entries                              |
| `src/data/routes.ts`     | Prerendered routes and metadata                                      |
| `src/styles/`            | Shared tokens, type, responsive layouts, page styles, print layout   |

Each route has its own page component. Content and display are separate. The visual system uses original SVG/CSS graphics, locally served openly licensed fonts, and a dynamically loaded Three.js scene. The 3D module loads only when the home-page armor display approaches the viewport. It stops rendering when paused, offscreen, or in a hidden tab, and caps pixel ratio at 1.5. No external textures or model downloads are required.

The global effects toggle and operating-system reduced-motion preference disable automatic rotation. Manual rotation remains available. If WebGL2 is unavailable or the graphics context is lost, an original vector illustration keeps the layout complete. All professional information is ordinary HTML outside the scene.

The refined suit uses contoured armor plates, smooth beveled edges, segmented fingers, clear-coated red enamel, and metallic gold. A generated studio environment provides reflections, and a shadowed display platform grounds the figure. It remains an original geometry-built interpretation, not a film-production asset or a scan.

## Résumé PDF

The résumé is copied unchanged from [the existing portfolio source](https://github.com/Swastika8/portfolio_website/blob/main/assets/swastika-sinha-resume.pdf). `profile.resume` points to the local public asset, so visitors do not depend on a GitHub fetch. The source hash and provenance live in `docs/asset-manifest.json`; the content check verifies the exact PDF reaches `dist/`. The site does not rewrite the PDF’s contents.

## Iron Man source and customization

The user’s [earlier Iron Man portfolio](https://github.com/Swastika8/IronMan_PersonalPortfolio) was inspected and cloned into the sibling `references/IronMan_PersonalPortfolio` folder. Its center visual is an SVG blueprint/reactor, not a saved 3D model. No Iron Man model was found in the searched local project or user folders. The new suit is an original stylized fan-art sculpture, not a recovered asset or official film model.

- `src/three/createIronMan.ts`: armor geometry, materials, named parts, and resource disposal.
- `src/three/armorScene.ts`: lighting, display platform, camera, input, and rendering lifecycle.
- `src/components/IronManStage.tsx`: lazy loading, accessible controls, and motion policy.
- `src/components/ArmorPoster.tsx`: no-WebGL illustration.
- `src/styles/armor.css`: red/gold/cyan workshop theme and responsive homepage.

The old portfolio’s developer/learner identity and ambition wording inform the new introduction. Its fake project fallbacks, percentage skill meters, and conflicting dates were not imported. The existing evidence-backed project archive remains the content source.

## Quality checks

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

The test suite covers source components in an isolated DOM, then verifies generated routes, internal links, scope labels, skill evidence, 404 behavior, and public-bundle privacy rules. Browser visual inspection was declined during implementation, so no browser/device visual pass or Lighthouse score is claimed.

## Content and media review

- `CONTENT-NEEDED.md`: local-only notes about missing facts and evidence; excluded from Git.
- [ASSETS-TO-ADD.md](ASSETS-TO-ADD.md): approved character art, genuine screenshots, creative media, and optional music guidance.
- [docs/asset-manifest.json](docs/asset-manifest.json): Pinterest discovery, creator tracing, licensing decisions, and original assets.
- [DEPLOYMENT.md](DEPLOYMENT.md): Vercel-first instructions, Netlify support, domain metadata, and environment variables.

The site is a complete functional starting point, with explicit placeholders for evidence and media that do not yet exist. Final submitted creative artifacts, approved character illustrations, individual contribution stories, and deployment-domain configuration remain follow-up content work.

**Still building. Still learning. Still becoming.**
