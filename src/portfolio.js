const t = (en, tr) => ({ en, tr });

export const games = [
  {
    id: "cloviz",
    name: "Cloviz: Kabo Card Game",
    status: { kind: "live", label: t("Live · 5.0★ on the App Store", "Yayında · App Store'da 5.0★") },
    tagline: t(
      "A memory & strategy card game — remember your cards, bluff, and call KABO at the right moment.",
      "Hafıza ve strateji kart oyunu — kartlarını hatırla, blöf yap ve doğru anda KABO de.",
    ),
    stats: [
      { value: "5.0★", label: t("App Store rating", "App Store puanı") },
      { value: "4", label: t("AI levels", "bot seviyesi") },
      { value: "2v2", label: t("team play", "takım oyunu") },
      { value: "7", label: t("languages", "dil") },
    ],
    points: [
      t(
        "Rule engine & turn/state logic, AI opponents from Easy to Expert",
        "Kural motoru ve tur/durum mantığı, Kolay'dan Uzman'a AI rakipler",
      ),
      t(
        "Real-time multiplayer on Spring Boot + WebSocket: private rooms, Quick Play, rematch, reconnect",
        "Spring Boot + WebSocket ile gerçek zamanlı çok oyunculu: özel odalar, Hızlı Oyun, rövanş, yeniden bağlanma",
      ),
      t(
        "Retention loop: 25 ranks, daily quests, 26 achievement chains, leaderboard, cosmetics",
        "Oyuncu tutma döngüsü: 25 rütbe, günlük görevler, 26 başarım zinciri, liderlik tablosu, kozmetikler",
      ),
    ],
    tech: ["React Native", "TypeScript", "Java", "Spring Boot", "WebSocket", "JUnit"],
    links: [
      { href: "https://apps.apple.com/app/cloviz/id6789584692", label: "App Store" },
      {
        href: "https://play.google.com/store/apps/details?id=com.bloomgamesofficial.cloviz",
        label: "Google Play",
      },
    ],
  },
  {
    id: "fusion",
    name: "Fusion Dungeon",
    status: { kind: "done", label: t("Completed · final polish", "Tamamlandı · son cilalama") },
    tagline: t(
      "A two-handed 3D roguelike — each thumb drives a hero, and heroes fuse into stronger forms or split apart mid-run.",
      "İki elle oynanan 3D roguelike — her başparmak bir kahramanı yönetir; kahramanlar birleşip güçlenir ya da ayrılır.",
    ),
    stats: [
      { value: "25", label: t("boss fights", "boss savaşı") },
      { value: "2", label: t("heroes", "kahraman") },
      { value: "3D", label: t("Meshy AI models", "Meshy AI modelleri") },
      { value: "100%", label: t("Unity & C#", "Unity & C#") },
    ],
    points: [
      t(
        "Fuse / split hero mechanic that reshapes every run",
        "Her koşuyu değiştiren birleş / ayrıl kahraman mekaniği",
      ),
      t(
        "Built entirely in Unity & C#; 3D characters generated with Meshy AI",
        "Tamamen Unity & C# ile yazıldı; 3D karakterler Meshy AI ile üretildi",
      ),
      t(
        "Now tuning game feel from playtests before launch",
        "Lansman öncesi oyun testleriyle oynanış hissi iyileştiriliyor",
      ),
    ],
    tech: ["Unity", "C#", "3D", "Meshy AI", "iOS", "Android"],
    links: [],
  },
];

export const prototypes = [
  {
    name: "Zaman Çantası",
    desc: t(
      "3D tower-defense roguelite across historical eras — bosses, abilities, card-based upgrades.",
      "Tarihi dönemler arasında geçen 3D kule savunma roguelite — boss'lar, yetenekler, kart tabanlı gelişim.",
    ),
    tech: "Unity 6 · URP · C#",
  },
  {
    name: "Tiny Factory: Color Flow",
    desc: t(
      "Color-based production & resource-management loop designed for retention.",
      "Oyuncu tutmaya odaklı, renk tabanlı üretim ve kaynak yönetimi döngüsü.",
    ),
    tech: "Unity · C#",
  },
  {
    name: "Football Trivia",
    desc: t(
      "Data-driven player-matching game with a caching layer to cut API costs.",
      "API maliyetini düşüren cache katmanına sahip, veriye dayalı futbolcu eşleştirme oyunu.",
    ),
    tech: "Supabase · API-Football",
  },
];

