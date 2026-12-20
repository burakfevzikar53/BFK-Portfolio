import React from "react";
import "./Experience.css";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { useInView } from "react-intersection-observer";
import Reveal from "../Reveal/Reveal";
import bloomLogo from "../../images/games/site-bloom-logo-sm.webp";

const ExperienceItem = ({ date, title, role, description, bullets, logo, position }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={`timeline-item ${inView ? "visible" : ""} ${
        position === "left" ? "left" : "right"
      }`}
    >
      <div className="timeline-date">{date}</div>
      <div className="timeline-content">
        <div className="timeline-head">
          <span className="timeline-logo" style={{ background: logo.bg }} aria-hidden="true">
            {logo.img ? <img src={logo.img} alt="" /> : logo.text}
          </span>
          <h3>{title}</h3>
        </div>
        <h4>{role}</h4>
        <p>{description}</p>
        {bullets && (
          <ul className="timeline-bullets">
            {bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const Experience = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();

  const en = language === "en";
  const experienceData = [
    {
      date: en ? "Oct 2019 – Present" : "Ekim 2019 – Günümüz",
      title: "Vodafone",
      role: en ? "Full Stack Software Developer / Scrum Master · TOBi" : "Full Stack Yazılım Geliştirici / Scrum Master · TOBi",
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
      logo: { text: "VF", bg: "linear-gradient(135deg, #e60000, #8a0000)" },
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
      logo: { img: bloomLogo, bg: "#0c0d14" },
    },
    {
      date: en ? "June 2018 – Aug 2018" : "Haziran 2018 – Ağustos 2018",
      title: "Koç Sistem",
      role: en ? "Software Developer Intern" : "Yazılım Geliştirici Stajyeri",
      description: en
        ? "Built an internal automation website's frontend and contributed to Vodafone's IVR project in Java."
        : "Kurum içi otomasyon sitesinin ön yüzünü geliştirdim, Vodafone IVR projesine Java ile katkı verdim.",
      logo: { text: "KS", bg: "linear-gradient(135deg, #334155, #0f172a)" },
    },
  ];

  return (
    <section id="experience" className={`experience ${theme}`}>
      <Reveal>
        <h2 className="section-title">
          {language === "en" ? "Experience" : "Deneyimler"}
        </h2>
        <p className="section-subtitle">
          {language === "en"
            ? "From large-scale enterprise systems to shipping my own games."
            : "Büyük ölçekli kurumsal sistemlerden kendi oyunlarımı yayınlamaya."}
        </p>
      </Reveal>
      <div className="timeline">
        {experienceData.map((item, index) => (
          <ExperienceItem
            key={index}
            date={item.date}
            title={item.title}
            role={item.role}
            description={item.description}
            bullets={item.bullets}
            logo={item.logo}
            position={index % 2 === 0 ? "left" : "right"}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;
