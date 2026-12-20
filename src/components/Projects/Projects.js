import React, { useState } from "react";
import "./Projects.css";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import Reveal from "../Reveal/Reveal";
import { FaGithub, FaRobot, FaVial, FaNetworkWired, FaShieldAlt } from "react-icons/fa";
import { BsChatDots } from "react-icons/bs";
import { SiNextdotjs } from "react-icons/si";

const projects = [
  {
    name: { en: "TOBi E2E Test Platform", tr: "TOBi E2E Test Platformu" },
    icon: <FaVial />,
    gradient: "linear-gradient(135deg, #10b981, #22d3ee)",
    status: "enterprise",
    metric: { en: "~4× faster regression runs", tr: "~4× daha hızlı regresyon" },
    description: {
      en: "An in-house tool the team uses to run TOBi chatbot regression tests automatically — Excel-driven scenarios executed in parallel with automatic result checks.",
      tr: "Ekibin TOBi chatbot regresyon testlerini otomatik koşturduğu kurum içi araç — Excel'den gelen senaryolar paralel çalışır, sonuçlar otomatik doğrulanır.",
    },
    highlights: [
      { en: "Bulk scenario import from Excel", tr: "Excel'den toplu senaryo aktarımı" },
      { en: "Parallel execution: 2 scenarios in ~40 s vs. ~78 s each", tr: "Paralel çalışma: tek senaryo ~78 sn iken 2 senaryo ~40 sn" },
      { en: "Verifies bot messages, cards and user interactions", tr: "Bot mesajlarını, kartları ve etkileşimleri doğrular" },
      { en: "Automatic failure detection & reporting", tr: "Hatalı senaryoların otomatik tespiti ve raporlanması" },
    ],
    technologies: ["E2E Testing", "Parallel Processing", "Regression", "Reporting"],
  },
  {
    name: { en: "TARS — AI Agents for the SDLC", tr: "TARS — SDLC için AI Ajanları" },
    icon: <FaRobot />,
    gradient: "linear-gradient(135deg, #6d7cff, #a855f7)",
    status: "enterprise",
    ai: true,
    metric: { en: "20+ agents & skills", tr: "20+ ajan & skill" },
    description: {
      en: "Pilot-team member of Vodafone's internal AI platform TARS, building agents and skills that speed up everyday developer work.",
      tr: "Vodafone'un kurum içi AI platformu TARS'ın pilot ekibinde, geliştiricilerin günlük işini hızlandıran ajan ve skill'ler geliştirdim.",
    },
    highlights: [
      { en: "Repository Analyzer — codebase & architecture analysis", tr: "Repository Analyzer — kod deposu ve mimari analizi" },
      { en: "Code to Documentation — docs generated from source", tr: "Code to Documentation — kaynak koddan dokümantasyon" },
      { en: "Build Analyzer — diagnoses build failures, suggests fixes", tr: "Build Analyzer — build hatalarını analiz edip çözüm önerir" },
      { en: "Test Scenario Generator — tests from requirements", tr: "Test Scenario Generator — gereksinimden test senaryosu" },
    ],
    technologies: ["LLM", "AI Agents", "Prompt Engineering", "Automation"],
  },
  {
    name: { en: "Redis → Hazelcast & Multi-Site HA", tr: "Redis → Hazelcast & Çoklu Site HA" },
    icon: <FaNetworkWired />,
    gradient: "linear-gradient(135deg, #ef4444, #f59e0b)",
    status: "enterprise",
    metric: { en: "3-site architecture", tr: "3 siteli mimari" },
    description: {
      en: "Moved the chatbot & Voice IVR cache layer from Redis to Hazelcast and helped take both systems to a multi-site, failover-ready architecture.",
      tr: "Chatbot ve Voice IVR cache katmanını Redis'ten Hazelcast'e taşıdık; iki sistemi de çoklu site ve failover'a hazır mimariye geçirdik.",
    },
    highlights: [
      { en: "Distributed cache migration with no service loss", tr: "Servis kaybı olmadan dağıtık cache geçişi" },
      { en: "Voice IVR running across three sites", tr: "Voice IVR'ın üç site üzerinden çalışması" },
      { en: "Failover scenarios designed and tested", tr: "Failover senaryolarının tasarlanıp test edilmesi" },
    ],
    technologies: ["Java", "Hazelcast", "Redis", "High Availability"],
  },
  {
    name: { en: "React → Next.js Migration & Simulator", tr: "React → Next.js Geçişi & Simülatör" },
    icon: <SiNextdotjs />,
    gradient: "linear-gradient(135deg, #334155, #0f172a)",
    status: "enterprise",
    metric: { en: "Led end to end", tr: "Uçtan uca liderlik" },
    description: {
      en: "Led the migration of the TOBi chatbot frontend from React to Next.js, and built a chatbot & voice IVR simulator that supports both stacks.",
      tr: "TOBi chatbot ön yüzünün React'ten Next.js'e geçişini yönettim; iki yapıyı da destekleyen chatbot & voice IVR simülatörü geliştirdim.",
    },
    highlights: [
      { en: "Modern, maintainable architecture", tr: "Modern ve sürdürülebilir mimari" },
      { en: "WebSocket-based simulator for dev & debugging", tr: "Geliştirme ve hata analizi için WebSocket tabanlı simülatör" },
      { en: "Production cut-over and post-release checks", tr: "Production geçişi ve sonrası teknik kontroller" },
    ],
    technologies: ["Next.js", "React", "Node.js", "WebSocket"],
  },
  {
    name: { en: "TOBi Chatbot & Voicebot", tr: "TOBi Chatbot & Voicebot" },
    icon: <BsChatDots />,
    gradient: "linear-gradient(135deg, #a855f7, #ec4899)",
    status: "enterprise",
    ai: true,
    metric: { en: "25M+ customers", tr: "25M+ müşteri" },
    description: {
      en: "Frontend & backend of Vodafone's award-winning digital assistant: customer-service journeys, fault-ticket query & reopen, gamification and a voice channel with STT/TTS.",
      tr: "Vodafone'un ödüllü dijital asistanının ön ve arka yüzü: müşteri hizmetleri akışları, arıza kaydı sorgulama ve yeniden açma, oyunlaştırma ve STT/TTS ile ses kanalı.",
    },
    highlights: [
      { en: "Fault-ticket reopen flow with interaction tracking", tr: "Etkileşim takibiyle arıza kaydı yeniden açma akışı" },
      { en: "Voice assistant channel: STT, TTS, speech recognition", tr: "Sesli asistan kanalı: STT, TTS, konuşma tanıma" },
      { en: "Proactive & predictive customer journeys", tr: "Proaktif ve tahmine dayalı müşteri akışları" },
    ],
    technologies: ["Java", "Spring Boot", "Kafka", "React", "SQL"],
  },
  {
    name: { en: "Security & Modernization", tr: "Güvenlik & Modernizasyon" },
    icon: <FaShieldAlt />,
    gradient: "linear-gradient(135deg, #0ea5e9, #6366f1)",
    status: "enterprise",
    metric: { en: "Java 21 · Node.js", tr: "Java 21 · Node.js" },
    description: {
      en: "Keeping production systems secure and current: Node.js upgrades, dependency audits, Java 21 migration analysis and CI/CD improvements.",
      tr: "Production sistemlerini güvenli ve güncel tutmak: Node.js güncellemeleri, bağımlılık analizi, Java 21 geçiş hazırlığı ve CI/CD iyileştirmeleri.",
    },
    highlights: [
      { en: "Node.js upgrades for security requirements", tr: "Güvenlik gereksinimleri için Node.js güncellemeleri" },
      { en: "Java 21 migration analysis & preparation", tr: "Java 21 geçişi için analiz ve hazırlık" },
      { en: "Jenkins CI/CD and code-review culture", tr: "Jenkins CI/CD ve code review kültürü" },
    ],
    technologies: ["Java", "Node.js", "Jenkins", "CI/CD"],
  },
];

