import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const list = z.array(z.string()).nullish().transform(v => v ?? []);

const blog = defineCollection({
  // The id is the path, "zh/2022-09-13-柏林噪声"; the file name is the post's URL.
  loader: glob({ base: './src/content/blog', pattern: '{en,zh}/*.md', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.coerce.string(),
    date: z.coerce.date(),
    description: z.string().nullish().transform(v => v ?? ''),
    tags: list,
    image: z.string().nullish(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
