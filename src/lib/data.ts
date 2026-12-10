// Build-time access to the committed data in /data and the content collections.
// Everything here runs during `astro build` only; nothing is fetched at runtime.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

const DATA = join(process.cwd(), 'data');
const json = <T>(...p: string[]): T => JSON.parse(readFileSync(join(DATA, ...p), 'utf8'));

export type Channel = 'ALPHA' | 'BETA' | 'STABLE' | 'RECOMMENDED';
export interface Build { id: number; time: string; channel: Channel; commits: { sha: string; time: string; message: string }[] }
export interface FillVersion {
  group: string; version: string; builds: number; firstBuild: number | null; latestBuild: number | null;
  firstTime: string | null; latestTime: string | null; latestChannel: Channel | null;
}
export interface Commit {
  sha: string; build: number; channel: Channel; time: string; title: string; body?: string; pr: number | null;
  author: string | null; repo: 'Paper' | 'Paper-archive' | null; kind: 'api' | 'server' | 'upstream' | 'build' | 'meta';
  apiFiles?: string[];
}
export interface DiffClass {
  name: string; status: 'NEW' | 'REMOVED' | 'MODIFIED' | 'UNCHANGED'; kind?: string; breaking?: string[];
  typeDeprecated?: true | 'for-removal'; deprecated?: string[]; undeprecated?: boolean; added?: string[]; removed?: string[];
  changed?: string[]; members?: number;
}
export interface ApiDiff {
  from: string; to: string; fromArtifact: string; toArtifact: string;
  stats: { classesAdded: number; classesRemoved: number; classesChanged: number; membersAdded: number; membersRemoved: number; deprecations: number; breaking: number };
  classes: DiffClass[];
}

export type Change = CollectionEntry<'changes'>;
export type ReleaseDoc = CollectionEntry<'releases'>;

/** Compare Minecraft/Paper version strings: 1.8.8 < 1.13-pre7 < 1.13 < 1.21.11 < 26.1.1 < 26.4-rc-1 < 26.4. */
export function compareVersions(a: string, b: string): number {
  const parse = (v: string) => {
    const m = v.match(/^([\d.]+)(?:-(pre|rc)-?(\d+))?/);
    const nums = (m?.[1] ?? '0').split('.').map(Number);
    const tag = m?.[2] ? (m[2] === 'pre' ? 1 : 2) : 3;
    return { nums, tag, n: Number(m?.[3] ?? 0) };
  };
  const pa = parse(a), pb = parse(b);
  for (let i = 0; i < Math.max(pa.nums.length, pb.nums.length); i++) {
    const d = (pa.nums[i] ?? 0) - (pb.nums[i] ?? 0);
    if (d) return d;
  }
  return pa.tag - pb.tag || pa.n - pb.n;
}

export const fillVersions = (): FillVersion[] => json<FillVersion[]>('versions.json');
export const buildsOf = (v: string): Build[] => json<Build[]>('builds', `${v}.json`);
export const commitsOf = (v: string): Commit[] =>
  existsSync(join(DATA, 'commits', `${v}.json`)) ? json<Commit[]>('commits', `${v}.json`) : [];
export const apiDiffOf = (v: string): ApiDiff | null =>
  existsSync(join(DATA, 'apidiff', `${v}.json`)) ? json<ApiDiff>('apidiff', `${v}.json`) : null;

/** Default folding of a Fill version into its release page: drop -pre / -rc suffixes. */
const baseRelease = (v: string) => v.replace(/-(pre|rc)-?\d+$/, '');

export interface Release {
  version: string;
  doc?: ReleaseDoc;
  fill: FillVersion[];          // Fill versions folded in, oldest first
  firstTime: string | null;
  latestTime: string | null;
  builds: number;
  latestChannel: Channel | null;
  group: string;                // e.g. "1.21", "26.4"
  changes: Change[];
  diff: ApiDiff | null;
}

let cache: Release[] | null = null;

