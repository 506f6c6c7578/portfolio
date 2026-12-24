import { FolderGit2, GraduationCap, Telescope, Wrench, type LucideIcon } from "lucide-react";

export type SectionId = "projects" | "tools" | "training" | "astrophysics";

export const sectionIcons: Record<SectionId, LucideIcon> = {
  projects: FolderGit2,
  tools: Wrench,
  training: GraduationCap,
  astrophysics: Telescope,
};
