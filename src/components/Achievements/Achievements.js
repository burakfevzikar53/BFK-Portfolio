import React from "react";
import "./Achievements.css";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { FaAward, FaStar, FaTrophy } from "react-icons/fa"; // İkonlar için react-icons
import Reveal from "../Reveal/Reveal";
import cb from "../../images/cb.webp";
import sm from "../../images/sm98.webp";
import fe from "../../images/first.webp";
const Achievements = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();

  const achievements = [
    {
      en: "Received 9.8/10 from my team in Scrum Master Evaluation (09/2023)",
      tr: "Scrum Master Değerlendirmesi'nde takımımdan 9.8/10 aldı (09/2023)",
      icon: <FaStar className="achievement-icon" />,
      image: sm,
    },
    {
      en: "Received 'The Best Chatbot Technology Award' of Martech (02/2023)",
      tr: "Martech tarafından 'En İyi Chatbot Teknolojisi Ödülü'nü aldı (02/2023)",
      icon: <FaTrophy className="achievement-icon" />,
      image: cb,
    },
    {
      en: "Received 'The Best Self-Service Technology Award' of Contact Center World with the team (06/2023)",
      tr: "Contact Center World tarafından ekipçe 'En İyi Self-Servis Teknolojisi Ödülü'nü aldı (06/2023)",
      icon: <FaTrophy className="achievement-icon" />,
    },
    {
      en: "Ranked 1st in faculty of Computer Engineering at the university (2019)",
      tr: "Üniversitede Bilgisayar Mühendisliği fakültesinde 1. sırada yer aldı (2019)",
      icon: <FaAward className="achievement-icon" />,
      image: fe,
    },
  ];

  return (
    <section
      id="achievements"
      className={`achievements ${theme === "dark" ? "dark-theme" : "light-theme"}`}
    >
      <Reveal>
        <h2 className="section-title">
          {language === "en" ? "Achievements" : "Başarılar"}
        </h2>
      </Reveal>
      <div className="achievements-grid">
        {achievements.map((item, index) => (
          <Reveal key={index} delay={index * 140} direction="scale">
            <div className="achievement-card glass">
              <div className="achievement-icon-wrap">{item.icon}</div>
              <p>{item[language]}</p>
              {item.image && <img src={item.image} alt={item[language]} className="achievement-image" />}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
