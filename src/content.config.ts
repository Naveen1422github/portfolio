import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const url = z.string().url();

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      tagline: z.string().min(1),
      status: z.enum(['live', 'in-progress', 'archived']),
      featured: z.boolean().default(false),
      order: z.number().int(),
      // Omit a key instead of writing "" — empty strings fail .url() on purpose.
      links: z
        .object({ live: url.optional(), store: url.optional(), github: url.optional(), drive: url.optional() })
        .default({}),
      note: z.string().optional(), // e.g. "Open-sourcing soon"
      youtube: z.string().regex(/^[A-Za-z0-9_-]{11}$/, 'YouTube id must be the 11-char video id, not a URL').optional(),
      cover: image().optional(),
      screenshots: z.array(image()).default([]),
      tech: z.array(z.string()).default([]),
    }),
});

export const collections = { projects };
