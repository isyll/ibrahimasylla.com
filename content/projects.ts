import type { Localized } from "@/i18n/localized";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  year: string;
  description: Localized;
  links: ProjectLink[];
  stack: string[];
}

export const projects: Project[] = [
  {
    name: "dart_modernize",
    year: "2026",
    description: {
      en: "Command-line tool that modernizes Dart and Flutter code without changing what it does. 28 passes built on the official Dart analyzer; any edit that introduces an error is rolled back.",
      fr: "Outil en ligne de commande qui modernise du code Dart et Flutter sans changer son comportement. 28 passes basées sur l’analyseur officiel de Dart ; toute modification qui introduit une erreur est annulée.",
    },
    links: [
      { label: "GitHub", href: "https://github.com/isyll/dart_modernize" },
      { label: "pub.dev", href: "https://pub.dev/packages/dart_modernize" },
    ],
    stack: ["Dart"],
  },
  {
    name: "VLSM Calculator",
    year: "2024",
    description: {
      en: "IPv4 subnet planning with variable-length subnet masks.",
      fr: "Plan d’adressage IPv4 par masques de sous-réseau de longueur variable.",
    },
    links: [
      { label: "Site", href: "https://isyll.github.io/vlsmcalculator/" },
      { label: "GitHub", href: "https://github.com/isyll/vlsmcalculator" },
    ],
    stack: ["React", "TypeScript"],
  },
  {
    name: "Wave",
    year: "2024",
    description: {
      en: "A rebuild of the Wave money-transfer app in Flutter.",
      fr: "Reconstruction de l’application de transfert d’argent Wave en Flutter.",
    },
    links: [{ label: "GitHub", href: "https://github.com/isyll/wave" }],
    stack: ["Flutter", "Dart"],
  },
  {
    name: "ibrahimasylla.com",
    year: "2026",
    description: {
      en: "This site. Static, bilingual, tested in CI.",
      fr: "Ce site. Statique, bilingue, testé en intégration continue.",
    },
    links: [
      { label: "GitHub", href: "https://github.com/isyll/ibrahimasylla.com" },
    ],
    stack: ["Next.js", "TypeScript"],
  },
];
