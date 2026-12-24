import { getCollection, type CollectionEntry } from "astro:content";
import { locales, type Locale } from "@/i18n/config";

export type Writeup = CollectionEntry<"writeups">;

const wordsPerMinute = 200;

export async function getWriteups(locale: Locale) {
  const writeups = await getCollection(
    "writeups",
    ({ id, data }) => id.startsWith(`${locale}/`) && (import.meta.env.DEV || !data.draft),
  );
  return writeups.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getWriteupsByLocale() {
  return Promise.all(
    locales.map(async (locale) => ({ locale, writeups: await getWriteups(locale) })),
  );
}

export function getWriteupSlug({ id }: Writeup) {
  return id.slice(id.indexOf("/") + 1);
}

export function getReadingTime({ body = "" }: Writeup) {
  return Math.max(1, Math.round(body.trim().split(/\s+/).length / wordsPerMinute));
}
