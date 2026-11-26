import { readFile, writeFile, mkdir, stat } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { loadEnv } from 'vite';
const ssrDirectory = path.resolve('node_modules/.cache/universe-ssr');
const result = spawnSync(
  process.execPath,
  [
    'node_modules/vite/bin/vite.js',
    'build',
    '--ssr',
    'src/entry-server.tsx',
    '--outDir',
    ssrDirectory,
  ],
  { stdio: 'inherit' },
);
if (result.status !== 0) process.exit(result.status || 1);
const { render, routeMetadata } = await import(
  pathToFileURL(path.join(ssrDirectory, 'entry-server.js')).href
);
const template = await readFile('dist/index.html', 'utf8');
const escape = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
const origin = (
  process.env.VITE_SITE_URL || loadEnv('production', process.cwd(), 'VITE_').VITE_SITE_URL
)
  ?.trim()
  .replace(/\/$/, '');
if (origin && !/^https:\/\/[^/]+$/.test(origin))
  throw new Error(
    'VITE_SITE_URL must be an HTTPS origin, for example https://your-project.vercel.app.',
  );
for (const route of routeMetadata) {
  const title = escape(`${route.title} — The Swastika Universe`);
  const description = escape(route.description);
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/, `$1${description}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*("\s*\/?>)/, `$1${title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*("\s*\/?>)/, `$1${description}$2`)
    .replace('<div id="root"></div>', `<div id="root">${render(route.path)}</div>`);
  if (origin)
    html = html.replace(
      '</head>',
      `<link rel="canonical" href="${escape(origin + route.path)}"/><meta property="og:url" content="${escape(origin + route.path)}"/></head>`,
    );
  const directory = route.path === '/' ? 'dist' : path.join('dist', route.path.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html);
}
let robots = 'User-agent: *\nAllow: /\n';
if (origin) {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routeMetadata.map((r) => `<url><loc>${escape(origin + r.path)}</loc></url>`).join('')}</urlset>`;
  await writeFile('dist/sitemap.xml', sitemap);
  robots += `Sitemap: ${origin}/sitemap.xml\n`;
}
await writeFile('dist/robots.txt', robots);
const notFound = template
  .replace(/<title>.*?<\/title>/, '<title>Page not found — The Swastika Universe</title>')
  .replace('<div id="root"></div>', `<div id="root">${render('/not-found')}</div>`);
await writeFile('dist/404.html', notFound);
await writeFile(
  'dist/route-manifest.json',
  JSON.stringify(
    routeMetadata.map((r) => ({ path: r.path, title: r.title })),
    null,
    2,
  ),
);
console.log(
  `Prerendered ${routeMetadata.length} direct routes and a 404 page. ${origin ? 'Canonical URLs and sitemap generated.' : 'Set VITE_SITE_URL after choosing the final domain to generate canonical URLs and a sitemap.'}`,
);
const css = (await readFile('dist/index.html', 'utf8')).match(/href="(\/assets\/[^"]+\.css)"/);
if (css) await stat(path.join('dist', css[1]));
