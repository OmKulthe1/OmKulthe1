import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Modular project collection.
 * Drop any new `.md` file inside `src/content/projects/` to publish a project
 * card and its full case-study page automatically.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(220),
    category: z.enum(['Software & AI', 'Game Dev']).default('Software & AI'),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    status: z.enum(['Public', 'Active', 'Archived', 'OSS', 'Game Jam']).default('Public'),
    year: z.string().optional(),
    role: z.string().default('Developer'),
    primaryLanguage: z.string(),
    tags: z.array(z.string()).default([]),
    repoUrl: z.url().optional(),
    liveUrl: z.url().optional(),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = { projects };
