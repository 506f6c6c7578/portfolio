export const publicationCategories = {
  projects: [
    "development",
    "linux",
    "networking",
    "cybersecurity",
    "virtualization",
    "homelab",
  ],
  writeups: ["active-directory", "web", "privesc", "research"],
  posts: [
    "cybersecurity",
    "networking",
    "linux",
    "tools",
    "vulnerabilities",
    "news",
    "astrophysics",
  ],
} as const;

export type PublicationCollection = keyof typeof publicationCategories;

export type PublicationCategory<Collection extends PublicationCollection> =
  (typeof publicationCategories)[Collection][number];

export const publicationPaths = {
  projects: "/projects/",
  writeups: "/writeups/",
  posts: "/blog/",
} satisfies Record<PublicationCollection, string>;

export const writeupDifficulties = ["easy", "medium", "hard", "insane"] as const;

export const writeupPlatforms = ["tryhackme", "hackthebox", "root-me", "personal"] as const;
