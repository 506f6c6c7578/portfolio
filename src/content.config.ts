import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import {
  publicationCategories,
  writeupDifficulties,
  writeupPlatforms,
} from "@/config/publications";
import { resumeKinds } from "@/config/resume";
import { trainingKinds, trainingProfiles } from "@/config/training";

const publication = z.object({
  title: z.string().max(80),
  description: z.string().max(160),
  publishedAt: z.coerce.date(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

const localizedText = z.object({ fr: z.string().min(1), en: z.string().min(1) });
const localizedList = z.object({ fr: z.array(z.string()), en: z.array(z.string()) });
const localizableText = z.union([
  localizedText,
  z
    .string()
    .min(1)
    .transform((text) => ({ fr: text, en: text })),
]);
const yearOrMonth = z.coerce.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/);

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "{fr,en}/*.mdx" }),
  schema: publication.extend({
    category: z.enum(publicationCategories.projects),
    skills: z.array(z.string()).default([]),
    repository: z.url({ protocol: /^https$/ }).optional(),
    website: z.url({ protocol: /^https$/ }).optional(),
    featured: z.boolean().default(false),
  }),
});

const writeups = defineCollection({
  loader: glob({ base: "./src/content/writeups", pattern: "{fr,en}/*.mdx" }),
  schema: publication.extend({
    category: z.enum(publicationCategories.writeups),
    difficulty: z.enum(writeupDifficulties),
    platform: z.enum(writeupPlatforms),
  }),
});

const posts = defineCollection({
  loader: glob({ base: "./src/content/posts", pattern: "{fr,en}/*.mdx" }),
  schema: publication.extend({ category: z.enum(publicationCategories.posts) }),
});

const training = defineCollection({
  loader: glob({ base: "./src/content/training", pattern: "*.yaml" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        provider: z.string(),
        kind: z.enum(trainingKinds),
        completedAt: z.date().optional(),
        description: localizedText,
        preview: image().optional(),
        profile: z.enum(trainingProfiles).optional(),
        draft: z.boolean().default(false),
      })
      .refine(({ draft, completedAt }) => draft || completedAt, {
        path: ["completedAt"],
        error: "A published training requires its completion date",
      }),
});

const resume = defineCollection({
  loader: glob({ base: "./src/content/resume", pattern: "*.yaml" }),
  schema: z.object({
    kind: z.enum(resumeKinds),
    title: localizedText,
    organization: localizableText,
    location: localizableText.optional(),
    startedAt: yearOrMonth.optional(),
    endedAt: yearOrMonth.optional(),
    description: localizedText.optional(),
    highlights: localizedList.optional(),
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

export const collections = { projects, writeups, posts, training, resume, pages };
