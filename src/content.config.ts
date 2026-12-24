import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { writeupCategories, writeupDifficulties } from "@/config/writeups";

const writeups = defineCollection({
  loader: glob({ base: "./src/content/writeups", pattern: "{fr,en}/*.mdx" }),
  schema: z.object({
    title: z.string().max(80),
    description: z.string().max(160),
    publishedAt: z.coerce.date(),
    category: z.enum(writeupCategories),
    difficulty: z.enum(writeupDifficulties),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ base: "./src/content/pages", pattern: "{fr,en}/*.md" }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    description: z.string().max(160),
    updatedAt: z.coerce.date(),
  }),
});

export const collections = { writeups, pages };
