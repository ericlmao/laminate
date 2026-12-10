// Computes a complete, mechanical public-API diff between consecutive Paper
// releases using japicmp, and stores a compact JSON summary per release in
// data/apidiff/<version>.json. Results are static: a version that already has
// a diff file is skipped unless --force is passed.
//
// Requirements: Java 21+ on PATH. Jars and japicmp are cached in
// $LAMINATE_CACHE (default ~/.cache/laminate).
//
// Usage: node scripts/api-diff.mjs [--force] [--latest] [--only 26.4] [--reuse-xml]
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { XMLParser } from 'fast-xml-parser';

const CACHE = process.env.LAMINATE_CACHE ?? join(homedir(), '.cache', 'laminate');
const JARS = join(CACHE, 'jars');
const JAPICMP = join(CACHE, 'japicmp.jar');
const JAPICMP_URL =
  'https://repo1.maven.org/maven2/com/github/siom79/japicmp/japicmp/0.28.0/japicmp-0.28.0-jar-with-dependencies.jar';
const REPO = 'https://repo.papermc.io/repository/maven-public';
const OUT = new URL('../data/apidiff/', import.meta.url);
const force = process.argv.includes('--force');
// --latest recomputes the diffs of the two newest releases, whose jars change with every build.
const latest = process.argv.includes('--latest');
const onlyIdx = process.argv.indexOf('--only');
const only = onlyIdx > -1 ? process.argv[onlyIdx + 1] : null;

// Release order, derived from the Fill version list (data/versions.json): every
// final release from 1.16.5 on. `coord` resolves the jar on the Paper Maven repository.
const isFinal = (v) => !/-(pre|rc)/.test(v);
const cmp = (a, b) => {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) - (pb[i] ?? 0);
  return 0;
};
const fillVersions = JSON.parse(await readFile(new URL('../data/versions.json', import.meta.url), 'utf8')).map((v) => v.version);
export const RELEASES = fillVersions
  .filter((v) => isFinal(v) && cmp(v, '1.16.5') >= 0)
  .sort(cmp)
  .map((v) => ({
    version: v,
    coord: v === '1.16.5'
      ? { group: 'com/destroystokyo/paper', snapshot: '1.16.5-R0.1-SNAPSHOT' }
      : v.startsWith('1.')
        ? { group: 'io/papermc/paper', snapshot: `${v}-R0.1-SNAPSHOT` }
        : { group: 'io/papermc/paper', buildPrefix: `${v}.build.` },
  }));

const UA = { 'User-Agent': 'laminate-changelog-builder' };
async function text(url) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.text();
}
async function download(url, dest) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  await writeFile(dest, Buffer.from(await r.arrayBuffer()));
}

async function resolveJar({ version, coord }) {
  const base = `${REPO}/${coord.group}/paper-api`;
  if (coord.snapshot) {
    const meta = await text(`${base}/${coord.snapshot}/maven-metadata.xml`);
    const blocks = [...meta.matchAll(/<snapshotVersion>([\s\S]*?)<\/snapshotVersion>/g)].map((m) => m[1]);
    const main = blocks.find((b) => b.includes('<extension>jar</extension>') && !b.includes('<classifier>'));
    const value = main.match(/<value>(.*?)<\/value>/)[1];
    return { url: `${base}/${coord.snapshot}/paper-api-${value}.jar`, artifact: value };
  }
  const meta = await text(`${base}/maven-metadata.xml`);
  const versions = [...meta.matchAll(/<version>(.*?)<\/version>/g)]
    .map((m) => m[1])
    .filter((v) => v.startsWith(coord.buildPrefix));
  versions.sort((a, b) => parseInt(a.slice(coord.buildPrefix.length)) - parseInt(b.slice(coord.buildPrefix.length)));
  const latest = versions.at(-1);
  if (!latest) throw new Error(`no artifacts for ${version}`);
  return { url: `${base}/${latest}/paper-api-${latest}.jar`, artifact: latest };
}

const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
const simpleName = (fqn) => fqn;