export async function releases(): Promise<Release[]> {
  if (cache) return cache;
  const docs = await getCollection('releases');
  const changes = await getCollection('changes');
  const owner = new Map<string, string>();
  for (const d of docs) for (const inc of d.data.includes) owner.set(inc, d.data.version);
  const fill = fillVersions();
  const map = new Map<string, Release>();
  const ensure = (v: string): Release => {
    let r = map.get(v);
    if (!r) {
      r = { version: v, fill: [], firstTime: null, latestTime: null, builds: 0, latestChannel: null, group: '', changes: [], diff: null };
      map.set(v, r);
    }
    return r;
  };
  for (const f of fill) {
    const r = ensure(owner.get(f.version) ?? baseRelease(f.version));
    r.fill.push(f);
    r.group ||= f.group;
  }
  for (const d of docs) ensure(d.data.version).doc = d;
  for (const c of changes) ensure(c.data.version).changes.push(c);
  for (const r of map.values()) {
    r.fill.sort((a, b) => compareVersions(a.version, b.version));
    r.builds = r.fill.reduce((n, f) => n + f.builds, 0);
    const times = r.fill.flatMap((f) => [f.firstTime, f.latestTime]).filter(Boolean) as string[];
    times.sort();
    r.firstTime = r.doc ? r.doc.data.date.toISOString() : times[0] ?? null;
    r.latestTime = times.at(-1) ?? r.firstTime;
    const main = r.fill.find((f) => f.version === r.version) ?? r.fill.at(-1);
    r.latestChannel = main?.latestChannel ?? null;
    r.group ||= r.version.split('.').slice(0, 2).join('.');
    r.diff = apiDiffOf(r.version);
    r.changes.sort(sortChanges);
  }
  cache = [...map.values()].sort((a, b) => compareVersions(b.version, a.version));
  return cache;
}

const TYPE_ORDER = { removed: 0, changed: 1, deprecated: 2, added: 3, fixed: 4 } as const;
export function sortChanges(a: Change, b: Change): number {
  if (a.data.roundup !== b.data.roundup) return a.data.roundup ? 1 : -1;
  if (a.data.breaking !== b.data.breaking) return a.data.breaking ? -1 : 1;
  return TYPE_ORDER[a.data.type] - TYPE_ORDER[b.data.type] || a.data.title.localeCompare(b.data.title);
}

export async function allChanges(): Promise<Change[]> {
  const list = await getCollection('changes');
  return list.sort(
    (a, b) => compareVersions(b.data.version, a.data.version) || b.data.date.getTime() - a.data.date.getTime() || sortChanges(a, b),
  );
}

export const changeSlug = (c: Change) => c.id.split('/').slice(1).join('/') || c.id;

/** Short display form of a fully qualified name: org.bukkit.entity.Player$Spigot -> Player.Spigot */
export const simple = (fqcn: string) => fqcn.split('.').at(-1)!.replace(/\$/g, '.');
export const pkg = (fqcn: string) => fqcn.split('.').slice(0, -1).join('.');
/** Shortens every fully qualified type inside a signature. */
export const shortSig = (sig: string) => sig.replace(/\b(?:[a-z_][a-z0-9_]*\.)+([A-Z][\w$]*)/g, (_, n: string) => n.replace(/\$/g, '.'));
export const classSlug = (fqcn: string) => fqcn.replace(/\$/g, '-');

export interface ClassEvent { version: string; cls: DiffClass }
let classCache: Map<string, ClassEvent[]> | null = null;
/** Every class that appears in any API diff, with its per-release history (oldest first). */
export async function classHistory(): Promise<Map<string, ClassEvent[]>> {
  if (classCache) return classCache;
  const map = new Map<string, ClassEvent[]>();
  const rel = (await releases()).slice().reverse();
  for (const r of rel) {
    if (!r.diff) continue;
    for (const c of r.diff.classes) {
      if (!map.has(c.name)) map.set(c.name, []);
      map.get(c.name)!.push({ version: r.version, cls: c });
    }
  }
  classCache = map;
  return map;
}

export const fmtDate = (d: Date | string | null | undefined) =>
  d ? new Date(d).toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }) : '—';
export const isoDate = (d: Date | string | null | undefined) => (d ? new Date(d).toISOString().slice(0, 10) : '');

export const AREA_LABEL: Record<string, string> = {
  blocks: 'Blocks', items: 'Items', 'data-components': 'Data components', entities: 'Entities', players: 'Players',
  events: 'Events', world: 'World', commands: 'Commands', registry: 'Registries', inventory: 'Inventory', text: 'Text & chat',
  scheduler: 'Scheduler', plugins: 'Plugins', config: 'Config', network: 'Network', scoreboard: 'Scoreboard',
  recipes: 'Recipes', enchantments: 'Enchantments', potions: 'Potions', sound: 'Sound', particles: 'Particles',
  advancements: 'Advancements', persistence: 'Persistent data', datapacks: 'Datapacks', misc: 'Misc',
};
export const TYPE_LABEL: Record<string, string> = {
  added: 'Added', changed: 'Changed', deprecated: 'Deprecated', removed: 'Removed', fixed: 'Fixed',
};

export const GH = 'https://github.com/PaperMC/Paper';
export const commitUrl = (sha: string, repo?: string | null) =>
  `https://github.com/PaperMC/${repo === 'Paper-archive' ? 'Paper-archive' : 'Paper'}/commit/${sha}`;
export const prUrl = (n: number) => `${GH}/pull/${n}`;
