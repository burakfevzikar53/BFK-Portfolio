import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  LuSearch,
  LuX,
  LuArrowUpRight,
  LuBriefcaseBusiness,
  LuCodeXml,
  LuTrophy,
  LuMail,
  LuGamepad2,
  LuMessagesSquare,
  LuLayers,
  LuDownload,
} from "react-icons/lu";
import { FaLinkedinIn } from "react-icons/fa";
import portrait from "./images/15.jpeg";
import RolePicker from "./RolePicker";
import { roles, roleJobs, featured } from "./roles";
import { directory, findEntries } from "./directory";
import { getExperience } from "./portfolio";

const icons = {
  skills: LuCodeXml,
  experience: LuBriefcaseBusiness,
  projects: LuLayers,
  games: LuGamepad2,
  arcade: LuGamepad2,
  contact: LuMail,
  achievements: LuTrophy,
  guide: LuMessagesSquare,
  cv: LuDownload,
};
export default function Finder({ tr, lang, go, close, DownloadCV, role, applyRole }) {
  const [choice, chooseRole] = useState(role);
  const info = roles[choice];
  const main = featured(choice);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const panel = useRef(null);
  const rows = useMemo(() => directory(lang), [lang]);
  const searching = !!query.trim();
  const results = searching ? findEntries(rows, query) : rows.slice(0, 8);
  useEffect(() => {
    const el = panel.current;
    el.showModal();
    if (!window.matchMedia("(pointer:coarse)").matches) el.querySelector("input").focus();
    else el.focus();
    return () => el.close();
  }, []);
  function choose(entry) {
    if (!entry) return;
    if (entry.id === "cv") {
      panel.current.querySelector(".cv").click();
      return;
    }
    go(entry.id, entry.item);
  }
  function keys(e) {
    if (e.key === "Enter") choose(results[index]);
    if (!results.length || !["ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length;
    setIndex(next);
    panel.current.querySelectorAll(".find-row")[next].scrollIntoView({ block: "nearest" });
  }
  const title = tr ? "30 saniyede Burak" : "Burak in 30 seconds";
  return (
    <dialog
      className="finder pop"
      aria-label={title}
      ref={panel}
      onCancel={close}
      onClick={(e) => {
        if (e.target === panel.current) close();
      }}
    >
      <div className="find-inner">
        <div className="find-head">
          <LuSearch />
          <input
            type="search"
            placeholder={
              tr ? "Proje, teknoloji veya deneyim ara" : "Search work, skills or experience"
            }
            aria-label={tr ? "Portfolyoda ara" : "Search portfolio"}
            value={query}
            onKeyDown={keys}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
              panel.current.querySelector(".find-body").scrollTop = 0;
            }}
          />
          <button className="round" onClick={close} aria-label={tr ? "Kapat" : "Close"}>
            <LuX />
          </button>
        </div>
        <div className="find-body">
          {!searching && (
            <>
              {" "}
              <RolePicker
                role={choice}
                choose={chooseRole}
                apply={() => applyRole(choice)}
                tr={tr}
                lang={lang}
              />{" "}
              <section className="brief">
                <div className="brief-head">
                  <img src={portrait} alt="" />
                  <div>
                    <div className="kicker">{title}</div>
                    <h2>Burak Fevzi Kar</h2>
                    <small>{tr ? "Yazılım Mühendisi" : "Software Engineer"} · İstanbul</small>
                  </div>
                </div>
                {roleJobs(getExperience(!tr), choice)
                  .slice(0, 2)
                  .map((e) => (
                    <button className="job" key={e.title} onClick={() => go("experience", e.title)}>
                      <b>{e.title}</b>
                      <small>{e.date}</small>
                      <span>{e.role}</span>
                    </button>
                  ))}
                <p>
                  {info.summary?.[lang] ||
                    (tr
                      ? "25M+ müşteriye hizmet veren TOBi’de sohbet ve sesli yanıt geliştiriyorum. E2E test aracımla regresyon testleri yaklaşık 4 kat hızlandı."
                      : "I build chat and voice features for TOBi, which serves 25M+ customers. My E2E tool made regression runs about four times faster.")}
                </p>
                <div className="chips">
                  {info.skills.map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setQuery(t);
                        setIndex(0);
                        panel.current.querySelector("input").focus();
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                {choice !== "general" && (
                  <button
                    className="role-focus"
                    onClick={() => go(choice === "game" ? "games" : "projects", main)}
                  >
                    {main.name[lang] || main.name} <LuArrowUpRight />
                  </button>
                )}
                <button className="recognition" onClick={() => go("achievements")}>
                  <LuTrophy />{" "}
                  {tr
                    ? "TOBi ekip ödülleri · Martech ve Contact Center World"
                    : "TOBi team awards · Martech and Contact Center World"}
                </button>
              </section>
            </>
          )}
          <div className="find-label" role="status">
            {searching
              ? results.length + (tr ? " sonuç" : " results")
              : tr
                ? "Hızlı erişim"
                : "Quick access"}
          </div>
          <div className={"find-results" + (searching ? " filtered" : "")}>
            {results.map((entry, i) => {
              const Icon = icons[entry.id];
              return (
                <button
                  key={entry.id + i}
                  className={"find-row" + (i === index ? " current" : "")}
                  onClick={() => choose(entry)}
                >
                  <Icon />
                  <span>
                    {entry.title}
                    {searching && <small>{entry.detail}</small>}
                  </span>
                  <LuArrowUpRight />
                </button>
              );
            })}
          </div>
          {!results.length && (
            <p>
              {tr
                ? "Eşleşme yok. Java, TOBi veya Unity ile dene."
                : "No matches. Try Java, TOBi or Unity."}
            </p>
          )}
        </div>
        <div className="find-foot">
          <a
            href="https://www.linkedin.com/in/burak-fevzi-kar-2903b3201/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedinIn /> LinkedIn
          </a>
          <button onClick={() => go("contact")}>
            <LuMail />
            {tr ? "İletişim" : "Contact"}
          </button>
          <DownloadCV tr={tr} />
        </div>
      </div>
    </dialog>
  );
}
