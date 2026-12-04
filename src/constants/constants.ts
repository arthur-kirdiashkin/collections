import figma from "../assets/figma.png";
import gitHub from "../assets/github.png";
import telegram from "../assets/telegram.png";
import tic from "../assets/tic.png";
import youtube from "../assets/youtube.png";

interface Access {
  id: number;
  title: string;
  isFree: boolean;
}

export const ACCESS_OPTIONS: Access[] = [
  { id: 0, title: "Для участников", isFree: false },
  { id: 1, title: "Для всех", isFree: true },
];

export const LIMIT = 10;

export interface PreparationLink {
  label: string;
  href: string;
}

export const PREPARATION_LINKS: PreparationLink[] = [
  { label: "База вопросов", href: "#!" },
  { label: "Тренажер", href: "/quiz" },
  { label: "Материалы", href: "#!" },
  { label: "Навыки (hh)", href: "#!" },
];

export interface Social {
  id: string;
  icon: string;
  alt: string;
}

export const SOCIALS: Social[] = [
  { id: "figma", icon: figma, alt: "Figma" },
  { id: "github", icon: gitHub, alt: "GitHub" },
  { id: "telegram", icon: telegram, alt: "Telegram" },
  { id: "tiktok", icon: tic, alt: "TikTok" },
  { id: "youtube", icon: youtube, alt: "YouTube" },
];

export interface Complexity {
  id: string;
  title: string;
  value: number[];
}

export const COMPLEXITY_OPTIONS: Complexity[] = [
  { id: "1-3", title: "1-3", value: [1, 2, 3] },
  { id: "4-6", title: "4-6", value: [4, 5, 6] },
  { id: "7-8", title: "7-8", value: [7, 8] },
  { id: "9-10", title: "9-10", value: [9, 10] },
];

export interface Mode {
  id: number;
  title: string;
}

export const MODE_OPTIONS: Mode[] = [
  { id: 1, title: "Повторение" },
  { id: 2, title: "Только новые" },
  { id: 3, title: "Случайные" },
];

export const BENEFITS = [
  "Полный доступ к тренажёру",
  "Умный режим повторения вопросов",
  "Детальная статистика прогресса",
  "Закрытые собесы топовых компаний",
];

export const PREVIEW_SKILLS = [
  { title: "HTML", percent: 80 },
  { title: "CSS", percent: 40 },
  { title: "JavaScript", percent: 90 },
  { title: "React", percent: 100 },
  { title: "Git", percent: 100 },
];
