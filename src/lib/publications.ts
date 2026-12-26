import { getCollection, type CollectionEntry } from "astro:content";
import { publicationPaths, type PublicationCollection } from "@/config/publications";
import { locales, type Locale } from "@/i18n/config";
import { getLocaleParam, localizePath } from "@/i18n/paths";
import { ui } from "@/i18n/ui";
import { isVisible } from "@/lib/visibility";

export type Publication = CollectionEntry<PublicationCollection>;

const wordsPerMinute = 200;

export async function getPublications<Collection extends PublicationCollection>(
  collection: Collection,
  locale: Locale,
): Promise<CollectionEntry<Collection>[]> {
  const publications = await getCollection(collection);
  return publications
    .filter((publication) => publication.id.startsWith(`${locale}/`) && isVisible(publication))
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getFeaturedProjects(locale: Locale) {
  return (await getPublications("projects", locale)).filter(({ data }) => data.featured);
}

async function getPublicationsByLocale<Collection extends PublicationCollection>(
  collection: Collection,
) {
  const groups = await Promise.all(
    locales.map(async (locale) => ({
      locale,
      publications: await getPublications(collection, locale),
    })),
  );
  return groups.filter(({ publications }) => publications.length > 0);
}

export async function getPublicationIndexPaths<Collection extends PublicationCollection>(
  collection: Collection,
) {
  const groups = await getPublicationsByLocale(collection);
  const availableLocales = groups.map(({ locale }) => locale);
  return groups.map(({ locale, publications }) => ({
    params: { locale: getLocaleParam(locale) },
    props: { locale, publications, availableLocales },
  }));
}

export async function getPublicationPaths<Collection extends PublicationCollection>(
  collection: Collection,
) {
  const groups = await getPublicationsByLocale(collection);
  return groups.flatMap(({ locale, publications }) =>
    publications
      .filter((publication) => !getWebsite(publication))
      .map((publication) => {
        const slug = getPublicationSlug(publication);
        const availableLocales = groups
          .filter((group) => group.publications.some((other) => getPublicationSlug(other) === slug))
          .map((group) => group.locale);
        return {
          params: { locale: getLocaleParam(locale), slug },
          props: { locale, publication, availableLocales },
        };
      }),
  );
}

function getWebsite({ data }: Publication) {
  return "website" in data ? data.website : undefined;
}

export function getPublicationLink(publication: Publication, locale: Locale) {
  const website = getWebsite(publication);
  const path = `${publicationPaths[publication.collection]}${getPublicationSlug(publication)}/`;
  return { href: website ?? localizePath(path, locale), isExternal: website !== undefined };
}

function getPublicationSlug({ id }: Pick<Publication, "id">) {
  return id.slice(id.indexOf("/") + 1);
}

export function getReadingTime({ body = "" }: Publication) {
  return Math.max(1, Math.round(body.trim().split(/\s+/).length / wordsPerMinute));
}

export function getCategoryLabel({ collection, data }: Publication, locale: Locale) {
  const labels: Record<string, string> = ui[locale][collection].categories;
  return labels[data.category];
}