export const projects = [
  {
    name: { en: "TOBi E2E Test Platform", tr: "TOBi E2E Test Platformu" },
    metric: { en: "~4× faster regression runs", tr: "~4× daha hızlı regresyon" },
    description: {
      en: "An in-house tool the team uses to run TOBi chatbot regression tests automatically — Excel-driven scenarios executed in parallel with automatic result checks.",
      tr: "Ekibin TOBi chatbot regresyon testlerini otomatik koşturduğu kurum içi araç — Excel'den gelen senaryolar paralel çalışır, sonuçlar otomatik doğrulanır.",
    },
    highlights: [
      { en: "Bulk scenario import from Excel", tr: "Excel'den toplu senaryo aktarımı" },
      {
        en: "Parallel execution: 2 scenarios in ~40 s vs. ~78 s each",
        tr: "Paralel çalışma: tek senaryo ~78 sn iken 2 senaryo ~40 sn",
      },
      {
        en: "Verifies bot messages, cards and user interactions",
        tr: "Bot mesajlarını, kartları ve etkileşimleri doğrular",
      },
      {
        en: "Automatic failure detection & reporting",
        tr: "Hatalı senaryoların otomatik tespiti ve raporlanması",
      },
    ],
    technologies: ["E2E Testing", "Parallel Processing", "Regression", "Reporting"],
  },
  {
    name: { en: "TARS — AI Agents for the SDLC", tr: "TARS — SDLC için AI Ajanları" },
    metric: { en: "20+ agents & skills", tr: "20+ ajan & skill" },
    description: {
      en: "Pilot-team member of Vodafone's internal AI platform TARS, building agents and skills that speed up everyday developer work.",
      tr: "Vodafone'un kurum içi AI platformu TARS'ın pilot ekibinde, geliştiricilerin günlük işini hızlandıran ajan ve skill'ler geliştirdim.",
    },
    highlights: [
      {
        en: "Repository Analyzer — codebase & architecture analysis",
        tr: "Repository Analyzer — kod deposu ve mimari analizi",
      },
      {
        en: "Code to Documentation — docs generated from source",
        tr: "Code to Documentation — kaynak koddan dokümantasyon",
      },
      {
        en: "Build Analyzer — diagnoses build failures, suggests fixes",
        tr: "Build Analyzer — build hatalarını analiz edip çözüm önerir",
      },
      {
        en: "Test Scenario Generator — tests from requirements",
        tr: "Test Scenario Generator — gereksinimden test senaryosu",
      },
    ],
    technologies: ["LLM", "AI Agents", "Prompt Engineering", "Automation"],
  },
  {
    name: { en: "Redis → Hazelcast & Multi-Site HA", tr: "Redis → Hazelcast & Çoklu Site HA" },
    metric: { en: "3-site architecture", tr: "3 siteli mimari" },
    description: {
      en: "Moved the chatbot & Voice IVR cache layer from Redis to Hazelcast and helped take both systems to a multi-site, failover-ready architecture.",
      tr: "Chatbot ve Voice IVR cache katmanını Redis'ten Hazelcast'e taşıdık; iki sistemi de çoklu site ve failover'a hazır mimariye geçirdik.",
    },
    highlights: [
      {
        en: "Distributed cache migration with no service loss",
        tr: "Servis kaybı olmadan dağıtık cache geçişi",
      },
      { en: "Voice IVR running across three sites", tr: "Voice IVR'ın üç site üzerinden çalışması" },
      {
        en: "Failover scenarios designed and tested",
        tr: "Failover senaryolarının tasarlanıp test edilmesi",
      },
    ],
    technologies: ["Java", "Hazelcast", "Redis", "High Availability"],
  },
  {
    name: { en: "React → Next.js Migration & Simulator", tr: "React → Next.js Geçişi & Simülatör" },
    metric: { en: "Led end to end", tr: "Uçtan uca liderlik" },
    description: {
      en: "Led the migration of the TOBi chatbot frontend from React to Next.js, and built a chatbot & voice IVR simulator that supports both stacks.",
      tr: "TOBi chatbot ön yüzünün React'ten Next.js'e geçişini yönettim; iki yapıyı da destekleyen chatbot & voice IVR simülatörü geliştirdim.",
    },
    highlights: [
      { en: "Modern, maintainable architecture", tr: "Modern ve sürdürülebilir mimari" },
      {
        en: "WebSocket-based simulator for dev & debugging",
        tr: "Geliştirme ve hata analizi için WebSocket tabanlı simülatör",
      },
      {
        en: "Production cut-over and post-release checks",
        tr: "Production geçişi ve sonrası teknik kontroller",
      },
    ],
    technologies: ["Next.js", "React", "Node.js", "WebSocket"],
  },
  {
    name: { en: "TOBi Chatbot & Voicebot", tr: "TOBi Chatbot & Voicebot" },
    metric: { en: "25M+ customers", tr: "25M+ müşteri" },
    description: {
      en: "Frontend & backend of Vodafone's award-winning digital assistant: customer-service journeys, fault-ticket query & reopen, gamification and a voice channel with STT/TTS.",
      tr: "Vodafone'un ödüllü dijital asistanının ön ve arka yüzü: müşteri hizmetleri akışları, arıza kaydı sorgulama ve yeniden açma, oyunlaştırma ve STT/TTS ile ses kanalı.",
    },
    highlights: [
      {
        en: "Fault-ticket reopen flow with interaction tracking",
        tr: "Etkileşim takibiyle arıza kaydı yeniden açma akışı",
      },
      {
        en: "Voice assistant channel: STT, TTS, speech recognition",
        tr: "Sesli asistan kanalı: STT, TTS, konuşma tanıma",
      },
      {
        en: "Proactive & predictive customer journeys",
        tr: "Proaktif ve tahmine dayalı müşteri akışları",
      },
    ],
    technologies: ["Java", "Spring Boot", "Kafka", "React", "SQL"],
  },
  {
    name: { en: "Security & Modernization", tr: "Güvenlik & Modernizasyon" },
    metric: { en: "Java 21 · Node.js", tr: "Java 21 · Node.js" },
    description: {
      en: "Keeping production systems secure and current: Node.js upgrades, dependency audits, Java 21 migration analysis and CI/CD improvements.",
      tr: "Production sistemlerini güvenli ve güncel tutmak: Node.js güncellemeleri, bağımlılık analizi, Java 21 geçiş hazırlığı ve CI/CD iyileştirmeleri.",
    },
    highlights: [
      {
        en: "Node.js upgrades for security requirements",
        tr: "Güvenlik gereksinimleri için Node.js güncellemeleri",
      },
      { en: "Java 21 migration analysis & preparation", tr: "Java 21 geçişi için analiz ve hazırlık" },
      { en: "Jenkins CI/CD and code-review culture", tr: "Jenkins CI/CD ve code review kültürü" },
    ],
    technologies: ["Java", "Node.js", "Jenkins", "CI/CD"],
  },
];

