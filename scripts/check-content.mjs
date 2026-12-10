// Content checks for change entries and release overviews.
//
//   node scripts/check-content.mjs          report problems, exit 1 if any
//   node scripts/check-content.mjs --fix    also rewrite fixable problems in place
//
// Checks:
//  - commit SHAs in `commits:` are quoted strings (YAML reads all-digit or 1e123 SHAs as numbers)
//  - every `kind: "api"` commit of a release is referenced by some entry of that release (coverage)
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const CHANGES = join(ROOT, 'src/content/changes');
const RELEASES = join(ROOT, 'src/content/releases');
const COMMITS = join(ROOT, 'data/commits');
const fix = process.argv.includes('--fix');
let problems = 0;

const walk = (dir) =>
  existsSync(dir)
    ? readdirSync(dir).flatMap((f) => {
        const p = join(dir, f);
        return statSync(p).isDirectory() ? walk(p) : p.endsWith('.md') ? [p] : [];
      })
    : [];

// 1. Quote SHAs.
function quoteShas(text) {
  const end = text.indexOf('\n---', 4);
  if (!text.startsWith('---') || end < 0) return text;
  let fm = text.slice(0, end);
  const rest = text.slice(end);
  fm = fm.replace(/^commits:\s*\[([^\]]*)\]/m, (_, list) =>
    `commits: [${list.split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean).map((s) => `"${s}"`).join(', ')}]`,
  );
  fm = fm.replace(/^commits:\s*\n((?:\s+-\s*.*\n?)+)/m, (block) =>
    block.replace(/^(\s+-\s*)["']?([0-9a-f]{7,40})["']?\s*$/gm, '$1"$2"'),
  );
  return fm + rest;
}

const files = walk(CHANGES);
for (const f of files) {
  const text = readFileSync(f, 'utf8');
  const fixed = quoteShas(text);
  if (fixed !== text) {
    if (fix) writeFileSync(f, fixed);
    else { problems++; console.log(`unquoted commit SHAs: ${f.replace(ROOT, '')}`); }
  }
}

// 2. Internal links to entries and releases must resolve.
const releaseFiles = new Set(walk(RELEASES).map((f) => f.slice(RELEASES.length + 1, -3)));
const fillVersions = new Set(JSON.parse(readFileSync(join(ROOT, 'data/versions.json'), 'utf8')).map((v) => v.version));
let broken = 0;
for (const f of [...files, ...walk(RELEASES)]) {
  const text = readFileSync(f, 'utf8');
  for (const m of text.matchAll(/\/laminate\/(changes|releases)\/([^)\s"'#?]+?)\/?(?=[)\s"'#?])/g)) {
    const [, kind, path] = m;
    const ok = kind === 'changes'
      ? existsSync(join(CHANGES, `${path}.md`)) || !path.includes('/')
      : releaseFiles.has(path.split('/')[0]) || fillVersions.has(path.split('/')[0]);
    if (!ok) { broken++; console.log(`broken link /laminate/${kind}/${path}/ in ${f.replace(ROOT, '')}`); }
  }
}
if (broken) problems += broken;

// 3. Coverage of API commits per release.
const releaseIncludes = new Map();
for (const f of walk(RELEASES)) {
  const text = readFileSync(f, 'utf8');
  const version = text.match(/^version:\s*["']?([^"'\n]+)["']?/m)?.[1];
  const inc = text.match(/^includes:\s*\[([^\]]*)\]/m)?.[1];
  if (version) releaseIncludes.set(version, inc ? inc.split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean) : [version]);
}
const mentioned = new Map(); // release -> text of all its entries
for (const f of files) {
  const rel = f.replace(CHANGES + '/', '').split('/')[0];
  mentioned.set(rel, (mentioned.get(rel) ?? '') + readFileSync(f, 'utf8'));
}
const report = [];
for (const [release, includes] of releaseIncludes) {
  const corpus = mentioned.get(release) ?? '';
  let api = 0, missing = [];
  for (const v of includes) {
    const p = join(COMMITS, `${v}.json`);
    if (!existsSync(p)) continue;
    for (const c of JSON.parse(readFileSync(p, 'utf8'))) {
      if (c.kind !== 'api') continue;
      api++;
      if (!corpus.includes(c.sha.slice(0, 7))) missing.push(`${c.sha.slice(0, 10)} ${c.title}`);
    }
  }
  report.push({ release, api, missing: missing.length });
  if (missing.length && process.argv.includes('--verbose')) {
    console.log(`\n${release}: ${missing.length}/${api} API commits not referenced`);
    for (const m of missing) console.log('  ' + m);
  }
}
const totalApi = report.reduce((n, r) => n + r.api, 0);
const totalMissing = report.reduce((n, r) => n + r.missing, 0);
console.log(`\n${files.length} entries, ${releaseIncludes.size} release overviews`);
console.log(`API commit coverage: ${totalApi - totalMissing}/${totalApi} referenced`);
for (const r of report.filter((r) => r.missing)) console.log(`  ${r.release}: ${r.missing} of ${r.api} unreferenced`);
if (problems) {
  console.log(`\n${problems} fixable problem(s); run with --fix`);
  process.exit(1);
}
