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
  sample: {
    file: string;
    before: string;
    after: string;
  };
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
  sample: {
    file: "lib/shapes.dart",
    before: `enum Shape { circle, square, triangle }

String describe(Shape s) {
  String label;
  switch (s) {
    case Shape.circle:
      label = 'round';
      break;
    case Shape.square:
    case Shape.triangle:
      label = 'angular';
      break;
  }
  return label;
}

String greet(String who) {
  final msg = 'Hello, ' + who + '!';
  return msg;
}`,
    after: `enum Shape { circle, square, triangle }

String describe(Shape s) => switch (s) {
  .circle => 'round',
  .square || .triangle => 'angular',
};

String greet(String who) => 'Hello, $who!';`,
  },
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