export const achievements = [
  {
    title: { en: "Best Chatbot Technology Award", tr: "En İyi Chatbot Teknolojisi Ödülü" },
    org: "Martech · TOBi team",
    date: "02/2023",
  },
  {
    title: { en: "Best Self-Service Technology Award", tr: "En İyi Self-Servis Teknolojisi Ödülü" },
    org: "Contact Center World · TOBi team",
    date: "06/2023",
  },
  {
    title: { en: "9.8 / 10 Scrum Master Rating", tr: "9.8 / 10 Scrum Master Puanı" },
    org: { en: "Team evaluation", tr: "Ekip değerlendirmesi" },
    date: "09/2023",
  },
  {
    title: { en: "Ranked 1st in Faculty", tr: "Fakülte Birinciliği" },
    org: { en: "Computer Engineering · Beykent Univ.", tr: "Bilgisayar Mühendisliği · Beykent Üni." },
    date: "2019",
  },
];

export const categories = [
  {
    title: { en: "Game Development", tr: "Oyun Geliştirme" },
    description: {
      en: "Mobile games built end to end — from core loop to store release.",
      tr: "Ana döngüden mağaza yayınına, uçtan uca mobil oyunlar.",
    },
    skills: [
      "Unity (2D/3D, Unity 6)",
      "C#",
      "URP",
      "Game AI & bots",
      "Real-time multiplayer",
      "Progression & economy",
      "iOS & Android release",
    ],
  },
  {
    title: { en: "Software Craft", tr: "Yazılım Zanaatı" },
    description: {
      en: "Well-structured code that is easy to change as products evolve.",
      tr: "Ürünle birlikte kolayca değişebilen, iyi yapılandırılmış kod.",
    },
    skills: [
      "OOP",
      "Design Patterns",
      "SOLID",
      "Unit & Integration Tests",
      "E2E / Regression",
      "Code Review",
    ],
  },
  {
    title: { en: "Backend & Distributed", tr: "Backend & Dağıtık Sistemler" },
    description: {
      en: "Scalable, highly available services behind 25M+ customers.",
      tr: "25M+ müşterinin arkasındaki ölçeklenebilir, yüksek erişilebilir servisler.",
    },
    skills: [
      "Java & Spring Boot",
      "Node.js",
      "WebSocket",
      "Kafka",
      "Hazelcast / Redis",
      "Elasticsearch",
      "SQL",
    ],
  },
  {
    title: { en: "Frontend & Mobile", tr: "Frontend & Mobil" },
    description: {
      en: "Fast, modern interfaces on web and mobile.",
      tr: "Web ve mobilde hızlı, modern arayüzler.",
    },
    skills: ["React", "Next.js", "Angular", "React Native", "TypeScript"],
  },
  {
    title: { en: "AI & Agents", tr: "AI & Ajanlar" },
    description: {
      en: "LLM-powered tools that make teams faster.",
      tr: "Ekipleri hızlandıran LLM destekli araçlar.",
    },
    skills: [
      "AI Agents",
      "MCP",
      "Prompt Engineering",
      "LLM Integration",
      "Chatbot & Voicebot",
      "AI 3D assets (Meshy)",
    ],
  },
  {
    title: { en: "Tools & Process", tr: "Araçlar & Süreç" },
    description: {
      en: "The process that keeps teams shipping.",
      tr: "Ekiplerin düzenli teslim etmesini sağlayan süreç.",
    },
    skills: ["Git & Bitbucket", "Jenkins CI/CD", "Docker", "Agile / Scrum", "Jira"],
  },
];

