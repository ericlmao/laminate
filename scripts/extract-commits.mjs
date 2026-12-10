// Joins the build history in data/builds with local clones of the Paper
// repositories to classify every commit (API / server / upstream / build) and
// to record which API files it touched. Writes data/commits/<version>.json.
//
// Needs two local clones (paths overridable through env vars):
//   PAPER_REPO          clone of https://github.com/PaperMC/Paper          (default ~/.cache/laminate/Paper)
//   PAPER_ARCHIVE_REPO  clone of https://github.com/PaperMC/Paper-archive  (default ~/.cache/laminate/Paper-archive.git)
// Commits missing from both clones are still recorded, classified by message.
//
// Usage: node scripts/extract-commits.mjs [--force] [--only 26.4]
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { homedir } from 'node:os';
import { join } from 'node:path';

const CACHE = process.env.LAMINATE_CACHE ?? join(homedir(), '.cache', 'laminate');
const REPOS = [
  process.env.PAPER_REPO ?? join(CACHE, 'Paper'),
  process.env.PAPER_ARCHIVE_REPO ?? join(CACHE, 'Paper-archive.git'),
].filter((p) => existsSync(p));
const BUILDS = new URL('../data/builds/', import.meta.url);
const OUT = new URL('../data/commits/', import.meta.url);
const force = process.argv.includes('--force');
const onlyIdx = process.argv.indexOf('--only');
const only = onlyIdx > -1 ? process.argv[onlyIdx + 1] : null;

function git(repo, args) {
  try {
    return execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return null;
  }
}

function filesFor(sha) {
  for (const repo of REPOS) {
    const out = git(repo, ['show', '--no-renames', '--format=%an', '--name-only', sha]);
    if (out != null) {
      const [author, ...files] = out.split('\n').filter(Boolean);
      return { author, files, repo: repo.includes('archive') ? 'Paper-archive' : 'Paper' };
    }
  }
  return null;
}

const API_FILE = /^(paper-api\/|Paper-MojangAPI\/|paper-api-generator\/|patches\/api\/|Spigot-API-Patches\/|Paper-API\/|api\/)/;
const SERVER_FILE = /^(paper-server\/|patches\/server\/|Spigot-Server-Patches\/|paper-generator\/)/;

function classify(message, files) {
  const title = message.split('\n')[0];
  const lower = title.toLowerCase();
  if (/^\[auto\]|updated upstream|update upstream|upstream update/.test(lower)) return 'upstream';
  if (files) {
    const api = files.some((f) => API_FILE.test(f));
    const server = files.some((f) => SERVER_FILE.test(f));
    if (api) return 'api';
    if (server) return 'server';
    if (files.every((f) => /\.(md|txt)$|^\.github\//.test(f))) return 'meta';
    return 'build';
  }
  if (/\bapi\b|event\b|add .*(method|getter|setter)/i.test(title)) return 'api';
  return 'server';
}

const prOf = (msg) => {
  const m = msg.split('\n')[0].match(/\(#(\d+)\)\s*$/) ?? msg.match(/(?:PR|pull request) #(\d+)/i);
  return m ? Number(m[1]) : null;
};

await mkdir(OUT, { recursive: true });
const versions = (await readdir(BUILDS)).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
const seen = new Map();
for (const version of versions) {
  if (only && version !== only) continue;
  const file = new URL(`${version}.json`, OUT);
  const builds = JSON.parse(await readFile(new URL(`${version}.json`, BUILDS), 'utf8'));
  // Existing files are kept unless the build list has grown since they were written.
  if (existsSync(file) && !force) {
    const have = JSON.parse(await readFile(file, 'utf8')).length;
    const want = builds.reduce((n, b) => n + b.commits.length, 0);
    if (have === want) continue;
  }
  const commits = [];
  for (const b of builds) {
    for (const c of b.commits) {
      const info = seen.get(c.sha) ?? filesFor(c.sha);
      seen.set(c.sha, info);
      const [title, ...rest] = c.message.split('\n');
      const body = rest.join('\n').trim();
      commits.push({
        sha: c.sha,
        build: b.id,
        channel: b.channel,
        time: c.time,
        title: title.trim(),
        ...(body ? { body: body.length > 1500 ? body.slice(0, 1500) + '…' : body } : {}),
        pr: prOf(c.message),
        author: info?.author ?? null,
        repo: info?.repo ?? null,
        kind: classify(c.message, info?.files),
        ...(info ? { apiFiles: info.files.filter((f) => API_FILE.test(f)).slice(0, 40) } : {}),
      });
    }
  }
  await writeFile(file, JSON.stringify(commits, null, 1) + '\n');
  const counts = commits.reduce((a, c) => ((a[c.kind] = (a[c.kind] ?? 0) + 1), a), {});
  console.log(version, JSON.stringify(counts));
}
