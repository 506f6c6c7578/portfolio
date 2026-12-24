import { getCollection, type CollectionEntry } from "astro:content";
import { locales, type Locale } from "@/i18n/config";
import { getPublications } from "@/lib/publications";
import { getTrainings } from "@/lib/training";
import { isVisible } from "@/lib/visibility";

export type ResumeEntry = CollectionEntry<"resume">;

const ongoingRank = "9999";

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
  const getStart = ({ data }: ResumeEntry) => data.startedAt ?? ongoingRank;
  return entries.sort((a, b) => getStart(b).localeCompare(getStart(a)));
}

export async function hasResume() {
  return Object.keys(files).length > 0 || (await getResumeEntries()).length > 0;
}

export async function getSkills(locale: Locale) {
  const [projects, trainings] = await Promise.all([
    getPublications("projects", locale),
    getTrainings(),
  ]);
  return {
    topics: [
      ...new Set([
        ...projects.flatMap(({ data }) => data.skills),
        ...trainings.flatMap(({ data }) => data.skills[locale]),
      ]),
    ],
    technologies: [...new Set(projects.flatMap(({ data }) => data.tags))],
  };
}
