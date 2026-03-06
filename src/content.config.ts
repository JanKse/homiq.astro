import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    category: z.string(),
    excerpt: z.string(),
    locale: z.enum(['cs', 'sk', 'en']),
    image: z.string().optional(),
    published: z.boolean().default(true),
  }),
});

export const collections = { blog };
