import React, { useState, useEffect } from "react";
import "./About.css";
import { useLanguage } from "../../context/LanguageContext";
import translations from "../../translations";
import { useTheme } from "../../context/ThemeContext";
import { useInView } from "react-intersection-observer";
import Reveal from "../Reveal/Reveal";

const Counter = ({ endValue, duration, start, suffix = "+" }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startValue = 0;
    const increment = Math.max(1, Math.ceil(endValue / (duration / 50)));

    const interval = setInterval(() => {
      startValue += increment;
      if (startValue >= endValue) {
        clearInterval(interval);
        setValue(endValue);
      } else {
        setValue(startValue);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [endValue, duration, start]);

  return <span>{value}{suffix}</span>;
};

const About = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const { ref: statsRef, inView: statsInView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const aboutMeText = {
    en: "Software engineer with 7+ years of building and testing large-scale systems at Vodafone — the TOBi chatbot & Voice IVR used by 25M+ customers. I care about clean OOP, design patterns and code that is easy to change as a product evolves. Outside work I co-founded Bloom Games: we ship mobile games end to end with Unity & C#, from mechanics and AI opponents to real-time multiplayer and store release.",
    tr: "Vodafone'da 25M+ müşterinin kullandığı TOBi chatbot ve Voice IVR sistemlerini 7+ yıldır geliştiren ve test eden bir yazılım mühendisiyim. Temiz OOP, tasarım desenleri ve ürünle birlikte kolayca değişebilen kod önemsediğim şeyler. İş dışında Bloom Games'i kurdum: mekanikten AI rakiplere, gerçek zamanlı çok oyunculudan mağaza yayınına kadar mobil oyunları Unity & C# ile uçtan uca geliştiriyoruz.",
  };

  const highlights = [
    { icon: "🎮", title: { en: "Game developer", tr: "Oyun geliştirici" }, text: { en: "Unity & C#, game AI, multiplayer, progression design", tr: "Unity & C#, oyun AI'ı, çok oyunculu, ilerleme tasarımı" } },
    { icon: "🧱", title: { en: "Solid engineer", tr: "Sağlam mühendis" }, text: { en: "Java, Spring Boot, OOP, design patterns, testing", tr: "Java, Spring Boot, OOP, tasarım desenleri, test" } },
    { icon: "🤝", title: { en: "Team player", tr: "Takım oyuncusu" }, text: { en: "Scrum Master rated 9.8/10, code reviews, mentoring", tr: "9.8/10 puanlı Scrum Master, code review, mentorluk" } },
  ];

  const stats = [
    { label: language === "en" ? "Years of Experience" : "Yıl Deneyim", value: 7 },
    { label: language === "en" ? "Customers Served" : "Hizmet Verilen Müşteri", value: 25, suffix: "M+" },
    { label: language === "en" ? "Games Built" : "Geliştirilen Oyun", value: 2, suffix: "" },
    { label: language === "en" ? "AI Agents & Skills" : "AI Ajan & Skill", value: 20 },
  ];

  return (
    <section
      id="about"
      className={`about ${theme === "dark" ? "dark-theme" : "light-theme"}`}
    >
      <Reveal>
        <h2 className="section-title">{translations[language].about}</h2>
        <p className="about-text">{aboutMeText[language]}</p>
      </Reveal>

      <div className="stats" ref={statsRef}>
        {stats.map((stat, index) => (
          <Reveal key={index} delay={index * 120} direction="scale">
            <div className="stat-item glass">
              <h3>
                <Counter endValue={stat.value} duration={1500} start={statsInView} suffix={stat.suffix} />
              </h3>
              <p>{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="about-highlights">
        {highlights.map((h, index) => (
          <Reveal key={index} delay={index * 120}>
            <div className="about-highlight glass">
              <span className="about-highlight-icon">{h.icon}</span>
              <h3>{h.title[language]}</h3>
              <p>{h.text[language]}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default About;