const statusLabels = {
  enterprise: { en: "Enterprise", tr: "Kurumsal" },
  review: { en: "In Store Review", tr: "Mağaza Onayında" },
  opensource: { en: "Open Source", tr: "Açık Kaynak" },
  live: { en: "Live", tr: "Yayında" },
};

const Projects = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const [flipped, setFlipped] = useState(Array(projects.length).fill(false));

  const handleFlip = (index) => {
    const newFlipped = [...flipped];
    newFlipped[index] = !newFlipped[index];
    setFlipped(newFlipped);
  };

  return (
    <section id="projects" className={`projects ${theme}`}>
      <Reveal>
        <h2 className="section-title">
          {language === "en" ? "Engineering at Vodafone" : "Vodafone'da Mühendislik"}
        </h2>
        <p className="section-subtitle">
          {language === "en"
            ? "Selected work on systems used by 25M+ customers — testing, AI tooling, distributed systems and migrations. Flip a card for details."
            : "25M+ müşterinin kullandığı sistemlerde seçili işler — test, AI araçları, dağıtık sistemler ve dönüşümler. Detay için kartı çevirin."}
        </p>
      </Reveal>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <Reveal key={index} delay={(index % 3) * 120}>
          <div
            className={`project-card ${theme} ${
              flipped[index] ? "flipped" : ""
            }`}
          >
            <div className="card-front">
              {project.ai && <span className="ai-badge">✦ AI</span>}
              <div
                className="project-cover"
                style={{ background: project.gradient }}
              >
                <span className={`status-badge status-${project.status}`}>
                  {project.status === "review" && <span className="status-pulse" />}
                  {statusLabels[project.status][language]}
                </span>
                <span className="project-cover-icon">{project.icon}</span>
              </div>
              <h3>{project.name[language]}</h3>
              {project.metric && <span className="project-metric">{project.metric[language]}</span>}
              <p>{project.description[language]}</p>
              <div className="front-buttons">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="github-button"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                <button
                  className="details-button"
                  onClick={() => handleFlip(index)}
                >
                  {language === "en" ? "View Details" : "Detayları Gör"}
                </button>
              </div>
            </div>
            <div className="card-back">
              <h3>{project.name[language]}</h3>
              <ul className="highlights">
                {project.highlights.map((h, i) => (
                  <li key={i}>{h[language]}</li>
                ))}
              </ul>
              <div className="technologies">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="back-buttons">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="github-button"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}
                <button
                  className="go-back-button"
                  onClick={() => handleFlip(index)}
                >
                  {language === "en" ? "Go Back" : "Geri Dön"}
                </button>
              </div>
            </div>
          </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;
