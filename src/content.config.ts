import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per post in src/content/blog/. The file name becomes the URL.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    lang: z.enum(['en', 'th']).default('en'),
    tags: z.array(z.string()).default([]),
    // Drafts appear in `npm run dev` only, never on the published site.
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
