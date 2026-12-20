import type { SimpleIcon } from "simple-icons";
import {
  siAndroid,
  siAngular,
  siApache,
  siApple,
  siDart,
  siDjango,
  siDocker,
  siExpress,
  siFigma,
  siFlutter,
  siGin,
  siGit,
  siGithubactions,
  siGo,
  siLaravel,
  siLinux,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siReact,
  siRedis,
  siSpringboot,
  siStrapi,
  siSymfony,
  siTailwindcss,
  siTypescript,
  siWordpress,
} from "simple-icons";

import type { Localized } from "@/i18n/localized";

export type TechGlyph =
  | "api"
  | "rpc"
  | "tests"
  | "review"
  | "network"
  | "windows"
  | "design"
  | "pipeline";

export interface Tech {
  label: Localized | string;
  icon?: SimpleIcon;
  glyph?: TechGlyph;
}

export const tech = {
  flutter: { label: "Flutter", icon: siFlutter },
  dart: { label: "Dart", icon: siDart },
  android: { label: "Android", icon: siAndroid },
  ios: { label: "iOS", icon: siApple },
  nextjs: { label: "Next.js", icon: siNextdotjs },
  react: { label: "React", icon: siReact },
  typescript: { label: "TypeScript", icon: siTypescript },
  angular: { label: "Angular", icon: siAngular },
  tailwind: { label: "Tailwind CSS", icon: siTailwindcss },
  go: { label: "Go", icon: siGo },
  gin: { label: "Gin", icon: siGin },
  springboot: { label: "Spring Boot", icon: siSpringboot },
  java: { label: "Java", icon: siOpenjdk },
  nodejs: { label: "Node.js", icon: siNodedotjs },
  express: { label: "Express", icon: siExpress },
  django: { label: "Django", icon: siDjango },
  laravel: { label: "Laravel", icon: siLaravel },
  symfony: { label: "Symfony", icon: siSymfony },
  strapi: { label: "Strapi", icon: siStrapi },
  wordpress: { label: "WordPress", icon: siWordpress },
  rest: { label: { en: "REST APIs", fr: "API REST" }, glyph: "api" },
  grpc: { label: "gRPC", glyph: "rpc" },
  postgresql: { label: "PostgreSQL", icon: siPostgresql },
  mysql: { label: "MySQL", icon: siMysql },
  redis: { label: "Redis", icon: siRedis },
  githubactions: { label: "GitHub Actions", icon: siGithubactions },
  docker: { label: "Docker", icon: siDocker },
  git: { label: "Git", icon: siGit },
  cicd: { label: "CI/CD", glyph: "pipeline" },
  figma: { label: "Figma", icon: siFigma },
  uxui: { label: { en: "UI/UX design", fr: "Design UI/UX" }, glyph: "design" },
  tests: {
    label: { en: "Automated tests", fr: "Tests automatisés" },
    glyph: "tests",
  },
  review: {
    label: { en: "Code review", fr: "Revue de code" },
    glyph: "review",
  },
  linux: { label: "Linux", icon: siLinux },
  nginx: { label: "Nginx", icon: siNginx },
  apache: { label: "Apache", icon: siApache },
  windowsServer: { label: "Windows Server", glyph: "windows" },
  tcpip: { label: "TCP/IP", glyph: "network" },
} satisfies Record<string, Tech>;

export type TechKey = keyof typeof tech;
