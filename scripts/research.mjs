import { mkdir, writeFile, readFile } from 'node:fs/promises';
const repos = JSON.parse(
  (await readFile('docs/github-repositories.json', 'utf8')).replace(/^\uFEFF/, ''),
);
const targets = {
  ORION: ['README.md', 'dashboard/package.json', 'backend/requirements.txt'],
  'Enola-ETL': ['app.py'],
  SEML_CampusGenome: ['README.md', 'frontend/package.json', 'backend/package.json'],
  'Banking-Portal': [
    'frontend/package.json',
    'backend/package.json',
    'backend/prisma/schema.prisma',
  ],
  LifePilot: ['README.md', 'package.json'],
  'Transformer-Based_Inflation_Forecasting-': ['README.md'],
  'Design-Analysis-and-Algorithm_124B1F055': ['README.md'],
};
const results = await Promise.allSettled(
  Object.entries(targets).flatMap(([name, files]) =>
    files.map(async (file) => {
      const repo = repos.find((x) => x.name === name);
      if (!repo) return;
      const url = `https://raw.githubusercontent.com/Swastika8/${name}/${repo.default_branch}/${file}`;
      const response = await fetch(url, { signal: AbortSignal.timeout(25000) });
      if (!response.ok) return { name, file, status: response.status };
      const text = await response.text();
      const path = `docs/research/${name}/${file.replaceAll('/', '__')}`;
      await mkdir(`docs/research/${name}`, { recursive: true });
      await writeFile(path, text);
      return { name, file, status: 200, bytes: text.length, url };
    }),
  ),
);
await writeFile('docs/research-sources.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results.map((x) => x.value || String(x.reason))));
