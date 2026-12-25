import { getCollection, type CollectionEntry } from "astro:content";
import { locales, type Locale } from "@/i18n/config";
import { isVisible } from "@/lib/visibility";

export type ResumeEntry = CollectionEntry<"resume">;

const ongoingRank = "9999";

const compareLatestFirst = (a = ongoingRank, b = ongoingRank) => b.localeCompare(a);

const files = import.meta.glob<string>("/src/assets/cv/paul-viandier-*.pdf", {
  query: "?url&no-inline",
  import: "default",
  eager: true,
});

export function getResumeFile(locale: Locale) {
  const candidates = [locale, ...locales.filter((other) => other !== locale)];
  return candidates
    .map((language) => ({
      language,
      url: files[`/src/assets/cv/paul-viandier-${language}.pdf`],
    }))
    .find(({ url }) => url);
}

export async function getResumeEntries() {
  const entries = await getCollection("resume", isVisible);
  return entries.sort(
    ({ data: a }, { data: b }) =>
      compareLatestFirst(a.endedAt, b.endedAt) || compareLatestFirst(a.startedAt, b.startedAt),
  );
}

export async function hasResume() {
  return Object.keys(files).length > 0 || (await getResumeEntries()).length > 0;
}
