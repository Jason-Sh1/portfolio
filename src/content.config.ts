import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Each project is one markdown file.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Paper colour of the project's page and panel. Gold is the footer's, so it can't be used here. */
    tone: z.enum(['sky', 'pink', 'mint', 'blue']),
    date: z.coerce.date(),
    /** Shown instead of the month when the work spans several, e.g. "November to December 2026". */
    period: z.string().optional(),
    /** Position on the home page; lower comes first. */
    order: z.number().int(),
    /** One line for the home page. */
    function: z.string().max(90),
    summary: z.string().max(340),
    status: z.enum(['Shipped', 'Complete', 'In progress', 'Hackathon build']),
    award: z.string().optional(),
    team: z.string().optional(),
    tags: z.array(z.string()).default([]),
    github: z.string().url().optional(),
    demo: z.string().url().optional(),
    features: z.array(z.string()).min(2),
    specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    /** How it works, in order. */
    pipeline: z.array(z.object({ label: z.string(), detail: z.string().optional() })).min(2),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
