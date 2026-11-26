import assert from 'node:assert/strict';
import { readFile, access, readdir, stat } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { createHash } from 'node:crypto';
const module = await import(
  pathToFileURL(path.resolve('node_modules/.cache/universe-ssr/entry-server.js')).href
);
const { projects, writingEntries, skillGroups, routeMetadata, render } = module;
assert.equal(
  new Set(projects.map((p) => p.slug)).size,
  projects.length,
  'Project slugs are unique',
);
const known = new Set(routeMetadata.map((r) => r.path));
let internalLinks = 0;
for (const route of routeMetadata) {
  const file = route.path === '/' ? 'dist/index.html' : `dist${route.path}/index.html`;
  const html = await readFile(file, 'utf8');
  assert(html.includes('<h1'), `${route.path} has a meaningful heading`);
  assert(!html.includes('Starter Project'), `${route.path} uses finished metadata`);
  assert(html.includes('id="main-content"'), `${route.path} has a main landmark`);
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (href.startsWith('/') && !href.startsWith('//')) {
      const clean = href.split(/[?#]/)[0];
      if (!clean || clean === '/') continue;
      if (known.has(clean)) {
        internalLinks++;
        continue;
      }
      await access(path.join('dist', clean));
    }
  }
}
for (const p of projects) {
  assert(
    p.status && p.summary && p.limitations && p.contribution,
    `${p.slug} has scope and contribution context`,
  );
  for (const url of [p.repo, p.demo].filter(Boolean))
    assert(url.startsWith('https://'), `${p.slug} uses HTTPS links`);
}
for (const group of skillGroups)
  for (const skill of group.skills) {
    assert(
      ['Built with', 'Practiced', 'Currently learning', 'Interested in'].includes(skill.level),
      'Skills have honest labels',
    );
    if (skill.evidence)
      assert(
        projects.some((p) => p.slug === skill.evidence),
        'Skill evidence points to an existing case study',
      );
  }
assert.equal(writingEntries.length, 2);
assert(
  render('/work/not-a-real-project').includes('404 / UNCHARTED TERRITORY'),
  'Unknown project has a useful 404',
);
const walk = async (dir) =>
  (
    await Promise.all(
      (await readdir(dir)).map(async (name) => {
        const file = path.join(dir, name);
        return (await stat(file)).isDirectory() ? walk(file) : [file];
      }),
    )
  ).flat();
const files = await walk('dist');
const assetManifest = JSON.parse(await readFile('docs/asset-manifest.json', 'utf8'));
const resumeAsset = assetManifest.shipped.find((asset) => asset.name === 'Original résumé PDF');
assert(resumeAsset, 'Résumé provenance is recorded');
const resumePdf = await readFile(path.join('dist', resumeAsset.path.replace(/^public\//, '')));
assert(resumePdf.subarray(0, 5).toString() === '%PDF-', 'Résumé is a PDF, not an HTML fallback');
assert.equal(
  createHash('sha256').update(resumePdf).digest('hex'),
  resumeAsset.sha256,
  'Published résumé matches the exact user-selected source PDF',
);
// Optional local-only terms let the owner check private context without publishing it.
let privateTerms = [];
try {
  privateTerms = JSON.parse(await readFile('docs/private-checks.json', 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
for (const file of files.filter((f) => /\.(html|js|json)$/.test(f))) {
  const data = await readFile(file, 'utf8');
  assert(
    !privateTerms.some((term) => data.includes(term)),
    `No private/unverified vault payload in ${file}`,
  );
  assert(!/sk-[a-zA-Z0-9]{24,}/.test(data), `No API-key-shaped payload in ${file}`);
  assert(
    !data.includes('SWASTIKA-PORTFOLIO-PERSONALIZED-VAULT'),
    `No source-vault path shipped in ${file}`,
  );
}
assert(
  files.every((f) => !f.endsWith('.map')),
  'No source maps expose development source',
);
console.log(
  `PASS: ${routeMetadata.length} prerendered routes, ${internalLinks} internal links, ${projects.length} scoped projects, all skill evidence, 404 handling, and public-bundle privacy checks.`,
);
