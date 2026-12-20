import React from "react";
import "./Games.css";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import Reveal from "../Reveal/Reveal";
import { FaApple, FaGooglePlay, FaUnity, FaDragon } from "react-icons/fa";
import { GiCastle, GiFactory, GiSoccerBall } from "react-icons/gi";
import clovizIcon from "../../images/games/cloviz-icon-store.webp";
import shot1 from "../../images/games/cloviz-shot-1.webp";
import shot2 from "../../images/games/cloviz-shot-2.webp";
import shot3 from "../../images/games/cloviz-shot-3.webp";
import bloomLogo from "../../images/games/site-bloom-logo-sm.webp";

const t = (en, tr) => ({ en, tr });

const featured = [
  {
    id: "cloviz",
    name: "Cloviz: Kabo Card Game",
    status: { kind: "live", label: t("Live · 5.0★ on the App Store", "Yayında · App Store'da 5.0★") },
    tagline: t(
      "A memory & strategy card game — remember your cards, bluff, and call KABO at the right moment.",
      "Hafıza ve strateji kart oyunu — kartlarını hatırla, blöf yap ve doğru anda KABO de."
    ),
    shots: [shot1, shot2, shot3],
    icon: clovizIcon,
    stats: [
      { value: "5.0★", label: t("App Store rating", "App Store puanı") },
      { value: "4", label: t("AI bot levels", "AI bot seviyesi") },
      { value: "2v2", label: t("team & online", "takım & online") },
      { value: "7", label: t("languages", "dil") },
    ],
    points: [
      t("Rule engine & turn/state logic, AI opponents from Easy to Expert", "Kural motoru ve tur/durum mantığı, Kolay'dan Uzman'a AI rakipler"),
      t("Real-time multiplayer on Spring Boot + WebSocket: private rooms, Quick Play, rematch, reconnect", "Spring Boot + WebSocket ile gerçek zamanlı çok oyunculu: özel odalar, Hızlı Oyun, rövanş, yeniden bağlanma"),
      t("Retention loop: 25 ranks, daily quests, 26 achievement chains, leaderboard, cosmetics", "Oyuncu tutma döngüsü: 25 rütbe, günlük görevler, 26 başarım zinciri, liderlik tablosu, kozmetikler"),
    ],
    tech: ["React Native", "TypeScript", "Java", "Spring Boot", "WebSocket", "JUnit"],
    links: [
      { href: "https://apps.apple.com/app/cloviz/id6789584692", label: "App Store", icon: <FaApple /> },
      { href: "https://play.google.com/store/apps/details?id=com.bloomgamesofficial.cloviz", label: "Google Play", icon: <FaGooglePlay /> },
    ],
  },
  {
    id: "fusion",
    name: "Fusion Dungeon",
    status: { kind: "done", label: t("Completed · final polish", "Tamamlandı · son cilalama") },
    tagline: t(
      "A two-handed 3D roguelike — each thumb drives a hero, and heroes fuse into stronger forms or split apart mid-run.",
      "İki elle oynanan 3D roguelike — her başparmak bir kahramanı yönetir; kahramanlar birleşip güçlenir ya da ayrılır."
    ),
    art: true,
    stats: [
      { value: "25", label: t("boss fights", "boss savaşı") },
      { value: "2", label: t("heroes, two thumbs", "kahraman, iki başparmak") },
      { value: "3D", label: t("Meshy AI models", "Meshy AI modelleri") },
      { value: "100%", label: t("Unity & C#", "Unity & C#") },
    ],
    points: [
      t("Fuse / split hero mechanic that reshapes every run", "Her koşuyu değiştiren birleş / ayrıl kahraman mekaniği"),
      t("Built entirely in Unity & C#; 3D characters generated with Meshy AI", "Tamamen Unity & C# ile yazıldı; 3D karakterler Meshy AI ile üretildi"),
      t("Now tuning game feel from playtests before launch", "Lansman öncesi oyun testleriyle oynanış hissi iyileştiriliyor"),
    ],
    tech: ["Unity", "C#", "3D", "Meshy AI", "iOS", "Android"],
    links: [],
  },
];

