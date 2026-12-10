import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { allChanges } from '../lib/data';
import { url } from '../lib/url';

export async function GET(context: APIContext) {
  const items = (await allChanges())
    .slice()
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .slice(0, 100);
  return rss({
    title: 'Laminate: PaperMC API changes',
    description: 'New PaperMC API changes, explained: before, now, and how to use them.',
    site: context.site!,
    items: items.map((c) => ({
      title: `[${c.data.version}] ${c.data.title}`,
      description: c.data.summary,
      pubDate: c.data.date,
      link: url(`/changes/${c.id}/`),
      categories: [c.data.type, ...c.data.areas, ...(c.data.breaking ? ['breaking'] : [])],
    })),
  });
}
