import type { Localized } from "@/i18n/localized";

import type { TechKey } from "./tech";

export interface Project {
  name: string;
  url: string;
  year: string;
  category: Localized;
  description: Localized;
  stack: TechKey[];
}

export interface FeaturedProject extends Project {
  packageUrl: string;
  install: string;
  facts: Localized<string[]>;
}

export const featuredProject: FeaturedProject = {
  name: "dart_modernize",
  url: "https://github.com/isyll/dart_modernize",
  packageUrl: "https://pub.dev/packages/dart_modernize",
  year: "2026",
  category: { en: "Open source · CLI", fr: "Open source · CLI" },
  description: {
    en: "A command-line tool, published on pub.dev, that modernizes Dart and Flutter code without changing what it does.",
    fr: "Un outil en ligne de commande, publié sur pub.dev, qui modernise du code Dart et Flutter sans changer son comportement.",
  },
  facts: {
    en: [
      "28 passes built on the official Dart analyzer",
      "Any edit that introduces an error is rolled back",
      "Project-wide check, backups and a --dry-run mode",
    ],
    fr: [
      "28 passes fondées sur l’analyseur officiel de Dart",
      "Toute modification qui introduit une erreur est annulée",
      "Vérification du projet, sauvegardes et mode --dry-run",
    ],
  },
  install: "dart pub global activate dart_modernize",
  stack: ["dart", "flutter"],
};

export const projects: Project[] = [
  {
    name: "ibrahimasylla.com",
    url: "https://github.com/isyll/ibrahimasylla.com",
    year: "2026",
    category: { en: "Website", fr: "Site web" },
    description: {
      en: "This site: static, bilingual, accessible, tested in CI.",
      fr: "Ce site : statique, bilingue, accessible, testé en intégration continue.",
    },
    stack: ["nextjs", "typescript", "tailwind"],
  },
  {
    name: "Wave",
    url: "https://github.com/isyll/wave",
    year: "2024",
    category: { en: "Mobile app", fr: "Application mobile" },
    description: {
      en: "A rebuild of the Wave money-transfer app in Flutter.",
      fr: "Reconstruction de l’application de transfert d’argent Wave en Flutter.",
    },
    stack: ["flutter", "dart"],
  },
  {
    name: "VLSM Calculator",
    url: "https://github.com/isyll/vlsmcalculator",
    year: "2024",
    category: { en: "Network tool", fr: "Outil réseau" },
    description: {
      en: "IP address planning with variable-length subnet masks.",
      fr: "Plan d’adressage IP par masques de sous-réseau de longueur variable.",
    },
    stack: ["react", "typescript"],
  },
];
