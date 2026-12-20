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
      en: "Automated tests, continuous integration, incident analysis and fixes.",
      fr: "Tests automatisés, intégration continue, analyse et correction d’incidents.",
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
      en: "PostgreSQL data models, queries and indexes, tuned from measurements.",
      fr: "Modèles de données, requêtes et index PostgreSQL, optimisés à partir de mesures.",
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
      en: "Payroll and patient records: role-based access and least privilege.",
      fr: "Paie et dossiers de patients : accès par rôle et moindre privilège.",
    },
    evidence: {
      en: "Kayfay · Lonase Médical",
      fr: "Kayfay · Lonase Médical",
    },
  },
  {
    icon: "review",
    title: { en: "Code review", fr: "Revue de code" },
    body: {
      en: "Every change, including AI-generated code, is reviewed and tested before release.",
      fr: "Chaque changement, y compris le code généré par IA, est relu et testé avant livraison.",
    },
    evidence: {
      en: "Reviews · CI · dart_modernize",
      fr: "Revues · CI · dart_modernize",
    },
  },
];
