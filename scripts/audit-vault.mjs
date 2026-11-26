import { readFile, readdir, stat, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const root = path.resolve('../SWASTIKA-PORTFOLIO-PERSONALIZED-VAULT/SWASTIKA-PORTFOLIO');
const walk = async (dir) =>
  (
    await Promise.all(
      (await readdir(dir)).map(async (name) => {
        const file = path.join(dir, name);
        return (await stat(file)).isDirectory() ? walk(file) : [file];
      }),
    )
  ).flat();
const files = await walk(root);
const inventory = [];
let markdown = 0,
  media = 0,
  bytes = 0;
for (const file of files) {
  const content = await readFile(file);
  const relative = path.relative(root, file).replaceAll('\\', '/');
  const text = content.toString('utf8');
  if (relative.endsWith('.md')) markdown++;
  if (/\.(png|jpe?g|webp|avif|gif|mp[34]|wav|pdf|svg)$/i.test(relative)) media++;
  bytes += content.length;
  inventory.push({
    path: relative,
    bytes: content.length,
    sha256: createHash('sha256').update(content).digest('hex'),
    verificationReminder: /verify|confirm|draft|\[paste\]|\[add/i.test(text),
    placeholder: /ADD_.*HERE|PASTE_HERE/.test(relative),
  });
}
inventory.sort((a, b) => a.path.localeCompare(b.path));
const fingerprint = createHash('sha256').update(JSON.stringify(inventory)).digest('hex');
const output = {
  reviewDate: '2026-10-23',
  files: files.length,
  markdown,
  media,
  bytes,
  fingerprint,
  inventory,
};
if (process.argv.includes('--verify')) {
  const previous = JSON.parse(await readFile('docs/vault-audit.json', 'utf8'));
  if (previous.fingerprint !== fingerprint)
    throw new Error(
      'Vault fingerprint changed. Review source-vault modifications before claiming it is unchanged.',
    );
  console.log(`PASS: all ${files.length} original vault files match the recorded fingerprint.`);
} else {
  await writeFile('docs/vault-audit.json', JSON.stringify(output, null, 2));
  console.log(
    `Scanned ${files.length} vault files (${markdown} Markdown; ${media} media). Source content was read without modification.`,
  );
}
for (const name of ['iron-man', 'spider-man', 'deku', 'bakugo', 'all-might', 'gojo']) {
  await mkdir(`public/assets/characters/${name}`, { recursive: true });
  await writeFile(`public/assets/characters/${name}/.gitkeep`, '');
}
for (const name of [
  'orion',
  'enola',
  'campus-genome',
  'loan-management',
  'lifepilot',
  'freshcart-vendor',
  'cloud-labs',
  'algorithms',
  'inflation-forecasting',
  'centaura',
]) {
  await mkdir(`public/assets/projects/${name}`, { recursive: true });
  await writeFile(`public/assets/projects/${name}/.gitkeep`, '');
}
const evidenceFiles = await walk('docs/research');
await writeFile(
  'docs/research-sources.json',
  JSON.stringify(
    {
      checked: '2026-10-23',
      retrieved: evidenceFiles.map((f) => ({
        file: f.replaceAll('\\', '/'),
        note: 'Retrieved from public GitHub Contents API.',
      })),
      unavailable: ['LifePilot/README.md', 'LifePilot/package.json'],
      profile: 'https://github.com/Swastika8',
    },
    null,
    2,
  ),
);
