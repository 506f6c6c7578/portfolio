import { FolderGit2, Telescope, Wrench, type LucideIcon } from "lucide-react";

export const sectionIds = ["projects", "tools", "astrophysics"] as const;

export type SectionId = (typeof sectionIds)[number];

export const sectionIcons: Record<SectionId, LucideIcon> = {
  projects: FolderGit2,
  tools: Wrench,
  astrophysics: Telescope,
};
