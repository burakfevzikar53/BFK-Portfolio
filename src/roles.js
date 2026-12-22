import { projects, games } from "./portfolio";

const t = (tr, en) => ({ tr, en });
export const roles = {
  general: {
    label: t("Genel görünüm", "General view"),
    skills: ["Java", "Spring Boot", "React", "Kafka", "Unity", "C#"],
    order: [4, 0, 1, 2, 3, 5],
  },
  backend: {
    label: t("Backend Developer", "Backend Developer"),
    headline: t("Backend", "Backend"),
    summary: t(
      "TOBi’de Java ve Spring Boot ile servisler geliştiriyorum. Önbelleği Redis’ten Hazelcast’e taşıdık.",
      "I build Java and Spring Boot services for TOBi and helped migrate the cache from Redis to Hazelcast.",
    ),
    mobileHero: t(
      "TOBi için Java ve Spring Boot ile servisler geliştiriyorum.",
      "I build TOBi services with Java and Spring Boot.",
    ),
    hero: t(
      "TOBi’nin sohbet ve sesli yanıt servislerini Java ve Spring Boot ile geliştiriyorum.",
      "I build Java and Spring Boot services for TOBi’s chat and voice channels.",
    ),
    skills: ["Java", "Spring Boot", "Kafka", "Hazelcast", "Redis", "SQL"],
    category: 2,
    order: [4, 2, 5, 0, 1, 3],
  },
  fullstack: {
    label: t("Full Stack Developer", "Full Stack Developer"),
    headline: t("Full Stack", "Full Stack"),
    summary: t(
      "TOBi’nin React’ten Next.js’e geçişini yönettim. WebSocket üzerinden çalışan sohbet ve sesli yanıt simülatörü geliştirdim.",
      "I led TOBi’s move from React to Next.js and built a WebSocket simulator for chat and voice flows.",
    ),
    mobileHero: t(
      "TOBi’de Java servisleri ve React arayüzleri geliştiriyorum.",
      "I build Java services and React interfaces for TOBi.",
    ),
    hero: t(
      "TOBi’de servislerden React ve Next.js arayüzlerine kadar ürünün iki tarafında da çalışıyorum.",
      "I work across TOBi’s services and its React and Next.js interfaces.",
    ),
    skills: ["Java", "Spring Boot", "React", "Next.js", "WebSocket", "SQL"],
    category: 2,
    order: [3, 4, 2, 0, 5, 1],
  },
  frontend: {
    label: t("Frontend Developer", "Frontend Developer"),
    headline: t("Frontend", "Frontend"),
    summary: t(
      "TOBi’nin web arayüzünü Next.js’e taşıyan çalışmayı yönettim. Cloviz’de React Native ile mobil oyun deneyimi geliştirdim.",
      "I led TOBi’s frontend migration to Next.js and worked on the React Native experience for Cloviz.",
    ),
    mobileHero: t(
      "TOBi’nin React’ten Next.js’e geçişini yönettim.",
      "I led TOBi’s migration from React to Next.js.",
    ),
    hero: t(
      "TOBi’nin React’ten Next.js’e geçişini yönettim ve bir WebSocket simülatörü geliştirdim.",
      "I led TOBi’s React to Next.js migration and built a WebSocket simulator.",
    ),
    skills: ["React", "Next.js", "React Native", "TypeScript", "WebSocket"],
    category: 3,
    order: [3, 0, 4, 1, 2, 5],
  },
  ai: {
    label: t("AI Engineer", "AI Engineer"),
    headline: t("Yapay Zekâ", "AI"),
    summary: t(
      "TARS pilot ekibinde kod analizi, dokümantasyon ve test senaryoları için ajanlar geliştirdim.",
      "I built agents for code analysis, documentation and test scenarios on the TARS pilot team.",
    ),
    mobileHero: t(
      "TARS için kodu inceleyen ve test yazan ajanlar geliştirdim.",
      "I built TARS agents to review code and write tests.",
    ),
    hero: t(
      "TARS için kodu inceleyen, derleme hatalarını analiz eden ve testler hazırlayan ajanlar geliştirdim.",
      "I built TARS agents for code analysis, build diagnostics and test generation.",
    ),
    skills: ["AI Agents", "LLM", "MCP", "Prompt Engineering", "Chatbot"],
    category: 4,
    order: [1, 4, 0, 3, 2, 5],
  },
  game: {
    label: t("Game Developer", "Game Developer"),
    summary: t(
      "Bloom Games’in kurucu ortağıyım. Cloviz’de çok oyunculu sistemler ve botlar, Fusion Dungeon’da Unity ile oyun mekanikleri geliştirdim.",
      "I co-founded Bloom Games, built multiplayer features and bots for Cloviz and worked on Unity mechanics for Fusion Dungeon.",
    ),
    mobileHero: t(
      "Cloviz ve Fusion Dungeon için oyun mekanikleri tasarlıyorum.",
      "I build game mechanics for Cloviz and Fusion Dungeon.",
    ),
    hero: t(
      "Bloom Games’te Cloviz’in çok oyunculu sistemlerini ve Fusion Dungeon’ın mekaniklerini geliştirdim.",
      "I built multiplayer systems for Cloviz and worked on Fusion Dungeon’s mechanics at Bloom Games.",
    ),
    skills: ["Unity", "C#", "React Native", "WebSocket", "Game AI"],
    category: 0,
    order: [4, 3, 2, 0, 1, 5],
  },
};
export function readRole(url) {
  const key = new URL(url).searchParams.get("role");
  return Object.hasOwn(roles, key) ? key : "general";
}
export function roleLink(href, key) {
  const url = new URL(href);
  url.hash = "";
  if (key === "general") url.searchParams.delete("role");
  else url.searchParams.set("role", key);
  return url.href;
}
export function roleJobs(items, key) {
  const jobs = [...items];
  if (key === "game") jobs.unshift(...jobs.splice(1, 1));
  return jobs;
}
export function roleSkills(items, key) {
  const list = [...items],
    index = roles[key].category;
  if (index !== undefined) list.unshift(...list.splice(index, 1));
  return list;
}
export function featured(key) {
  return key === "game" ? games[0] : projects[roles[key].order[0]];
}