export function getExperience(en) {
  const experienceData = [
    {
      date: en ? "Oct 2019 – Present" : "Ekim 2019 – Günümüz",
      title: "Vodafone",
      role: en
        ? "Full Stack Software Developer / Scrum Master · TOBi"
        : "Full Stack Yazılım Geliştirici / Scrum Master · TOBi",
      description: en
        ? "Building TOBi — Vodafone's award-winning chatbot & Voice IVR serving 25M+ customers — across frontend and backend."
        : "25M+ müşteriye hizmet veren, ödüllü Vodafone chatbot'u ve Voice IVR sistemi TOBi'yi ön ve arka yüzde geliştiriyorum.",
      bullets: en
        ? [
            "Built the team's automated E2E test tool (~4× faster regression runs)",
            "Led the React → Next.js migration; built a chatbot & IVR simulator",
            "Redis → Hazelcast migration and 3-site high availability",
            "TARS AI pilot team: 20+ AI agents & skills for developers",
            "Scrum Master rated 9.8/10 by the team; regular code reviews",
          ]
        : [
            "Ekibin otomatik E2E test aracını geliştirdim (~4× hızlı regresyon)",
            "React → Next.js geçişini yönettim; chatbot & IVR simülatörü yazdım",
            "Redis → Hazelcast geçişi ve 3 siteli yüksek erişilebilirlik",
            "TARS AI pilot ekibi: geliştiriciler için 20+ AI ajan & skill",
            "Ekipten 9.8/10 alan Scrum Master; düzenli code review",
          ],
    },
    {
      date: en ? "Sept 2024 – Present" : "Eylül 2024 – Günümüz",
      title: "Bloom Games",
      role: en ? "Co-Founder & Game Developer" : "Kurucu Ortak & Oyun Geliştirici",
      description: en
        ? "Independent mobile game studio — bloomgamesofficial.com. We design and ship games end to end."
        : "Bağımsız mobil oyun stüdyosu — bloomgamesofficial.com. Oyunları uçtan uca tasarlayıp yayınlıyoruz.",
      bullets: en
        ? [
            "Cloviz — multiplayer memory & strategy card game, live on both stores (5.0★ App Store)",
            "Fusion Dungeon — two-handed 3D roguelike with 25 bosses, completed",
            "Unity prototypes: tower-defense roguelite, factory sim, football trivia",
          ]
        : [
            "Cloviz — çok oyunculu hafıza & strateji kart oyunu, iki mağazada yayında (App Store 5.0★)",
            "Fusion Dungeon — 25 boss'lu, iki elle oynanan 3D roguelike, tamamlandı",
            "Unity prototipleri: kule savunma roguelite, fabrika simülasyonu, futbol trivia",
          ],
    },
    {
      date: en ? "June 2018 – Aug 2018" : "Haziran 2018 – Ağustos 2018",
      title: "Koç Sistem",
      role: en ? "Software Developer Intern" : "Yazılım Geliştirici Stajyeri",
      description: en
        ? "Built an internal automation website's frontend and contributed to Vodafone's IVR project in Java."
        : "Kurum içi otomasyon sitesinin ön yüzünü geliştirdim, Vodafone IVR projesine Java ile katkı verdim.",
    },
  ];
  return experienceData;
}
