import type { Localized } from "@/i18n/localized";

export interface Education {
  degree: Localized;
  school: Localized;
  period: string;
}

export const education: Education[] = [
  {
    degree: {
      en: "Master’s in Software Engineering",
      fr: "Master en génie logiciel",
    },
    school: {
      en: "Institut Supérieur d’Informatique (ISI), Dakar",
      fr: "Institut Supérieur d’Informatique (ISI), Dakar",
    },
    period: "2024 – 2026",
  },
  {
    degree: {
      en: "Bachelor’s in Network Administration and Management",
      fr: "Licence en administration et gestion des réseaux",
    },
    school: {
      en: "Dakar Polytechnic Institute Thomas Sankara",
      fr: "Institut Polytechnique de Dakar Thomas Sankara",
    },
    period: "2023 – 2024",
  },
  {
    degree: {
      en: "Certificate in Web and Mobile Development",
      fr: "Certificat en développement web et mobile",
    },
    school: { en: "Sonatel Academy", fr: "Sonatel Academy" },
    period: "2023",
  },
  {
    degree: {
      en: "Higher Technician Diploma in Network Administration",
      fr: "DTS en administration et gestion des réseaux",
    },
    school: {
      en: "Dakar Polytechnic Institute Thomas Sankara",
      fr: "Institut Polytechnique de Dakar Thomas Sankara",
    },
    period: "2020 – 2022",
  },
];
