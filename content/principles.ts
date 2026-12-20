import type { Localized } from "@/i18n/localized";

export type PrincipleIcon = "reliability" | "data" | "security" | "review";

export interface Principle {
  icon: PrincipleIcon;
  title: Localized;
  body: Localized;
  evidence: Localized;
}

export const principles: Principle[] = [
  {
    icon: "reliability",
    title: { en: "Reliable in production", fr: "Fiable en production" },
    body: {
      en: "Automated tests, continuous integration, incident analysis. A feature is done when it holds up in production, not when the demo works.",
      fr: "Tests automatisés, intégration continue, analyse d’incidents. Une fonctionnalité est terminée quand elle tient en production, pas quand la démo fonctionne.",
    },
    evidence: {
      en: "GitHub Actions · Docker",
      fr: "GitHub Actions · Docker",
    },
  },
  {
    icon: "data",
    title: { en: "Data and performance", fr: "Données et performance" },
    body: {
      en: "PostgreSQL models, queries and indexes measured before they are tuned, so screens stay fast as the data grows.",
      fr: "Modèles, requêtes et index PostgreSQL mesurés avant d’être optimisés, pour que les écrans restent rapides quand les données grossissent.",
    },
    evidence: {
      en: "PostgreSQL · payroll at Kayfay",
      fr: "PostgreSQL · paie chez Kayfay",
    },
  },
  {
    icon: "security",
    title: { en: "Sensitive data", fr: "Données sensibles" },
    body: {
      en: "Salaries, patient records: role-based access, least privilege, and care about what leaves the application.",
      fr: "Salaires, dossiers de patients : accès par rôle, moindre privilège, et attention à ce qui sort de l’application.",
    },
    evidence: {
      en: "Kayfay · Lonase Médical",
      fr: "Kayfay · Lonase Médical",
    },
  },
  {
    icon: "review",
    title: { en: "Code review, AI included", fr: "Revue de code, IA comprise" },
    body: {
      en: "AI speeds up the writing. Every change, generated or not, is read, tested and understood before it ships.",
      fr: "L’IA accélère l’écriture. Chaque changement, généré ou non, est relu, testé et compris avant d’être livré.",
    },
    evidence: {
      en: "Reviews · CI · dart_modernize",
      fr: "Revues · CI · dart_modernize",
    },
  },
];
