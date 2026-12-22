import { games, projects, prototypes } from "./portfolio";

const pair = (en, tr) => ({ en, tr });
const career = pair(
  "He builds chat and voice features for TOBi, Vodafone’s assistant serving over 25 million customers.",
  "25 milyondan fazla müşteriye hizmet veren TOBi’nin sohbet ve sesli yanıt sistemlerini geliştiriyor.",
);
const topics = [
  [
    "projects",
    "arıza kaydı|arıza kaydım|arıza kaydı demosu|ticket demo|fault ticket",
    pair(
      "Demo · Sample ticket 204 is marked resolved. Still offline? Try reopening it to see the next step.",
      "Demo · Örnek 204 numaralı arıza kaydı çözülmüş görünüyor. Bağlantı sorunun sürüyorsa kaydı yeniden açmayı dene.",
    ),
    projects[4],
    "lookup",
  ],
  [
    "projects",
    "kaydı yeniden aç|yeniden aç|reopen ticket",
    pair(
      "Demo · Ticket 204 is back in the queue. In TOBi, Burak developed the reopen flow and tracked customer interactions. No real ticket was changed.",
      "Demo · Örnek 204 numaralı kayıt tekrar incelemeye alındı. Burak, TOBi’de bu akışı ve etkileşim takibini geliştirdi. Gerçek bir kayıt değişmedi.",
    ),
    projects[4],
    "reopen",
  ],
  [
    "about",
    "who is burak|about yourself|introduce yourself|burak kimdir|kendini tanıt|merhaba|hello|hi|selam|hakkında|nerede yaşıyor|istanbul",
    pair(
      "Burak is a software engineer in Istanbul. He works on TOBi at Vodafone and co-founded the mobile game studio Bloom Games.",
      "Burak İstanbul’da yaşayan bir yazılım mühendisi. Vodafone’da TOBi üzerinde çalışıyor ve mobil oyun stüdyosu Bloom Games’in kurucu ortağı.",
    ),
  ],
  [
    "experience",
    "vodafone|experience|career|deneyim|kariyer|iş geçmişi|nerede çalışıyor|kaç yıl|ne iş yapıyor|work history|scrum master",
    pair(
      "Burak joined Vodafone in October 2019. " + career.en,
      "Burak, Ekim 2019’da Vodafone’a katıldı. " + career.tr,
    ),
  ],
  [
    "contact",
    "iletişim|ulaşmak|ulaşırım|ulaşabilirim|mail|email|contact|telefon|hire|reach|whatsapp|cv|resume|özgeçmiş|linkedin",
    pair(
      "Email Burak at burakfevzikar@hotmail.com. You can also download his CV or find his LinkedIn and WhatsApp in Contact.",
      "Burak’a burakfevzikar@hotmail.com adresinden ulaşabilirsin. İletişim bölümünde CV, LinkedIn ve WhatsApp bağlantıları da var.",
    ),
  ],
  [
    "games",
    "games|oyunları|hangi oyunları geliştirdi|oyunlar|mobile games|bloom games|unity|oyun geliştiriyor|prototip|prototype",
    pair(
      "At Bloom Games, Burak worked on Cloviz, a multiplayer card game, and Fusion Dungeon, a 3D roguelike. Prototypes include " +
        prototypes.map((p) => p.name).join(", ") +
        ".",
      "Burak, Bloom Games’te çok oyunculu kart oyunu Cloviz ve 3B roguelike Fusion Dungeon’ı geliştirdi. Prototipleri arasında " +
        prototypes.map((p) => p.name).join(", ") +
        " var.",
    ),
  ],
  [
    "games",
    "cloviz|kabo|kart oyunu|card game|app store|multiplayer|çok oyunculu|websocket",
    pair(
      games[0].tagline.en + " " + games[0].points[1].en + ". Find both store links under Games.",
      games[0].tagline.tr +
        " " +
        games[0].points[1].tr +
        ". İki mağazanın da bağlantısı Oyunlar bölümünde.",
    ),
  ],
  [
    "games",
    "fusion dungeon|roguelike|dungeon|boss|iki kahraman",
    pair(
      games[1].tagline.en + " Built with Unity and C#, it has 25 boss fights.",
      games[1].tagline.tr + " Unity ve C# ile geliştirilen oyunda 25 boss savaşı var.",
    ),
  ],
  [
    "skills",
    "skills|yetenekler|teknolojiler|teknoloji|tech stack|hangi diller|languages|programlama|java|backend|frontend|framework|kullanılan araçlar",
    pair(
      "Burak uses Java and Spring Boot for services, React and Next.js for web, React Native for mobile, and Unity with C# for games.",
      "Burak servislerde Java ve Spring Boot, web’de React ve Next.js, mobilde React Native, oyunlarda Unity ve C# kullanıyor.",
    ),
  ],
  [
    "achievements",
    "awards|ödülleri|başarıları|üniversite|education|eğitim|derece|university|okul",
    pair(
      "Burak graduated first in his faculty at Beykent University in 2019. In 2023 the TOBi team won awards from Martech and Contact Center World.",
      "Burak 2019’da Beykent Üniversitesi’nden fakülte birincisi olarak mezun oldu. TOBi ekibi 2023’te Martech ve Contact Center World ödüllerini aldı.",
    ),
  ],
  [
    "projects",
    "software projects|engineering|mühendislik|projeler|vodafone projeleri|hangi projeler|systems",
    pair(
      "At Vodafone, Burak works on TOBi, automated end-to-end tests, high availability across three sites and AI tools for developers.",
      "Burak Vodafone’da TOBi, uçtan uca test otomasyonu, üç lokasyonda yüksek erişilebilirlik ve geliştiriciler için yapay zekâ araçları üzerinde çalışıyor.",
    ),
  ],
  ...[
    "test|e2e|regression|otomasyon|test platformu",
    "ai|yapay zeka|ai agents|ai projects|yapay zeka projeleri|tars|ajanlar|llm|agent",
    "hazelcast|redis|cache|high availability",
    "next.js|migration|simulator|simülatör",
    "tobi|chatbot|voicebot|ivr",
    "security|güvenlik|java 21|jenkins",
  ].map((phrases, i) => [
    "projects",
    phrases,
    i === 1
      ? pair(
          "On the TARS pilot team at Vodafone, Burak built AI agents and skills for tasks such as code documentation, build analysis and test generation.",
          "Burak, Vodafone’un TARS pilot ekibinde kodu belgeleyen, derleme hatalarını inceleyen ve test senaryoları oluşturan ajanlar geliştirdi.",
        )
      : i === 4
        ? pair(
            "Burak builds TOBi’s chat and voice features. He developed the ticket reopening flow, led the React to Next.js migration and built a simulator for chat and voice scenarios.",
            "Burak, TOBi’nin sohbet ve sesli yanıt özelliklerini geliştiriyor. Arıza kayıtlarını yeniden açma akışını geliştirdi, React’ten Next.js’e geçişi yönetti ve sohbet ile sesli yanıt senaryoları için bir simülatör hazırladı.",
          )
        : projects[i].description,
    projects[i],
  ]),
];

