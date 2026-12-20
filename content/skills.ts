import type { Localized } from "@/i18n/localized";

export interface SkillGroup {
  label: Localized;
  items: Localized<string[]>;
  note?: Localized;
}

const same = (items: string[]): Localized<string[]> => ({
  en: items,
  fr: items,
});

export const skillGroups: SkillGroup[] = [
  {
    label: { en: "Mobile", fr: "Mobile" },
    items: same(["Flutter", "Dart", "Android", "iOS"]),
  },
  {
    label: { en: "Web", fr: "Web" },
    items: same(["Next.js", "React", "TypeScript", "Angular", "Tailwind CSS"]),
  },
  {
    label: { en: "Back end", fr: "Back-end" },
    items: same([
      "Go",
      "Gin",
      "Spring Boot",
      "Java",
      "Node.js",
      "Express",
      "Django",
      "Laravel",
      "REST",
      "gRPC",
    ]),
  },
  {
    label: { en: "Data", fr: "Données" },
    items: same(["PostgreSQL", "MySQL", "Redis"]),
    note: {
      en: "modeling, indexing, query tuning",
      fr: "modélisation, index, optimisation de requêtes",
    },
  },
  {
    label: { en: "Delivery", fr: "Livraison" },
    items: {
      en: ["Automated tests", "Code review", "GitHub Actions", "Docker", "Git"],
      fr: [
        "Tests automatisés",
        "Revue de code",
        "GitHub Actions",
        "Docker",
        "Git",
      ],
    },
  },
  {
    label: { en: "Systems", fr: "Systèmes" },
    items: same(["Linux", "Nginx", "Apache", "Windows Server", "TCP/IP"]),
    note: {
      en: "Active Directory, DNS, DHCP, GPO",
      fr: "Active Directory, DNS, DHCP, GPO",
    },
  },
];
