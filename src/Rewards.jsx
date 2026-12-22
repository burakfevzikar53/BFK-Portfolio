import React, { useState, useRef, useEffect, useCallback } from "react";
import { LuTrophy, LuX, LuLock, LuCheck, LuRotateCcw } from "react-icons/lu";
import { pulse, reduced } from "./Intro";

const cache = "bfk.explore.v1";
const badges = {
  home: ["First Contact", "İlk temas", "Visit the portfolio", "Portfolyoyu ziyaret et"],
  projects: ["Engineer", "Mühendis", "Explore engineering work", "Mühendislik projelerini incele"],
  games: ["Gamer", "Oyuncu", "Explore the games", "Oyunlara göz at"],
  ask: ["Curious Mind", "Meraklı", "Ask the assistant a question", "Asistana soru sor"],
  all: [
    "Completionist",
    "Kâşif",
    "Visit both worlds, About, Experience and Contact",
    "İki dünyayı, Hakkımda, Deneyim ve İletişim bölümlerini gez",
  ],
  defender: [
    "Core Defender",
    "Çekirdek savunucusu",
    "Survive a 30-second round",
    "30 saniye boyunca çekirdeği koru",
  ],
  secret: [
    "Secret Hunter",
    "Sır avcısı",
    "Hint: tap the profile photo three times",
    "İpucu: Profil fotoğrafına art arda üç kez dokun",
  ],
};
function read() {
  try {
    const data = JSON.parse(localStorage.getItem(cache));
    if (Array.isArray(data)) return data;
  } catch {}
  return [];
}
export function useJourney(gaming) {
  const [intro, setIntro] = useState(
    () =>
      !read().includes("home") &&
      !reduced() &&
      ["", "#home"].includes(window.location.hash) &&
      window.scrollY < 10,
  );
  const finish = useCallback(() => setIntro(false), []);
  const [seen, setSeen] = useState(read);
  const [queue, setQueue] = useState([]);
  const history = useRef(seen);
  const visit = useCallback((id) => {
    if (history.current.includes(id)) return;
    const next = [...history.current, id];
    if (
      !next.includes("all") &&
      ["projects", "games", "about", "experience", "contact"].every((key) => next.includes(key))
    )
      next.push("all");
    const unlocked = next.slice(history.current.length).filter((key) => badges[key]);
    history.current = next;
    setSeen(next);
    if (unlocked.length) setQueue((q) => [...q, ...unlocked]);
    try {
      localStorage.setItem(cache, JSON.stringify(next));
    } catch {}
  }, []);
  useEffect(() => {
    if (!intro) visit("home");
  }, [intro, visit]);
  useEffect(() => {
    const timers = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          clearTimeout(timers.get(target));
          if (isIntersecting)
            timers.set(
              target,
              setTimeout(() => visit(target.id || (gaming ? "games" : "projects")), 420),
            );
        }
      },
      { rootMargin: "-12% 0px -12% 0px" },
    );
    document.querySelectorAll(".collection,#about,#experience,#contact").forEach((el) => {
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [gaming, visit]);
  const current = queue[0];
  useEffect(() => {
    if (!current) return;
    if (current !== "home") pulse();
    const timer = setTimeout(() => setQueue((q) => q.slice(1)), 2600);
    return () => clearTimeout(timer);
  }, [current]);
  return {
    intro,
    finish,
    seen,
    visit,
    current,
    replay: () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      setIntro(true);
    },
  };
}

export function Toast({ tr, id }) {
  if (!id) return null;
  return (
    <div key={id} role="status" className="reward-toast">
      <LuTrophy />
      <div>
        <small>{tr ? "Başarım açıldı" : "Achievement unlocked"}</small>
        <b>{badges[id][tr ? 1 : 0]}</b>
      </div>
    </div>
  );
}

export function Trophy({ tr, journey }) {
  const ref = useRef(null);
  const total = Object.keys(badges).length;
  const count = Object.keys(badges).filter((id) => journey.seen.includes(id)).length;
  const name = tr ? "Başarımlar" : "Achievements";
  return (
    <>
      <button
        className="trophy"
        aria-haspopup="dialog"
        aria-label={name + " " + count + "/" + total}
        onClick={() => ref.current.showModal()}
      >
        <LuTrophy />
        <i />
      </button>
      <dialog
        className="badges"
        ref={ref}
        aria-label={name}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div>
          <div className="badge-head">
            <LuTrophy />
            <b>{name}</b>
            <span>
              {count} / {total}
            </span>
            <button aria-label={tr ? "Kapat" : "Close"} onClick={() => ref.current.close()}>
              <LuX />
            </button>
          </div>
          <progress value={count} max={total} />
          {Object.entries(badges).map(([key, info]) => {
            const done = journey.seen.includes(key);
            return (
              <div className={"badge-row " + (done ? "earned" : "")} key={key}>
                {done ? <LuCheck /> : <LuLock />}
                <div>
                  <b>{info[tr ? 1 : 0]}</b>
                  <small>
                    {key === "secret" && done
                      ? tr
                        ? "Yıldız modunu keşfettin"
                        : "You found star mode"
                      : info[tr ? 3 : 2]}
                  </small>
                </div>
              </div>
            );
          })}
          {!reduced() && (
            <button
              className="replay"
              onClick={() => {
                ref.current.close();
                journey.replay();
              }}
            >
              <LuRotateCcw />
              {tr ? "Açılışı tekrar izle" : "Replay intro"}
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
