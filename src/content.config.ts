import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const AREAS = [
  'blocks', 'items', 'data-components', 'entities', 'players', 'events', 'world', 'commands',
  'registry', 'inventory', 'text', 'scheduler', 'plugins', 'config', 'network', 'scoreboard',
  'recipes', 'enchantments', 'potions', 'sound', 'particles', 'advancements', 'persistence',
  'datapacks', 'misc',
] as const;

export const TYPES = ['added', 'changed', 'deprecated', 'removed', 'fixed'] as const;

const changes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/changes', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    version: z.string(),
    build: z.number().int().optional(),
    date: z.coerce.date(),
    type: z.enum(TYPES),
    breaking: z.boolean().default(false),
    areas: z.array(z.enum(AREAS)).min(1),
    classes: z.array(z.string()).default([]),
    prs: z.array(z.number().int()).default([]),
    // Numbers appear when YAML reads an unquoted all-digit SHA; check-content --fix quotes them.
    commits: z.array(z.union([z.string(), z.number()]).transform(String)).default([]),
    roundup: z.boolean().default(false),
  }),
});

const releases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/releases', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    version: z.string(),
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    includes: z.array(z.string()).default([]),
  }),
});

export const collections = { changes, releases };
