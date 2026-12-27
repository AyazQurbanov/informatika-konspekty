import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const topics = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/topics' }),
  schema: z.object({
    id: z.string(),
    order: z.number(),
    category: z.string(),
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    definitionHtml: z.string().optional(),
    sections: z.array(
      z.object({
        id: z.string(),
        shortTitle: z.string().optional(),
        title: z.string(),
        html: z.string(),
      })
    ),
    quiz: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { topics };
