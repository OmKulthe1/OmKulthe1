import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;

export async function getSortedProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection('projects');
  return entries.sort((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    const yearDiff = (b.data.year ?? '').localeCompare(a.data.year ?? '');
    return yearDiff !== 0 ? yearDiff : a.data.title.localeCompare(b.data.title);
  });
}

export async function getFeaturedProjects(): Promise<ProjectEntry[]> {
  const sorted = await getSortedProjects();
  return sorted.filter((project) => project.data.featured);
}

export function getAllProjectTags(projects: ProjectEntry[]): string[] {
  const tagSet = new Set<string>();
  for (const project of projects) {
    for (const tag of project.data.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet);
}

