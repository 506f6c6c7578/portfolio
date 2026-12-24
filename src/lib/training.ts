import { getCollection, type CollectionEntry } from "astro:content";
import { isVisible } from "@/lib/visibility";

export type Training = CollectionEntry<"training">;

const certificates = import.meta.glob<string>("/src/content/training/*.pdf", {
  query: "?url&no-inline",
  import: "default",
  eager: true,
});

export function getCertificateUrl({ id, data }: Training) {
  const url = certificates[`/src/content/training/${id}.pdf`];
  if (!url && !data.draft) {
    throw new Error(`Missing certificate: src/content/training/${id}.pdf`);
  }
  return url;
}

export async function getTrainings() {
  const trainings = await getCollection("training", isVisible);
  const getTime = ({ data }: Training) => data.completedAt?.getTime() ?? 0;
  return trainings.sort((a, b) => getTime(b) - getTime(a));
}
