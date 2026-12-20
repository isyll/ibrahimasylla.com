import type { Localized } from "@/i18n/localized";

import type { TechKey } from "./tech";

export interface ExperienceProject {
  name: string;
  detail: Localized;
}

export interface Experience {
  company: string;
  url?: string;
  role: Localized;
  start: string;
  end: string;
  period: Localized<[string, string]>;
  place: Localized;
  arrangement: Localized;
  context?: Localized;
  projects: ExperienceProject[];
  highlights: Localized<string[]>;
  stack: TechKey[];
}

export const experiences: Experience[] = [
  {
    company: "Soft Valley Labs",
    url: "https://softvalleylabs.com",
    role: { en: "Application Developer", fr: "Développeur d’applications" },
    start: "2024-12",
    end: "2026-12",
    period: { en: ["Dec 2024", "Dec 2026"], fr: ["déc. 2024", "déc. 2026"] },
    place: { en: "Dakar, Senegal", fr: "Dakar, Sénégal" },
    arrangement: { en: "Full-time", fr: "Temps plein" },
    context: {
      en: "Business software vendor for West Africa: HR and payroll, healthcare, legally compliant digital archiving.",
      fr: "Éditeur de logiciels métier pour l’Afrique de l’Ouest : RH et paie, santé, archivage à valeur probante.",
    },
    projects: [
      {
        name: "Kayfay",
        detail: {
          en: "Multi-country HR and payroll platform. Built the Flutter mobile app (time tracking, payslips, leave, expense claims) and Next.js web modules.",
          fr: "SIRH et paie multi-pays. Application mobile Flutter (pointage, bulletins, congés, notes de frais) et modules web Next.js.",
        },
      },
      {
        name: "Lonase Médical",
        detail: {
          en: "Medical information system holding patient data, with role-based access control.",
          fr: "Système d’information médical (données de patients), contrôle d’accès par rôle.",
        },
      },
      {
        name: "SONAP Guinée",
        detail: {
          en: "Business applications for Guinea’s national oil company, built end to end.",
          fr: "Applications métier pour la Société nationale des pétroles de Guinée, de bout en bout.",
        },
      },
      {
        name: "1618 Connect",
        detail: {
          en: "All-in-one platform for entrepreneurs and small businesses: online sales, bookings, payments and customer relations.",
          fr: "Plateforme tout-en-un pour entrepreneurs et petites entreprises : vente en ligne, réservations, paiements et relation client.",
        },
      },
    ],
    highlights: {
      en: [
        "PostgreSQL query and index tuning, incident analysis and fixes, automated tests and continuous integration.",
        "Systematic code review, including AI-generated code, before anything reaches production.",
      ],
      fr: [
        "Optimisation des requêtes et des index PostgreSQL, analyse et correction d’incidents, tests automatisés et intégration continue.",
        "Revue de code systématique, y compris du code généré par IA, avant toute mise en production.",
      ],
    },
    stack: [
      "flutter",
      "nextjs",
      "typescript",
      "django",
      "postgresql",
      "docker",
      "githubactions",
    ],
  },
  {
    company: "DSCALE.IO",
    role: { en: "Web Developer", fr: "Développeur web" },
    start: "2024-05",
    end: "2024-12",
    period: { en: ["May 2024", "Dec 2024"], fr: ["mai 2024", "déc. 2024"] },
    place: { en: "Dubai, UAE", fr: "Dubaï, Émirats arabes unis" },
    arrangement: { en: "Freelance · Remote", fr: "Freelance · À distance" },
    projects: [
      {
        name: "Al Hail Holding",
        detail: {
          en: "Redesign of the corporate website of a UAE investment group.",
          fr: "Refonte du site institutionnel d’un groupe d’investissement émirati.",
        },
      },
      {
        name: "Ayshei",
        detail: {
          en: "Help center for a UAE online marketplace and auction platform.",
          fr: "Centre d’aide d’une place de marché et d’un site d’enchères émiratis.",
        },
      },
    ],
    highlights: {
      en: [
        "Transactional email templates with React Email; marketing sites with Next.js, Strapi and WordPress.",
      ],
      fr: [
        "Gabarits d’e-mails transactionnels avec React Email ; sites vitrines Next.js, Strapi et WordPress.",
      ],
    },
    stack: ["nextjs", "react", "strapi", "wordpress"],
  },
  {
    company: "KATI360",
    role: { en: "React Developer", fr: "Développeur React" },
    start: "2024-01",
    end: "2024-03",
    period: { en: ["Jan 2024", "Mar 2024"], fr: ["janv. 2024", "mars 2024"] },
    place: { en: "Dakar, Senegal", fr: "Dakar, Sénégal" },
    arrangement: { en: "Freelance · Remote", fr: "Freelance · À distance" },
    projects: [
      {
        name: "Digifoire",
        detail: {
          en: "Online platform of the Dakar International Fair, run by CICES.",
          fr: "Plateforme en ligne de la Foire internationale de Dakar, portée par le CICES.",
        },
      },
      {
        name: "Terragrisen",
        detail: {
          en: "Online store.",
          fr: "Boutique en ligne.",
        },
      },
      {
        name: "KATI360",
        detail: {
          en: "The company’s mobile app: audio training (AudioLabs) and online fundraising.",
          fr: "Application mobile de l’entreprise : formation audio (AudioLabs) et levée de fonds en ligne.",
        },
      },
    ],
    highlights: {
      en: ["React interfaces, back end with Node.js and Express."],
      fr: ["Interfaces React, back-end Node.js et Express."],
    },
    stack: ["react", "nodejs", "express", "laravel"],
  },
  {
    company: "Groupe Sonatel",
    url: "https://www.sonatel.sn",
    role: { en: "Full-Stack Developer", fr: "Développeur full-stack" },
    start: "2023-10",
    end: "2024-03",
    period: { en: ["Oct 2023", "Mar 2024"], fr: ["oct. 2023", "mars 2024"] },
    place: { en: "Dakar, Senegal", fr: "Dakar, Sénégal" },
    arrangement: { en: "Internship", fr: "Stage" },
    context: {
      en: "Senegal’s leading telecom operator (Orange group).",
      fr: "Premier opérateur de télécommunications du Sénégal (groupe Orange).",
    },
    projects: [],
    highlights: {
      en: [
        "Internal applications on a REST microservices architecture, with Angular front ends.",
      ],
      fr: [
        "Applications internes en architecture microservices REST, interfaces Angular.",
      ],
    },
    stack: ["laravel", "symfony", "angular"],
  },
];