const prototypes = [
  {
    icon: <GiCastle />,
    name: "Zaman Çantası",
    desc: t("3D tower-defense roguelite across historical eras — bosses, abilities, card-based upgrades.", "Tarihi dönemler arasında geçen 3D kule savunma roguelite — boss'lar, yetenekler, kart tabanlı gelişim."),
    tech: "Unity 6 · URP · C#",
  },
  {
    icon: <GiFactory />,
    name: "Tiny Factory: Color Flow",
    desc: t("Color-based production & resource-management loop designed for retention.", "Oyuncu tutmaya odaklı, renk tabanlı üretim ve kaynak yönetimi döngüsü."),
    tech: "Unity · C#",
  },
  {
    icon: <GiSoccerBall />,
    name: "Football Trivia",
    desc: t("Data-driven player-matching game with a caching layer to cut API costs.", "API maliyetini düşüren cache katmanına sahip, veriye dayalı futbolcu eşleştirme oyunu."),
    tech: "Supabase · API-Football",
  },
];

const Games = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();

  return (
    <section id="games" className={`games ${theme}`}>
      <Reveal>
        <h2 className="section-title">{language === "en" ? "Games" : "Oyunlar"}</h2>
        <a className="studio-link" href="https://bloomgamesofficial.com/" target="_blank" rel="noreferrer">
          <img src={bloomLogo} alt="Bloom Games" />
          <span>bloomgamesofficial.com ↗</span>
        </a>
        <p className="section-subtitle">
          {language === "en"
            ? "Co-founder of Bloom Games. I design and build mobile games end to end — mechanics, AI, multiplayer, progression and store release."
            : "Bloom Games'in kurucu ortağıyım. Mobil oyunları uçtan uca tasarlayıp geliştiriyorum — mekanik, AI, çok oyunculu, ilerleme ve mağaza yayını."}
        </p>
      </Reveal>

      <div className="games-featured">
        {featured.map((g, i) => (
          <Reveal key={g.id} delay={i * 120}>
            <article className={`game-card glass ${i % 2 ? "reverse" : ""}`}>
              <div className={`game-media ${g.art ? "art" : ""}`}>
                {g.shots ? (
                  <div className="phone-fan">
                    {g.shots.map((src, k) => (
                      <img key={k} src={src} alt={`${g.name} screenshot ${k + 1}`} loading="lazy" className={`phone phone-${k}`} />
                    ))}
                  </div>
                ) : (
                  <div className="fusion-art" aria-hidden="true">
                    <span className="hero hero-a"><FaDragon /></span>
                    <span className="fuse-spark">✦</span>
                    <span className="hero hero-b"><FaUnity /></span>
                    <span className="fusion-title">FUSION<br />DUNGEON</span>
                  </div>
                )}
              </div>

              <div className="game-body">
                <div className="game-head">
                  {g.icon && <img src={g.icon} alt="" className="game-icon" />}
                  <div>
                    <span className={`game-status ${g.status.kind}`}>
                      <span className="dot" /> {g.status.label[language]}
                    </span>
                    <h3>{g.name}</h3>
                  </div>
                </div>
                <p className="game-tagline">{g.tagline[language]}</p>

                <div className="game-stats">
                  {g.stats.map((s, k) => (
                    <div key={k} className="game-stat">
                      <strong>{s.value}</strong>
                      <span>{s.label[language]}</span>
                    </div>
                  ))}
                </div>

                <ul className="game-points">
                  {g.points.map((p, k) => (
                    <li key={k}>{p[language]}</li>
                  ))}
                </ul>

                <div className="game-tech">
                  {g.tech.map((x) => (
                    <span key={x} className="tag">{x}</span>
                  ))}
                </div>

                {g.links.length > 0 && (
                  <div className="game-links">
                    {g.links.map((l) => (
                      <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="store-btn">
                        {l.icon} {l.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="proto-title">{language === "en" ? "Unity prototypes & concepts" : "Unity prototipleri & konseptler"}</h3>
      </Reveal>
      <div className="proto-grid">
        {prototypes.map((p, i) => (
          <Reveal key={p.name} delay={i * 100} direction="scale">
            <div className="proto-card glass">
              <div className="proto-icon">{p.icon}</div>
              <h4>{p.name}</h4>
              <p>{p.desc[language]}</p>
              <span className="proto-tech">{p.tech}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Games;