function describeMethod(m) {
  const params = arr(m.parameters?.parameter).map((p) => p['@_type']);
  const ret = m.returnType?.['@_newValue'] !== 'n.a.' ? m.returnType?.['@_newValue'] : m.returnType?.['@_oldValue'];
  return `${m['@_name']}(${params.join(', ')})${ret && ret !== 'void' ? ': ' + ret : ''}`;
}
function describeCtor(c) {
  const params = arr(c.parameters?.parameter).map((p) => p['@_type']);
  return `<init>(${params.join(', ')})`;
}
function hasDeprecated(annotations, side) {
  return arr(annotations?.annotation).some(
    (a) => a['@_fullyQualifiedName'] === 'java.lang.Deprecated' && ['NEW', 'UNCHANGED', 'MODIFIED'].includes(a['@_changeStatus']) && (side === 'new' ? a['@_changeStatus'] !== 'REMOVED' : true),
  );
}
function deprecationAdded(annotations) {
  return arr(annotations?.annotation).some((a) => a['@_fullyQualifiedName'] === 'java.lang.Deprecated' && a['@_changeStatus'] === 'NEW');
}
function deprecationForRemoval(annotations) {
  const dep = arr(annotations?.annotation).find((a) => a['@_fullyQualifiedName'] === 'java.lang.Deprecated');
  if (!dep) return false;
  return arr(dep.elements?.element).some((e) => e['@_name'] === 'forRemoval' && JSON.stringify(e).includes('true'));
}
function deprecationRemoved(annotations) {
  return arr(annotations?.annotation).some((a) => a['@_fullyQualifiedName'] === 'java.lang.Deprecated' && a['@_changeStatus'] === 'REMOVED');
}

function summarise(xml) {
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_' });
  // fast-xml-parser refuses a tag literally named "constructor".
  const doc = parser.parse(xml.replace(/<(\/?)constructor\b/g, '<$1ctor'));
  const classes = arr(doc.japicmp?.classes?.class);
  const out = [];
  for (const c of classes) {
    const name = c['@_fullyQualifiedName'];
    const status = c['@_changeStatus'];
    const entry = { name, status, kind: (c.classType?.['@_newType'] !== 'n.a.' ? c.classType?.['@_newType'] : c.classType?.['@_oldType'])?.toLowerCase() };
    const incompat = arr(c.compatibilityChanges?.compatibilityChange)
      .filter((x) => x['@_binaryCompatible'] === 'false' || x['@_sourceCompatible'] === 'false')
      .map((x) => x['@_type']);
    if (incompat.length) entry.breaking = [...new Set(incompat)];
    // Type-level deprecation lives in typeDeprecated; `deprecated` is the list of deprecated members.
    if (deprecationAdded(c.annotations)) entry.typeDeprecated = deprecationForRemoval(c.annotations) ? 'for-removal' : true;
    if (deprecationRemoved(c.annotations)) entry.undeprecated = true;

    const members = { added: [], removed: [], changed: [], deprecated: [] };
    for (const m of arr(c.methods?.method)) {
      const sig = describeMethod(m);
      const st = m['@_changeStatus'];
      if (st === 'NEW') members.added.push(sig);
      else if (st === 'REMOVED') members.removed.push(sig);
      else if (st === 'MODIFIED') {
        const rt = m.returnType;
        const note = rt && rt['@_changeStatus'] === 'MODIFIED' ? `return ${rt['@_oldValue']} → ${rt['@_newValue']}` : 'modified';
        if (deprecationAdded(m.annotations)) members.deprecated.push(sig + (deprecationForRemoval(m.annotations) ? ' [for removal]' : ''));
        else members.changed.push(`${sig} (${note})`);
      } else if (deprecationAdded(m.annotations)) {
        members.deprecated.push(sig + (deprecationForRemoval(m.annotations) ? ' [for removal]' : ''));
      }
    }
    for (const k of arr(c.constructors?.ctor)) {
      const sig = describeCtor(k);
      const st = k['@_changeStatus'];
      if (st === 'NEW') members.added.push(sig);
      else if (st === 'REMOVED') members.removed.push(sig);
      else if (deprecationAdded(k.annotations)) members.deprecated.push(sig);
    }
    for (const f of arr(c.fields?.field)) {
      const sig = `${f['@_name']}: ${f.type?.['@_newValue'] !== 'n.a.' ? f.type?.['@_newValue'] : f.type?.['@_oldValue']}`;
      const st = f['@_changeStatus'];
      if (st === 'NEW') members.added.push(sig);
      else if (st === 'REMOVED') members.removed.push(sig);
      else if (deprecationAdded(f.annotations)) members.deprecated.push(sig + (deprecationForRemoval(f.annotations) ? ' [for removal]' : ''));
    }
    for (const k of Object.keys(members)) if (members[k].length) entry[k] = members[k].sort();
    const interesting =
      status !== 'UNCHANGED' || entry.typeDeprecated || Object.keys(members).some((k) => members[k].length);
    if (!interesting) continue;
    // A brand new or removed class lists members implicitly; keep only the count.
    if (status === 'NEW' || status === 'REMOVED') {
      entry.members = (entry.added?.length ?? 0) + (entry.removed?.length ?? 0);
      delete entry.added;
      delete entry.removed;
    }
    out.push(entry);
  }
  out.sort((a, b) => a.name.localeCompare(b.name));
  return out;
}

