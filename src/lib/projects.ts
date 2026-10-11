import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Status = Project['data']['status'];

export const statusLabel: Record<Status, string> = {
  live: 'Live',
  'in-progress': 'In progress',
  archived: 'Archived',
};

export async function getSortedProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** First featured project (by order) wins; zero featured → null. */
export function splitFeatured(list: Project[]): { featured: Project | null; rest: Project[] } {
  const featured = list.find((p) => p.data.featured) ?? null;
  return { featured, rest: list.filter((p) => p !== featured && p.data.status !== 'archived') };
}

/** Only links that exist; the first present one is the primary button. */
export function projectLinks(p: Project): { label: string; href: string; primary: boolean }[] {
  const l = p.data.links;
  const items = [
    { label: 'Open app ↗', href: l.live },
    { label: 'Chrome Web Store ↗', href: l.store },
    { label: 'GitHub ↗', href: l.github },
  ].filter((i): i is { label: string; href: string } => Boolean(i.href));
  return items.map((i, idx) => ({ ...i, primary: idx === 0 }));
}
