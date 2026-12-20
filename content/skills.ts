import type { Localized } from "@/i18n/localized";

import type { TechKey } from "./tech";

export interface SkillGroup {
  label: Localized;
  note?: Localized;
  items: TechKey[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: { en: "Mobile", fr: "Mobile" },
    note: {
      en: "Android and iOS apps, one codebase.",
      fr: "Applications Android et iOS, un seul code.",
    },
    items: ["flutter", "dart", "android", "ios"],
  },
  {
    label: { en: "Web", fr: "Web" },
    items: ["nextjs", "react", "typescript", "angular", "tailwind"],
  },
  {
    label: { en: "Back end", fr: "Back-end" },
    items: [
      "go",
      "gin",
      "springboot",
      "java",
      "nodejs",
      "express",
      "django",
      "laravel",
      "rest",
      "grpc",
    ],
  },
  {
    label: { en: "Data", fr: "Données" },
    note: {
      en: "Data modeling, indexing, query optimization.",
      fr: "Modélisation, indexation, optimisation de requêtes.",
    },
    items: ["postgresql", "mysql", "redis"],
  },
  {
    label: { en: "Delivery", fr: "Livraison" },
    note: {
      en: "Including the review of AI-generated code.",
      fr: "Y compris la revue du code généré par IA.",
    },
    items: ["tests", "review", "githubactions", "docker", "git"],
  },
  {
    label: { en: "Systems", fr: "Systèmes" },
    note: {
      en: "Active Directory, DNS, DHCP, GPO.",
      fr: "Active Directory, DNS, DHCP, GPO.",
    },
    items: ["linux", "nginx", "apache", "windowsServer", "tcpip"],
  },
];