// Nearest example by weighted character trigrams. Turkish suffixes retain the
// stem, while exact short terms (AI, CV) still need a whole-word match.
function normalize(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
function grams(word) {
  if (word.length < 4) return [word];
  return Array.from({ length: word.length - 2 }, (_, i) => word.slice(i, i + 3));
}
const examples = topics.flatMap(([id, samples, answer, item, action]) =>
  samples.split("|").map((sample) => ({
    id,
    answer,
    item,
    action,
    words: normalize(sample).split(" "),
  })),
);
function similarity(word, input) {
  if (word === input) return 1;
  if (word.length < 4 || input.length < 4) return 0;
  const a = grams(word),
    b = grams(input);
  return (2 * a.filter((t) => b.includes(t)).length) / (a.length + b.length);
}
export function matchTopic(question) {
  const words = normalize(question).split(" ").slice(0, 50);
  let best = 0.66,
    result = null;
  for (const example of examples) {
    const terms = example.words;
    const scores = terms.map((term) => Math.max(...words.map((w) => similarity(term, w))));
    if (scores.some((s) => s < 0.48)) continue;
    const score = scores.reduce((sum, s) => sum + s, 0) / terms.length;
    const weight = score * (1 + 0.16 * (terms.length - 1) + 0.006 * terms.join("").length);
    if (weight > best) {
      best = weight;
      result = example;
    }
  }
  return result;
}
