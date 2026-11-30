import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const courses = ['brunch', 'bowls', 'salads', 'sweets', 'tea'] as const;

const menu = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/menu' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        course: z.enum(courses),
        /** Price in pence, so we never do float maths on money. */
        price: z.number().int().positive(),
        ingredients: z.array(z.string()).min(1),
        dietary: z.array(z.enum(['v', 'vg', 'gf', 'n'])).default([]),
        featured: z.boolean().default(false),
        order: z.number().default(0),
        image: image().optional(),
        imageAlt: z.string().optional(),
        /** Present on the five dishes carried over from the 2020 Contentful menu. */
        since2020: z.boolean().default(false),
      })
      .refine((d) => !d.image || !!d.imageAlt, {
        message: 'Menu items with an image need imageAlt text',
        path: ['imageAlt'],
      }),
});

export const collections = { menu };
