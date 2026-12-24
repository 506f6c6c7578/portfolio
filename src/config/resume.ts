import type { Locale } from "@/i18n/config";

export const resumeKinds = ["experience", "education"] as const;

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
