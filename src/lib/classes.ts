import { allChanges, classHistory, type Change, type ClassEvent } from './data';

export interface ClassInfo { name: string; events: ClassEvent[]; changes: Change[] }

let cache: ClassInfo[] | null = null;
/** Every type that appears in an API diff or a written entry. */
export async function allClasses(): Promise<ClassInfo[]> {
  if (cache) return cache;
  const hist = await classHistory();
  const changes = await allChanges();
  const map = new Map<string, ClassInfo>();
  for (const [name, events] of hist) map.set(name, { name, events, changes: [] });
  for (const c of changes) {
    for (const k of c.data.classes) {
      const name = k.trim();
      if (!/^[a-z][\w.]*\.[A-Z][\w$]*$/.test(name)) continue;
      if (!map.has(name)) map.set(name, { name, events: [], changes: [] });
      map.get(name)!.changes.push(c);
    }
  }
  cache = [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
  return cache;
}
