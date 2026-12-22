import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  LuArrowUpRight,
  LuSearch,
  LuHouse,
  LuLayers,
  LuUserRound,
  LuBriefcaseBusiness,
  LuChevronRight,
  LuCheck,
  LuMail,
  LuCopy,
  LuSend,
  LuArrowUp,
  LuDownload,
  LuSun,
  LuMoon,
  LuMenu,
  LuX,
  LuGlobe,
  LuMapPin,
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "./context/LanguageContext";
import { useTheme } from "./context/ThemeContext";
import BrandGlyph from "./BrandGlyph";
import Hero, { Socials } from "./Hero";
import Work from "./Work";
import Guide from "./Guide";
import Finder from "./Finder";
import { roles, readRole, roleLink, roleJobs, roleSkills } from "./roles";

import Arcade from "./Arcade";
import { achievements, categories, getExperience } from "./portfolio";
import portrait from "./images/15.jpeg";
import cv from "./assets/Burak-Fevzi-Kar-CV.pdf";
import "./App.css";
import "./Experience.css";
import "./GameGallery.css";
import "./Contact.css";
import "./Interactive.css";
import "./Architecture.css";
import "./Hero.css";
import "./Worlds.css";
import "./SplitShowcase.css";
import Intro from "./Intro";
import { Toast, Trophy, useJourney } from "./Rewards";

const cvName = "Burak Fevzi Kar - CV - Software Engineer.pdf";

function DownloadCV({ tr }) {
  const [started, setStarted] = useState(false);
  const label = tr ? "CV indir" : "Download CV";
  useEffect(() => {
    if (!started) return;
    const timer = setTimeout(() => setStarted(false), 1800);
    return () => clearTimeout(timer);
  }, [started]);
  return (
    <a
      className={"cv" + (started ? " downloading" : "")}
      href={cv}
      download={cvName}
      onClick={() => setStarted(true)}
      aria-label={label}
    >
      <span>{label}</span>
      <i aria-hidden="true">
        <LuDownload />
        <LuCheck />
      </i>
      <span role="status" className="sr-only">
        {started && (tr ? "İndirme başlatıldı" : "Download started")}
      </span>
    </a>
  );
}

