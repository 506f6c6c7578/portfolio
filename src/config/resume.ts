import type { Locale } from "@/i18n/config";

export const resumeKinds = ["education", "experience"] as const;

export type ApprenticeshipDetail =
  | "degree"
  | "duration"
  | "location"
  | "mobility"
  | "rhythm"
  | "startDate";

export const apprenticeshipDetails: Partial<
  Record<ApprenticeshipDetail, Record<Locale, string>>
> = {
  degree: {
    fr: "Technicien supérieur systèmes et réseaux (TSSR), titre RNCP de niveau 5 (bac+2)",
    en: "Systems and network technician (TSSR), French RNCP level 5 qualification (two-year degree level)",
  },
  location: {
    fr: "Gaillac, Albi, Toulouse et leurs environs",
    en: "Gaillac, Albi, Toulouse and surrounding areas (France)",
  },
  mobility: { fr: "Permis B et véhicule personnel", en: "Driving licence and own vehicle" },
};

export type SkillCategory = "systems" | "networks" | "support" | "tools";

export const skillGroups: Record<SkillCategory, Record<Locale, string[]>> = {
  systems: {
    fr: ["Windows 10 / 11", "Linux", "Windows Server (notions)", "Active Directory (notions)"],
    en: ["Windows 10 / 11", "Linux", "Windows Server (basics)", "Active Directory (basics)"],
  },
  networks: {
    fr: ["TCP/IP", "DNS", "DHCP", "Wi-Fi", "Reverse proxy", "HTTPS"],
    en: ["TCP/IP", "DNS", "DHCP", "Wi-Fi", "Reverse proxy", "HTTPS"],
  },
  support: {
    fr: ["Installation de postes", "Diagnostic d'incidents", "Assistance aux utilisateurs"],
    en: ["Workstation setup", "Incident diagnosis", "User support"],
  },
  tools: {
    fr: ["Docker", "Git", "Microsoft 365", "Google Workspace", "Machines virtuelles"],
    en: ["Docker", "Git", "Microsoft 365", "Google Workspace", "Virtual machines"],
  },
};
