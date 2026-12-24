import {
  FileUser,
  FolderGit2,
  GraduationCap,
  Mail,
  Newspaper,
  NotebookText,
} from "lucide-react";
import { publicationPaths } from "@/config/publications";
import { sectionIcons } from "@/config/sections";
import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/paths";
import { ui } from "@/i18n/ui";
import { getPublications } from "@/lib/publications";
import { hasResume } from "@/lib/resume";
import { getTrainings } from "@/lib/training";

const maxLinks = 6;
const homeSections = ["tools", "astrophysics"] as const;

export async function getNavLinks(locale: Locale) {
  const { sections, projects, training, writeups, posts, resume, contact } = ui[locale];
  const [projectEntries, trainingEntries, writeupEntries, postEntries, isResumeVisible] =
    await Promise.all([
      getPublications("projects", locale),
      getTrainings(),
      getPublications("writeups", locale),
      getPublications("posts", locale),
      hasResume(),
    ]);

  const pages = [
    {
      path: publicationPaths.projects,
      icon: FolderGit2,
      label: projects.label,
      isVisible: projectEntries.length > 0,
    },
    {
      path: "/training/",
      icon: GraduationCap,
      label: training.label,
      isVisible: trainingEntries.length > 0,
    },
    {
      path: publicationPaths.writeups,
      icon: NotebookText,
      label: writeups.label,
      isVisible: writeupEntries.length > 0,
    },
    {
      path: publicationPaths.posts,
      icon: Newspaper,
      label: posts.label,
      isVisible: postEntries.length > 0,
    },
    { path: "/cv/", icon: FileUser, label: resume.label, isVisible: isResumeVisible },
    { path: "/contact/", icon: Mail, label: contact.label, isVisible: true },
  ]
    .filter(({ isVisible }) => isVisible)
    .map(({ path, icon, label }) => ({ href: localizePath(path, locale), icon, label }));

  const homeLinks = homeSections.slice(0, maxLinks - pages.length).map((id) => ({
    href: `${localizePath("/", locale)}#${id}`,
    icon: sectionIcons[id],
    label: sections[id].label,
  }));

  return [...pages.slice(0, -1), ...homeLinks, ...pages.slice(-1)];
}