function Header({ tr, journey, search }) {
  const { toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [menu, open] = useState(false);
  const [active, mark] = useState("home");
  const nav = useRef(null);
  const [highlight, setHighlight] = useState("");
  useLayoutEffect(() => {
    const bar = nav.current;
    const link = bar.querySelector(highlight ? '[href="#' + highlight + '"]' : "[aria-current]");
    if (!link) return;
    function place() {
      if (!link.offsetWidth) return;
      const text = link.firstElementChild;
      bar.style.setProperty("--x", text.offsetLeft + "px");
      bar.style.setProperty("--y", text.offsetTop + text.offsetHeight + 11 + "px");
      bar.style.setProperty("--length", text.offsetWidth + "px");
    }
    // Only the desktop underline follows the measured label.
    const desktop = window.matchMedia("(min-width: 891px)");
    let frame;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    });
    function sync() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      if (!desktop.matches) return;
      place();
      observer.observe(bar);
      for (const item of bar.children) observer.observe(item);
      observer.observe(link.firstElementChild);
    }
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [active, highlight, tr]);
  useEffect(() => {
    if (!menu) return;
    function outside(e) {
      if (!e.target.closest(".top")) open(false);
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [menu]);
  const sections = {
    home: [LuHouse, tr ? "Ana sayfa" : "Home"],
    work: [LuLayers, tr ? "Projeler" : "Work"],
    about: [LuUserRound, tr ? "Hakkımda" : "About"],
    experience: [LuBriefcaseBusiness, tr ? "Deneyim" : "Experience"],
    contact: [LuMail, tr ? "İletişim" : "Contact"],
  };
  useEffect(() => {
    function update() {
      const current = Array.from(document.querySelectorAll("main > section, #contact"))
        .reverse()
        .find((node) => node.getBoundingClientRect().top <= window.innerHeight * 0.4);
      mark(
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
          ? "contact"
          : current?.id || "home",
      );
    }
    function dismiss(e) {
      if (e.key === "Escape") open(false);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("keydown", dismiss);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", dismiss);
    };
  }, []);
  return (
    <header className={"top " + (active === "home" ? "" : "scrolled")}>
      <div className="top-inner">
        <a aria-label="Burak Fevzi Kar" className="brand" href="#home" onClick={() => open(false)}>
          <svg width="75" height="30" viewBox="0 0 86 32" aria-hidden="true">
            <BrandGlyph />
          </svg>
          <span>Burak Fevzi Kar</span>
        </a>
        <nav
          ref={nav}
          id="nav"
          className={menu ? "open" : ""}
          onPointerLeave={() => setHighlight("")}
          onBlur={() => setHighlight("")}
        >
          {Object.entries(sections).map(([id, [Icon, title]]) => (
            <a
              key={id}
              href={"#" + id}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHighlight(id);
              }}
              onFocus={() => setHighlight(id)}
              onClick={() => {
                open(false);
                setHighlight("");
              }}
              aria-current={active === id ? "location" : undefined}
            >
              <span>
                <Icon aria-hidden="true" />
                {title}
              </span>
              <LuChevronRight aria-hidden="true" />
            </a>
          ))}
          <button
            className="menu-brief"
            onClick={() => {
              open(false);
              search();
            }}
          >
            <LuSearch />
            {tr ? "İK özeti · 30 saniyede Burak" : "Recruiter view · Burak in 30 seconds"}
          </button>
        </nav>
        <div className="tools">
          <button onClick={toggleTheme} aria-label={tr ? "Temayı değiştir" : "Toggle theme"}>
            {theme === "dark" ? <LuSun /> : <LuMoon />}
          </button>
          <button onClick={toggleLanguage} aria-label={tr ? "Switch to English" : "Türkçeye geç"}>
            <LuGlobe />
            {tr ? "TR" : "EN"}
          </button>
          <button
            className="search-key"
            aria-label={
              tr ? "Portfolyoda ara · 30 saniyede Burak" : "Search portfolio · Burak in 30 seconds"
            }
            title={tr ? "30 saniyede Burak (Ctrl + K)" : "Burak in 30 seconds (Ctrl + K)"}
            aria-keyshortcuts="Control+k Meta+k"
            onClick={() => {
              open(false);
              search();
            }}
          >
            <LuSearch />
            <span>{tr ? "İK özeti" : "Recruiter view"}</span>
            <kbd>Ctrl K</kbd>
          </button>
          <Trophy tr={tr} journey={journey} />
          <DownloadCV tr={tr} />
          <button
            className="hamburger"
            aria-controls="nav"
            aria-expanded={menu}
            onClick={() => open(!menu)}
            aria-label={tr ? "Menü" : "Menu"}
          >
            {menu ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Profile({ tr, lang, role }) {
  return (
    <>
      <section id="about" className="block profile">
        <div className="photo">
          <img loading="lazy" src={portrait} alt="Burak Fevzi Kar" />
          <span>
            <LuMapPin /> {tr ? "İstanbul, Türkiye" : "Istanbul, Türkiye"}
          </span>
        </div>
        <div>
          <div className="kicker">02 / {tr ? "Hakkımda" : "About me"}</div>
          <h2>
            Burak Fevzi Kar<em>.</em>
          </h2>
          <p>
            {tr
              ? "2019’dan beri Vodafone’da TOBi’nin sohbet ve sesli yanıt sistemlerini geliştiriyorum. Bir yandan da kurucu ortağı olduğum Bloom Games’te oyunlar tasarlıyorum."
              : "Since 2019 I’ve been building chat and voice experiences for Vodafone’s digital assistant, TOBi. I also co-founded Bloom Games, where I design and develop mobile games."}
          </p>
          <p>
            {roles[role].summary?.[lang] ||
              (tr
                ? "Cloviz’de oyun kurallarını ve botları geliştirirken, Spring Boot ve WebSocket ile özel odalar ve yeniden bağlanma gibi çok oyunculu özellikler de ekledim."
                : "For Cloviz, I built the rule engine and AI opponents and used Spring Boot and WebSocket to support private rooms, rematches and reconnections.")}
          </p>
          <div id="skills">
            {roleSkills(categories, role).map((c) => (
              <details key={c.title.en} data-topic={c.title.en}>
                <summary>{c.title[lang]}</summary>
                <p>{c.skills.join(" · ")}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="block" id="experience">
        <div className="kicker">03 / {tr ? "Kariyer" : "Career"}</div>
        <h2>
          {tr ? "Deneyim" : "Experience"}
          <em>.</em>
        </h2>
        {roleJobs(getExperience(!tr), role).map((item) => (
          <details key={item.title} data-role={item.title}>
            <summary>
              <small>{item.date}</small>
              <b>{item.title}</b>
              <span>{item.role}</span>
            </summary>
            <div className="detail">
              <p>{item.description}</p>
              {item.bullets && (
                <ul>
                  {item.bullets.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          </details>
        ))}
        <h3 id="achievements">{tr ? "Ödüller ve başarılar" : "Recognition"}</h3>
        <div className="honors">
          {achievements.map((a) => (
            <div key={a.date}>
              <small>{a.date}</small>
              <h4>{a.title[lang]}</h4>
              <span>{a.org[lang] || a.org}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Contact({ tr }) {
  const email = "burakfevzikar@hotmail.com";
  const [copy, setCopy] = useState("");
  const address = useRef(null);
  useEffect(() => {
    if (!copy) return;
    const timer = setTimeout(() => setCopy(""), 2700);
    return () => clearTimeout(timer);
  }, [copy]);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopy("done");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setCopy("selected");
    }
  }
  function compose(e) {
    e.preventDefault();
    const fields = new FormData(e.currentTarget);
    const subject = encodeURIComponent("Portfolio • " + fields.get("name").trim());
    const body = encodeURIComponent(
      fields.get("message").trim() +
        "\n\n" +
        fields.get("name").trim() +
        "\n" +
        fields.get("email"),
    );
    window.location.href = "mailto:" + email + "?subject=" + subject + "&body=" + body;
  }
  return (
    <footer id="contact">
      <svg
        className="contact-waves"
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="contact-light">
            <stop stopColor="#348eff" />
            <stop offset=".46" stopColor="#6388ff" />
            <stop offset="1" stopColor="#c66aff" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#contact-light)" strokeWidth=".9">
          {Array.from({ length: 38 }, (_, i) => (
            <path
              key={i}
              opacity={0.45 - i * 0.009}
              d={`M-10 ${458 + i * 6} C 335 ${835 - i * 6} 468 ${283 + i * 8} 760 ${544 + i * 4} S 1225 ${61 + i * 15} 1450 ${204 + i * 7}`}
            />
          ))}
        </g>
      </svg>
      <div className="block">
        <div className="contact-body">
          <div className="invitation">
            <div className="kicker">04 / {tr ? "İletişim" : "Contact"}</div>
            <h2>
              {tr ? "Birlikte" : "Let’s build"}
              <br />
              <em>{tr ? "üretelim." : "together."}</em>
            </h2>
            <div className="mail-row">
              <a className="email" href={"mailto:" + email} ref={address}>
                {email}
              </a>
              <button
                onClick={copyEmail}
                type="button"
                aria-label={tr ? "E-posta adresini kopyala" : "Copy email address"}
              >
                {copy === "done" ? <LuCheck /> : <LuCopy />}
              </button>
              <span role="status">
                {copy === "done" && (tr ? "Adres kopyalandı" : "Email copied")}
                {copy === "selected" &&
                  (tr ? "Seçili adresi kopyala" : "Copy the selected address")}
              </span>
            </div>
            <div className="contact-links">
              <a href="https://wa.me/905327230419" target="_blank" rel="noreferrer">
                <FaWhatsapp /> WhatsApp <LuArrowUpRight />
              </a>
              <DownloadCV tr={tr} />
            </div>
          </div>
          <form className="message-card" onSubmit={compose}>
            <h3>
              <LuMail />
              {tr ? "Mesaj yaz" : "Write a message"}
            </h3>
            <label>
              {tr ? "Adın" : "Name"}
              <input
                name="name"
                autoComplete="name"
                maxLength={90}
                pattern=".*\S.*"
                placeholder={tr ? "Adın ve soyadın" : "Full name"}
                required
              />
            </label>
            <label>
              {tr ? "E-posta adresin" : "Email"}
              <input
                name="email"
                autoComplete="email"
                type="email"
                placeholder={tr ? "isim@ornek.com" : "you@example.com"}
                required
              />
            </label>
            <label className="message">
              {tr ? "Mesajın" : "Message"}
              <textarea
                name="message"
                rows={4}
                maxLength={1500}
                placeholder={
                  tr ? "Aklında nasıl bir proje var?" : "What project do you have in mind?"
                }
                required
              />
            </label>
            <button type="submit">
              {tr ? "E-posta uygulamasında aç" : "Open in email app"} <LuSend />
            </button>
          </form>
        </div>
        <div className="foot">
          <small>© {new Date().getFullYear()} Burak Fevzi Kar</small>
          <Socials />
          <a href="#home">
            {tr ? "Başa dön" : "Back to top"} <LuArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const { language } = useLanguage();
  const tr = language === "tr";
  const [role, setRole] = useState(() => readRole(window.location.href));
  const [gaming, select] = useState(
    window.location.hash === "#games" || (role === "game" && window.location.hash !== "#projects"),
  );
  const journey = useJourney(gaming);
  const finishIntro = journey.finish;
  const [overlay, show] = useState("");
  const [selection, setSelection] = useState({ serial: 0 });
  const close = () => show("");
  function applyRole(next) {
    const link = roleLink(window.location.href, next);
    if (link !== window.location.href) window.history.pushState(null, "", link);
    setRole(next);
    select(next === "game");
    setSelection((prev) => ({ serial: prev.serial + 1 }));
    close();
    requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
  }
  function go(id, item) {
    if (["guide", "arcade", "finder"].includes(id)) {
      show(id);
      return;
    }
    close();
    if (id === "projects" || id === "games") {
      select(id === "games");
      setSelection((prev) => ({ item, serial: prev.serial + 1 }));
    }
    if (window.location.hash !== "#" + id) window.history.pushState(null, "", "#" + id);
    requestAnimationFrame(() => {
      let el = document.getElementById(id);
      if (item && (id === "skills" || id === "experience")) {
        const value = id === "skills" ? item.title.en : item;
        const match = Array.from(el.querySelectorAll("details")).find(
          (d) => d.dataset.topic === value || d.dataset.role === value,
        );
        if (match) {
          match.open = true;
          el = match;
        }
      }
      el?.scrollIntoView();
    });
  }
  useEffect(() => {
    function shortcut(e) {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      if (document.querySelector("dialog[open]:not(.finder)")) return;
      finishIntro();
      show((v) => (v === "finder" ? "" : "finder"));
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [finishIntro]);
  useEffect(() => {
    function route() {
      const id = window.location.hash.slice(1);
      if (id === "games" || id === "projects") select(id === "games");
      if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }
    function restore() {
      const next = readRole(window.location.href);
      setRole(next);
      setSelection((prev) => ({ serial: prev.serial + 1 }));
      select(
        window.location.hash === "#games" ||
          (window.location.hash !== "#projects" && next === "game"),
      );
      show("");
    }
    route();
    window.addEventListener("hashchange", route);
    window.addEventListener("popstate", restore);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("popstate", restore);
    };
  }, []);
  return (
    <>
      <Header tr={tr} journey={journey} search={() => show("finder")} />
      {journey.intro && <Intro tr={tr} finish={journey.finish} />}
      <Toast tr={tr} id={journey.current} />
      <main data-role={role}>
        <Hero
          DownloadCV={DownloadCV}
          key={role}
          role={role}
          go={go}
          visit={journey.visit}
          tr={tr}
        />
        <Work
          key={selection.serial}
          role={role}
          chosen={selection.item}
          go={go}
          tr={tr}
          lang={language}
          gaming={gaming}
          select={select}
        />
        <Profile role={role} tr={tr} lang={language} />
      </main>
      <Contact tr={tr} />
      {overlay === "finder" && (
        <Finder
          role={role}
          applyRole={applyRole}
          tr={tr}
          lang={language}
          go={go}
          close={close}
          DownloadCV={DownloadCV}
        />
      )}
      {overlay === "arcade" && <Arcade tr={tr} close={close} visit={journey.visit} />}
      <Guide
        open={overlay === "guide"}
        close={close}
        go={go}
        DownloadCV={DownloadCV}
        visit={journey.visit}
        current={journey.current}
        tr={tr}
        lang={language}
      />
    </>
  );
}
