import React from "react";
import "./Skills.css";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import Reveal from "../Reveal/Reveal";
import {
  FaGamepad,
  FaCubes,
  FaRobot,
  FaServer,
  FaLaptopCode,
  FaTools,
} from "react-icons/fa";

const tickerItems = [
  "Java",
  "C#",
  "Unity",
  "Spring Boot",
  "WebSocket",
  "React",
  "Next.js",
  "React Native",
  "Hazelcast",
  "Kafka",
  "Jenkins",
  "AI Agents",
  "MCP",
  "LLM",
];

const Skills = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();

  const categories = [
    {
      icon: <FaGamepad />,
      featured: true,
      title: { en: "Game Development", tr: "Oyun Geliştirme" },
      description: {
        en: "Mobile games built end to end — from core loop to store release.",
        tr: "Ana döngüden mağaza yayınına, uçtan uca mobil oyunlar.",
      },
      skills: ["Unity (2D/3D, Unity 6)", "C#", "URP", "Game AI & bots", "Real-time multiplayer", "Progression & economy", "iOS & Android release"],
    },
    {
      icon: <FaCubes />,
      featured: true,
      title: { en: "Software Craft", tr: "Yazılım Zanaatı" },
      description: {
        en: "Well-structured code that is easy to change as products evolve.",
        tr: "Ürünle birlikte kolayca değişebilen, iyi yapılandırılmış kod.",
      },
      skills: ["OOP", "Design Patterns", "SOLID", "Unit & Integration Tests", "E2E / Regression", "Code Review"],
    },
    {
      icon: <FaServer />,
      featured: true,
      title: { en: "Backend & Distributed", tr: "Backend & Dağıtık Sistemler" },
      description: {
        en: "Scalable, highly available services behind 25M+ customers.",
        tr: "25M+ müşterinin arkasındaki ölçeklenebilir, yüksek erişilebilir servisler.",
      },
      skills: ["Java & Spring Boot", "Node.js", "WebSocket", "Kafka", "Hazelcast / Redis", "Elasticsearch", "SQL"],
    },
    {
      icon: <FaLaptopCode />,
      title: { en: "Frontend & Mobile", tr: "Frontend & Mobil" },
      description: {
        en: "Fast, modern interfaces on web and mobile.",
        tr: "Web ve mobilde hızlı, modern arayüzler.",
      },
      skills: ["React", "Next.js", "Angular", "React Native", "TypeScript"],
    },
    {
      icon: <FaRobot />,
      title: { en: "AI & Agents", tr: "AI & Ajanlar" },
      description: {
        en: "LLM-powered tools that make teams faster.",
        tr: "Ekipleri hızlandıran LLM destekli araçlar.",
      },
      skills: ["AI Agents", "MCP", "Prompt Engineering", "LLM Integration", "Chatbot & Voicebot", "AI 3D assets (Meshy)"],
    },
    {
      icon: <FaTools />,
      title: { en: "Tools & Process", tr: "Araçlar & Süreç" },
      description: {
        en: "The process that keeps teams shipping.",
        tr: "Ekiplerin düzenli teslim etmesini sağlayan süreç.",
      },
      skills: ["Git & Bitbucket", "Jenkins CI/CD", "Docker", "Agile / Scrum", "Jira"],
    },
  ];

  return (
    <section id="skills" className={`skills-section ${theme}`}>
      <Reveal>
        <h2 className="section-title">
          {language === "en" ? "Skills" : "Yetenekler"}
        </h2>
        <p className="section-subtitle">
          {language === "en"
            ? "From Unity games to distributed backends — the tools I build with every day."
            : "Unity oyunlarından dağıtık backend'lere — her gün kullandığım araçlar."}
        </p>
      </Reveal>

      <div className="skills-ticker" aria-hidden="true">
        <div className="skills-ticker-track">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="ticker-item">
              {item} <span className="ticker-dot">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="skills-grid">
        {categories.map((cat, index) => (
          <Reveal key={index} delay={(index % 3) * 120}>
            <div className={`skill-card glass ${cat.featured ? "featured" : ""}`}>
              {cat.featured && (
                <span className="featured-badge">
                  {language === "en" ? "Core" : "Temel"}
                </span>
              )}
              <div className="skill-card-icon">{cat.icon}</div>
              <h3>{cat.title[language]}</h3>
              <p>{cat.description[language]}</p>
              <div className="skill-tags">
                {cat.skills.map((skill, i) => (
                  <span key={i} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Skills;
