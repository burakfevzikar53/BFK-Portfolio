import { projects, games, prototypes, categories, getExperience, achievements } from "./portfolio";

export function directory(lang) {
  const tr = lang === "tr";
  const entries = [
    ["experience", "Deneyim", "Experience", "Vodafone · Bloom Games"],
    ["skills", "Yetenekler", "Skills", "Backend · Frontend · AI · Unity"],
    ["projects", "Mühendislik", "Engineering", "Vodafone · TOBi"],
    ["games", "Oyunlar", "Games", "Bloom Games"],
    ["achievements", "Ödüller", "Awards", "Martech · Contact Center World"],
    ["contact", "İletişim", "Contact", "Email · WhatsApp · LinkedIn"],
    ["guide", "Asistan demosu", "Assistant demo", "TOBi · Chatbot · Voicebot"],
    ["arcade", "Core Defender", "Core Defender", tr ? "30 saniyelik oyun" : "30-second game"],
    ["cv", "CV indir", "Download CV", "PDF · Résumé · Özgeçmiş"],
  ].map(([id, t, e, detail]) => ({ id, title: tr ? t : e, detail, keywords: t + " " + e }));
  const add = (id, title, detail, keywords, item) =>
    entries.push({ id, title, detail, keywords, item });
  for (const p of [...projects, ...games, ...prototypes]) {
    const software = projects.includes(p);
    const tech = [p.technologies || p.tech].flat().join(" · ");
    add(
      software ? "projects" : "games",
      p.name[lang] || p.name,
      tech,
      [
        software ? "Vodafone" : "Bloom Games",
        p.name.tr,
        p.name.en,
        (p.description || p.tagline || p.desc)[lang],
      ].join(" "),
      p,
    );
  }
  categories.forEach((c) =>
    add("skills", c.title[lang], c.skills.join(" · "), c.title.tr + " " + c.title.en, c),
  );
  getExperience(!tr).forEach((e) =>
    add(
      "experience",
      e.title,
      e.role + " · " + e.date,
      [e.description, ...(e.bullets || [])].join(" "),
      e.title,
    ),
  );
  achievements.forEach((a) =>
    add(
      "achievements",
      a.title[lang],
      (a.org[lang] || a.org) + " · " + a.date,
      a.title.en + " " + a.title.tr,
    ),
  );
  return entries;
}
function clean(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9#+]+/g, " ")
    .trim();
}
export function findEntries(entries, query) {
  const terms = clean(query).split(" ").filter(Boolean);
  if (!terms.length) return [];
  return entries
    .map((row) => {
      const fields = [row.title, row.detail, row.keywords].map(clean);
      let score = 0;
      for (const term of terms) {
        const index = fields.findIndex((field) =>
          field.split(" ").some((word) => word.startsWith(term)),
        );
        if (index < 0) return null;
        score += [8, 4, 1][index];
      }
      return { row, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.row);
}
