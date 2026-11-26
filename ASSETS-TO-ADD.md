# Assets to add

The site is functional with original code-based motifs. No Pinterest fan art, movie screenshots, commercial music, stock photos presented as project evidence, or private vault media is included.

## Character replacements

### Central 3D armor (implemented)

The homepage now includes a geometry-built Iron Man fan-art sculpture and a vector illustration fallback. These are original implementations; no downloaded fan model is shipped. The supplied `IronMan_PersonalPortfolio` repository contained a flat SVG armor blueprint, and local searches did not locate a saved Iron Man `.glb`, `.gltf`, `.fbx`, `.obj`, or `.blend` asset.

If the previously saved model is located later, use a self-contained `.glb` with documented source/permission, preferably under 5 MB with compressed textures. Keep the source outside `public` until reviewed. The scene’s `createIronMan()` call is the replacement boundary; loading, normalization, and disposal must be implemented for that model. Dropping a file into a directory alone does not replace the current sculpture.

### Small companions and influence panels

Add assets only after recording the source, artist, permission, and required attribution in `docs/asset-manifest.json`. Then set `approved: true` for that entry in `src/data/assets.ts`. The original motif remains the fallback if the image fails.

| Character  | Path under `public/`                        | Recommended asset                                                        | Placement                  |
| ---------- | ------------------------------------------- | ------------------------------------------------------------------------ | -------------------------- |
| Iron Man   | `assets/characters/iron-man/idle.webp`      | Transparent PNG/WebP, 600 × 760 px, full pose with padding               | Bounded hero companion     |
| Spider-Man | `assets/characters/spider-man/hanging.webp` | Transparent PNG/WebP, 400 × 800 px, upside-down pose, space for a thread | Below the navbar           |
| All Might  | `assets/characters/all-might/idle.webp`     | Transparent PNG/WebP, 600 × 600 px                                       | About influence panel      |
| Deku       | `assets/characters/deku/idle.webp`          | Transparent PNG/WebP, 600 × 600 px                                       | About influence panel      |
| Bakugo     | `assets/characters/bakugo/idle.webp`        | Transparent PNG/WebP, 600 × 600 px                                       | About influence panel      |
| Gojo       | `assets/characters/gojo/idle.webp`          | Transparent PNG/WebP, 600 × 600 px                                       | Reflective influence panel |

Use 1–2 poses first. Prefer files below 150 KB. Keep original-quality sources outside `public/`. Do not remove watermarks. New characters can be added to the influence data and asset configuration.

Pinterest discovery URLs, identified creators, tracing results, and non-approval are recorded in `docs/asset-manifest.json`. Some pins were inaccessible; no permission was inferred from them. Qi En Teo’s original artist portfolio was also reviewed, but its merchandise imagery was not used.

## Project evidence

Add genuine, public-safe screenshots at `public/assets/projects/<project-slug>/overview.webp`, ideally 1600 × 1000 px and below 250 KB. Other useful names: `architecture.webp`, `workflow.webp`, `detail.webp`.

Each project supports a `media` array in `src/data/projects.ts`:

```ts
media: [{
  src: '/assets/projects/enola/overview.webp',
  alt: 'Accurate description of the actual screen',
  caption: 'Actual project screenshot, using synthetic demonstration data.',
  approved: true,
}],
```

Only approved media replaces the schematic. Missing media falls back to the original diagram. Do not use unrelated stock images or AI-generated UI as proof of a working project.

For employer-associated work, first confirm public scope and permission. Never add internal screens, server details, staff records, incident logs, badges, customer data, access tokens, or employer source code.

## Creative and personal media

- Approved final CENTAURA artwork: logo, packaging concept, brochure, team credits.
- Actual posters, magazine spreads, and editorial pieces with publication/team credits.
- Research-club or event images only when role and permission are confirmed.
- Personal/event photographs are optional. A portrait is not required for the visual identity.
- The résumé PDF is now included unchanged from `Swastika8/portfolio_website/assets/swastika-sinha-resume.pdf`, as requested. Its path is `public/assets/resume/swastika-sinha-resume.pdf`; update the manifest hash when deliberately replacing it. `/resume` embeds it and offers open/download controls.
- A social image can be added later at `public/assets/social-preview.png` (1200 × 630 px). Add absolute Open Graph/X image metadata only after the final deployment origin is known.

## Music

No audio files are needed. The current experience links to Tame Impala’s official site and never autoplays. If adding audio later, use original/explicitly licensed material, record its license, and implement user-initiated play/pause and volume controls.
