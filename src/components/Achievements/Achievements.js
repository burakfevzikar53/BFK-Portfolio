import React from "react";
import "./Achievements.css";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";
import { FaAward, FaStar, FaTrophy } from "react-icons/fa"; // İkonlar için react-icons
import Reveal from "../Reveal/Reveal";
const Achievements = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();

  const achievements = [
    {
      icon: <FaTrophy className="achievement-icon" />,
      title: { en: "Best Chatbot Technology Award", tr: "En İyi Chatbot Teknolojisi Ödülü" },
      org: "Martech · TOBi team",
      date: "02/2023",
    },
    {
      icon: <FaTrophy className="achievement-icon" />,
      title: { en: "Best Self-Service Technology Award", tr: "En İyi Self-Servis Teknolojisi Ödülü" },
      org: "Contact Center World · TOBi team",
      date: "06/2023",
    },
    {
      icon: <FaStar className="achievement-icon" />,
      title: { en: "9.8 / 10 Scrum Master Rating", tr: "9.8 / 10 Scrum Master Puanı" },
      org: { en: "Team evaluation", tr: "Ekip değerlendirmesi" },
      date: "09/2023",
    },
    {
      icon: <FaAward className="achievement-icon" />,
      title: { en: "Ranked 1st in Faculty", tr: "Fakülte Birinciliği" },
      org: { en: "Computer Engineering · Beykent Univ.", tr: "Bilgisayar Mühendisliği · Beykent Üni." },
      date: "2019",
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
              <h3 className="achievement-title">{item.title[language]}</h3>
              <p className="achievement-org">{typeof item.org === "string" ? item.org : item.org[language]}</p>
              <span className="achievement-date">{item.date}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
