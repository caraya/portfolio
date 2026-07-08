// src/content.config.ts
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod'
import { glob } from 'astro/loaders'; // 1. Import the official glob loader

// Collection B: Projects
const projectSchema = z.object({
  title: z.string(),
  author: z.string().optional().default('Carlos Araya'),
  date: z.coerce.date(),
  types: z.array(z.string()).optional().default([]),
  language: z.string().optional(),
  desc: z.string().optional(),
  draft: z.boolean().default(false),
  baseline: z.boolean().optional().default(false),
  colorjs: z.boolean().optional().default(false),
  youtube: z.boolean().optional().default(false),
  vimeo: z.boolean().optional().default(false),
  mavo: z.boolean().optional().default(false),
  mermaid: z.boolean().optional().default(false),
});

// 2. Point separate loaders to their respective workspace folders using the shared schema
const aiProjects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/ai-projects' }),
  schema: projectSchema,
});

const codeProjects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/code-projects' }),
  schema: projectSchema,
});

const idProjects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/id-projects' }),
  schema: projectSchema,
});

// 3. Export all three collections explicitly
export const collections = {
  'ai-projects': aiProjects,
  'code-projects': codeProjects,
  'id-projects': idProjects,
};
