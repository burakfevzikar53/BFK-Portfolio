import { roles } from "./roles";
import portrait from "./images/15.jpeg";
import SplitShowcase from "./SplitShowcase";
import { Sky, Worlds } from "./Worlds";
import { pulse } from "./Intro";
import React, { useRef, useState } from "react";
import {
  LuArrowUpRight,
  LuChevronDown,
  LuSparkles,
  LuCodeXml,
  LuGamepad2,
  LuArrowRight,
} from "react-icons/lu";
import { FaGithub, FaLinkedin, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const githubUrl = "https://github.com/burakfevzikar53";
const linkedinUrl = "https://www.linkedin.com/in/burak-fevzi-kar-2903b3201/";

function ProfileCard({ tr, role, go, DownloadCV, visit }) {
  const taps = useRef([]);
  const [stars, setStars] = useState(false);
  function revealStars() {
    const now = performance.now();
    taps.current = [...taps.current.filter((t) => now - t < 1200), now];
    if (taps.current.length === 3) {
      taps.current = [];
      setStars((active) => !active);
      visit("secret");
    }
  }
  const general = role === "general";
  const title = general ? "Software Engineer" : roles[role].label[tr ? "tr" : "en"];
  const companies = role === "game" ? ["Bloom Games", "Vodafone"] : ["Vodafone", "Bloom Games"];
  return (
    <div className={stars ? "profile-card stars" : "profile-card"}>
      <div className="profile-person">
        <button
          className="profile-portrait"
          aria-pressed={stars}
          onClick={revealStars}
          aria-label={
            tr
              ? "Profil fotoğrafı · Yıldız modu için üç kez dokun"
              : "Profile photo · Tap three times for star mode"
          }
        >
          <img src={portrait} alt="" draggable="false" fetchpriority="high" />
          {stars && <LuSparkles aria-hidden="true" />}
        </button>
        <div className="profile-bio">
          <h1>
            <a href="#about" title={tr ? "Hakkımda" : "About me"}>
              Burak Fevzi Kar<em>.</em>
            </a>
          </h1>
          {general ? (
            <span className="profile-title">{title}</span>
          ) : (
            <button
              className="profile-title"
              aria-haspopup="dialog"
              aria-label={title + (tr ? " · Pozisyonu değiştir" : " · Change role")}
              onClick={() => go("finder")}
            >
              {title} <LuChevronDown aria-hidden="true" />
            </button>
          )}
          <span className="profile-companies">{companies.join("  •  ")}</span>
        </div>
      </div>
      <div className="profile-links">
        <a href={githubUrl} target="_blank" rel="noreferrer">
          <FaGithub aria-hidden="true" />
          GitHub
        </a>
        <a href={linkedinUrl} target="_blank" rel="noreferrer">
          <FaLinkedin aria-hidden="true" />
          LinkedIn
        </a>
        <DownloadCV tr={tr} />
      </div>
    </div>
  );
}

export function Socials() {
  return (
    <div className="socials">
      <a href={githubUrl} aria-label="GitHub" target="_blank" rel="noreferrer">
        <FaGithub />
      </a>
      <a href={linkedinUrl} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <FaLinkedinIn />
      </a>
      <a
        href="https://instagram.com/burakfevzikar"
        aria-label="Instagram"
        target="_blank"
        rel="noreferrer"
      >
        <FaInstagram />
      </a>
    </div>
  );
}

export default function Hero({ tr, visit, go, role, DownloadCV }) {
  const info = roles[role];
  const lang = tr ? "tr" : "en";
  function enter(e, dest) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    pulse();
    go(dest);
  }
  const sides = [
    {
      icon: <LuCodeXml />,
      dest: "projects",
      label: tr ? "Mühendislik" : "Engineering",
      first: tr ? "Yazılım" : "Software",
      second: tr ? "Mühendisi" : "Engineer",
      text: tr
        ? "Vodafone’da milyonlara ulaşan TOBi’yi ve yapay zekâ araçlarını geliştiriyorum."
        : "I build systems that serve millions at Vodafone and AI tools for developers.",
      short: tr
        ? "TOBi için sohbet ve sesli yanıt sistemleri geliştiriyorum."
        : "I build chat and voice services for TOBi.",
      button: tr ? "Projeleri gör" : "Explore projects",
    },
    {
      icon: <LuGamepad2 />,
      dest: "games",
      label: tr ? "Oyun" : "Gaming",
      first: tr ? "Oyun" : "Game",
      second: tr ? "Geliştirici" : "Developer",
      text: tr
        ? "Bloom Games’te mobil oyunlar tasarlıyor, geliştiriyor ve yayımlıyorum."
        : "I make mobile games at Bloom Games, from the first prototype to launch.",
      short: tr
        ? "Bloom Games’te mobil oyunlar tasarlıyor ve yayımlıyorum."
        : "I design and publish mobile games at Bloom Games.",
      button: tr ? "Oyunları gör" : "Explore games",
    },
  ];
  if (info.headline) {
    sides[0].first = info.headline[lang];
    if (role !== "ai") sides[0].second = tr ? "Geliştirici" : "Developer";
    sides[0].text = info.hero[lang];
    sides[0].short = info.mobileHero[lang];
    sides[0].label =
      role === "ai"
        ? "TARS · AI"
        : role === "backend"
          ? "Java · Spring"
          : role === "frontend"
            ? "React · Next.js"
            : "Java · React";
  } else if (role === "game") {
    sides[1].text = info.hero[lang];
    sides[1].short = info.mobileHero[lang];
    sides[0].short = tr
      ? "Cloviz’in çok oyunculu servislerini geliştirdim."
      : "I built the multiplayer services for Cloviz.";
    sides[1].label = "Bloom Games";
    sides[0].text = tr
      ? "Cloviz’de Spring Boot ve WebSocket ile çok oyunculu oyun servisleri geliştirdim."
      : "I built Cloviz’s multiplayer services with Spring Boot and WebSocket.";
  }
  return (
    <section className="hero" id="home" aria-label="Burak Fevzi Kar">
      <Sky />
      <div className="stage">
        <ProfileCard tr={tr} go={go} role={role} DownloadCV={DownloadCV} visit={visit} />
        <div className="disciplines">
          <Worlds />
          {sides.map(({ icon, dest, label, first, second, text, short, button }) => (
            <div key={dest} className={"identity " + (dest === "games" ? "play" : "build")}>
              <div className="kicker" aria-hidden="true">
                {icon}
                {label}
              </div>
              <h2>
                {first}{" "}
                <span>
                  {second}
                  <em>.</em>
                </span>
              </h2>
              <p>
                <span className="wide-summary">{text}</span>
                <span className="short-summary">{short}</span>
              </p>
              <a className="action" href={"#" + dest} onClick={(e) => enter(e, dest)}>
                {button}
                <LuArrowRight aria-hidden="true" />
              </a>
            </div>
          ))}
          <SplitShowcase tr={tr} go={go} />
        </div>
        <div className="hero-tools">
          <button className="hero-ask" aria-haspopup="dialog" onClick={() => go("guide")}>
            <LuSparkles aria-hidden="true" />
            {tr ? "Burak’a sor" : "Ask Burak"}
            <LuArrowUpRight aria-hidden="true" />
          </button>
          <button className="launch" onClick={() => go("arcade")} aria-haspopup="dialog">
            <LuGamepad2 aria-hidden="true" /> Core Defender <LuArrowUpRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
