// Fetches every Paper build (all versions) from the PaperMC Fill v3 API and
// stores them as static JSON under data/builds/<version>.json.
// Existing files for versions that are no longer receiving builds are left
// untouched unless --all is passed, so old data never needs re-indexing.
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const API = 'https://fill.papermc.io/v3/projects/paper';
const OUT = new URL('../data/builds/', import.meta.url);
const UA = { 'User-Agent': 'laminate-changelog-builder' };
const all = process.argv.includes('--all');

const res = await fetch(API, { headers: UA });
const project = await res.json();
await mkdir(OUT, { recursive: true });

const index = [];
const groups = Object.entries(project.versions);
for (const [group, versions] of groups) {
  for (const version of versions) {
    const file = new URL(`${version}.json`, OUT);
    let builds;
    // Only the two newest version groups still receive builds; everything else is frozen history.
    const live = groups.slice(0, 2).some(([g]) => g === group);
    if (!all && existsSync(file) && !live) {
      builds = JSON.parse(await readFile(file, 'utf8'));
    } else {
      const r = await fetch(`${API}/versions/${encodeURIComponent(version)}/builds`, { headers: UA });
      if (!r.ok) { console.warn(`skip ${version}: ${r.status}`); continue; }
      const raw = await r.json();
      builds = raw
        .map((b) => ({
          id: b.id,
          time: b.time,
          channel: b.channel,
          commits: (b.commits ?? []).map((c) => ({ sha: c.sha, time: c.time, message: c.message })),
        }))
        .sort((a, b) => a.id - b.id);
      await writeFile(file, JSON.stringify(builds, null, 1) + '\n');
      console.log(`${version}: ${builds.length} builds`);
    }
    const first = builds[0];
    const last = builds.at(-1);
    index.push({
      group,
      version,
      builds: builds.length,
      firstBuild: first?.id ?? null,
      latestBuild: last?.id ?? null,
      firstTime: first?.time ?? null,
      latestTime: last?.time ?? null,
      latestChannel: last?.channel ?? null,
    });
  }
}
await writeFile(new URL('../versions.json', OUT), JSON.stringify(index, null, 1) + '\n');
console.log(`wrote ${index.length} versions`);
