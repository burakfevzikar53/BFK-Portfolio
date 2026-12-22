import React, { useEffect, useRef, useState } from "react";
import { LuDownload, LuPlay, LuPause, LuX, LuShare2, LuShield, LuTrophy } from "react-icons/lu";
import core from "./images/dual-core.webp";
import { newRound, advance, drawArena } from "./defender";

const key = "bfk.defender.best";
function bestScore() {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}
function scoreCard(arena, state, tr) {
  const c = document.createElement("canvas");
  c.width = c.height = 1080;
  const g = c.getContext("2d");
  g.fillStyle = "#070a19";
  g.fillRect(0, 0, 1080, 1080);
  g.drawImage(arena, 180, 124, 720, 720);
  g.textAlign = "center";
  g.fillStyle = "#a49dff";
  g.font = "bold 35px Arial";
  g.fillText("BFK   /   CORE DEFENDER", 540, 99);
  g.fillStyle = "white";
  g.font = "bold 76px Arial";
  g.fillText(state.score + (tr ? " PUAN" : " POINTS"), 540, 905);
  g.fillStyle = "#a3cfff";
  g.font = "30px Arial";
  g.fillText(Math.floor(state.time) + " s    ·    burakfevzikar.com", 540, 992);
  return new Promise((resolve) => c.toBlob(resolve, "image/png"));
}
export default function Arcade({ tr, close, visit }) {
  const modal = useRef(),
    canvas = useRef(),
    image = useRef(),
    round = useRef(newRound()),
    keys = useRef(new Set());
  const [phase, set] = useState("ready"),
    [best, save] = useState(bestScore),
    [error, fail] = useState(false);
  const [hud, update] = useState({ seconds: 30, score: 0, hp: 5 });
  const active = phase === "play",
    done = phase === "end",
    paused = phase === "pause";
  useEffect(() => {
    const el = modal.current;
    el.showModal();
    const pause = () => {
      keys.current.clear();
      set((v) => (v === "play" ? "pause" : v));
    };
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    return () => {
      el.close();
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
    };
  }, []);
  useEffect(() => {
    const s = round.current,
      held = keys.current;
    held.clear();
    if (!active) {
      drawArena(canvas.current, s, image.current);
      return;
    }
    let frame, last;
    function tick(now) {
      const dt = last === undefined ? 0 : Math.min(0.15, (now - last) / 1000);
      last = now;
      const turn = Number(held.has("ArrowRight")) - Number(held.has("ArrowLeft"));
      const mark = Math.ceil(30 - s.time),
        hp = s.hp,
        score = s.score;
      advance(s, dt, turn);
      drawArena(canvas.current, s, image.current);
      const seconds = Math.ceil(30 - s.time);
      if (mark !== seconds || score !== s.score || hp !== s.hp)
        update({ seconds, score: s.score, hp: s.hp });
      if (!s.hp || seconds === 0) {
        const record = Math.max(s.score, bestScore());
        save(record);
        try {
          localStorage.setItem(key, String(record));
        } catch {}
        if (s.hp) visit("defender");
        set("end");
        return;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, visit]);
  function play() {
    if (!paused) {
      round.current = newRound();
      update({ seconds: 30, score: 0, hp: 5 });
      fail(false);
    }
    set("play");
    canvas.current.focus({ preventScroll: true });
  }
  function aim(e) {
    if (!active || !e.isPrimary) return;
    const b = canvas.current.getBoundingClientRect();
    const x = e.clientX - b.left - b.width / 2,
      y = e.clientY - b.top - b.height / 2;
    if (Math.hypot(x, y) > b.width * 0.04) round.current.angle = Math.atan2(y, x);
  }
  async function share(native) {
    try {
      const blob = await scoreCard(canvas.current, round.current, tr);
      const file = new File([blob], "BFK-Core-Defender.png", { type: "image/png" });
      if (native && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "Core Defender" });
        return;
      }
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    } catch (e) {
      if (e.name !== "AbortError") fail(true);
    }
  }
  const instructions = tr
    ? "Turuncu parçaları kalkanla durdur. Yöne dokun, fareyi hareket ettir veya ← → tuşlarını kullan."
    : "Block orange shards. Tap a direction, move the pointer or use ← →.";
  return (
    <dialog
      ref={modal}
      className="arcade pop"
      aria-label="Core Defender"
      onCancel={close}
      onKeyDown={(e) => {
        if (active && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          keys.current.add(e.key);
        }
        if (e.code === "Space" && e.target === canvas.current) {
          e.preventDefault();
          if (active) set("pause");
        }
      }}
      onKeyUp={(e) => keys.current.delete(e.key)}
    >
      <div className="game-box">
        <img
          hidden
          ref={image}
          src={core}
          onLoad={() => drawArena(canvas.current, round.current, image.current)}
          alt=""
        />
        <div className="game-head">
          <LuShield /> <b>Core Defender</b>
          {active && (
            <button
              className="round"
              aria-label={tr ? "Duraklat" : "Pause"}
              onClick={() => set("pause")}
            >
              <LuPause />
            </button>
          )}
          <button className="round" aria-label={tr ? "Kapat" : "Close"} onClick={close}>
            <LuX />
          </button>
        </div>
        <div className="hud">
          <span>
            {tr ? "Puan" : "Score"} <b>{hud.score}</b>
          </span>
          <strong>00:{String(hud.seconds).padStart(2, "0")}</strong>
          <div aria-label={(tr ? "Can " : "Lives ") + hud.hp}>
            {[1, 2, 3, 4, 5].map((i) => (
              <i className={i <= hud.hp ? "live" : ""} key={i} />
            ))}
          </div>
        </div>
        <canvas
          width="960"
          height="960"
          ref={canvas}
          tabIndex={0}
          aria-label={instructions}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            aim(e);
          }}
          onPointerMove={aim}
        />
        <div className="game-foot">
          {done ? (
            <h3>
              {hud.hp
                ? tr
                  ? "Çekirdek korundu!"
                  : "Core defended!"
                : tr
                  ? "Çekirdek düştü"
                  : "Core lost"}{" "}
              · {hud.score}
            </h3>
          ) : (
            <p>{paused ? (tr ? "Oyun duraklatıldı" : "Game paused") : instructions}</p>
          )}
          {!active && (
            <div className="game-buttons">
              <button onClick={play}>
                <LuPlay />
                {paused
                  ? tr
                    ? "Devam"
                    : "Resume"
                  : done
                    ? tr
                      ? "Tekrar oyna"
                      : "Play again"
                    : tr
                      ? "Başla · 30 sn"
                      : "Play · 30 s"}
              </button>
              {done ? (
                <button onClick={() => share(false)}>
                  <LuDownload />
                  {tr ? "Skor kartı" : "Score card"}
                </button>
              ) : null}
              {done && navigator.share && (
                <button aria-label={tr ? "Paylaş" : "Share"} onClick={() => share(true)}>
                  <LuShare2 />
                </button>
              )}
            </div>
          )}
          <small>
            <LuTrophy /> {tr ? "En iyi" : "Best"} · {best}{" "}
            {done && hud.hp && (tr ? " · Çekirdek savunucusu" : " · Core Defender")}
          </small>
          {error && <small>{tr ? "Kart paylaşılamadı." : "Could not share the card."}</small>}
        </div>
      </div>
    </dialog>
  );
}