async function ensureJar(rel) {
  const dest = join(JARS, `${rel.version}.jar`);
  const info = await resolveJar(rel);
  const metaFile = dest + '.artifact';
  const cached = existsSync(dest) && existsSync(metaFile) && (await readFile(metaFile, 'utf8')) === info.artifact;
  if (!cached) {
    console.log(`  downloading ${info.artifact}`);
    await download(info.url, dest);
    await writeFile(metaFile, info.artifact);
  }
  return { path: dest, artifact: info.artifact };
}

await mkdir(JARS, { recursive: true });
await mkdir(OUT, { recursive: true });
if (!existsSync(JAPICMP)) await download(JAPICMP_URL, JAPICMP);

for (let i = 1; i < RELEASES.length; i++) {
  const prev = RELEASES[i - 1];
  const cur = RELEASES[i];
  if (only && cur.version !== only) continue;
  const file = new URL(`${cur.version}.json`, OUT);
  const isLatest = latest && i >= RELEASES.length - 2;
  if (existsSync(file) && !force && !isLatest) continue;
  console.log(`${prev.version} → ${cur.version}`);
  const oldJar = await ensureJar(prev);
  const newJar = await ensureJar(cur);
  const xmlPath = join(CACHE, `japicmp-${cur.version}.xml`);
  if (!(process.argv.includes('--reuse-xml') && existsSync(xmlPath))) execFileSync(
    'java',
    ['-jar', JAPICMP, '-o', oldJar.path, '-n', newJar.path, '-a', 'protected', '--ignore-missing-classes',
      '--only-modified', '-x', xmlPath, '--report-only-summary'],
    { stdio: ['ignore', 'ignore', 'inherit'], maxBuffer: 1 << 28 },
  );
  const classes = summarise(await readFile(xmlPath, 'utf8'));
  const stats = {
    classesAdded: classes.filter((c) => c.status === 'NEW').length,
    classesRemoved: classes.filter((c) => c.status === 'REMOVED').length,
    classesChanged: classes.filter((c) => c.status === 'MODIFIED' || c.status === 'UNCHANGED').length,
    membersAdded: classes.reduce((n, c) => n + (c.added?.length ?? 0), 0),
    membersRemoved: classes.reduce((n, c) => n + (c.removed?.length ?? 0), 0),
    deprecations:
      classes.filter((c) => c.typeDeprecated).length + classes.reduce((n, c) => n + (c.deprecated?.length ?? 0), 0),
    // A type counts as breaking when it was removed, has incompatible class-level changes,
    // or lost or changed members.
    breaking: classes.filter((c) => c.breaking || c.status === 'REMOVED' || c.removed?.length || c.changed?.length).length,
  };
  await writeFile(
    file,
    JSON.stringify({ from: prev.version, to: cur.version, fromArtifact: oldJar.artifact, toArtifact: newJar.artifact, stats, classes }, null, 1) + '\n',
  );
  console.log('  ', JSON.stringify(stats));
}
