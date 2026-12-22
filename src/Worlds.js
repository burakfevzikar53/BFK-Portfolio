import React, { useEffect, useRef, useState } from "react";
import { LuSmartphone } from "react-icons/lu";
import { pulse, reduced, lowPower } from "./Intro";

import cardAce from "./images/games/showcase/face-a.webp";
import cardQueen from "./images/games/showcase/face-q.webp";
import cardKing from "./images/games/showcase/face-k.webp";
import cardBack from "./images/games/showcase/cloviz-back.webp";
export function Worlds({ mode }) {
  return (
    <div className={"worlds " + mode} aria-hidden="true">
      <div className="grid-world">
        <svg viewBox="0 0 640 680" preserveAspectRatio="none">
          {[
            "M-10 85H185L240 140H356L475 259H640",
            "M0 108H172L229 165H342L454 277H640",
            "M-5 600H180L265 515H354L435 434H630",
            "M-5 635H175L268 542H376L456 462H639",
            "M8 324H24L44 297V165L83 126",
            "M525 0V130L462 193V218",
          ].map((d, i) => (
            <g key={d}>
              <path d={d} />
              <path d={d} className="signal" style={{ animationDelay: -i * 0.61 + "s" }} />
            </g>
          ))}
          {[
            [185, 85],
            [356, 140],
            [342, 165],
            [265, 515],
            [376, 542],
            [44, 297],
            [525, 130],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4" />
          ))}
          <text x="90" y="65">
            socket.connect()
          </text>
          <text x="82" y="576">
            await response.json()
          </text>
        </svg>
      </div>
      <div className="game-world">
        {[cardBack, cardQueen, cardAce, cardKing].map((icon, i) => (
          <div key={icon} className={"pip pip" + i}>
            <span>
              <img src={icon} alt="" draggable="false" />
            </span>
          </div>
        ))}
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

export function Tilt({ tr, control }) {
  const [status, set] = useState("off");
  const timeout = useRef();
  const active = status === "waiting" || status === "on";
  useEffect(() => {
    if (!active) return;
    let base;
    function sample(e) {
      if (e.gamma == null || e.beta == null) return;
      if (!base) {
        base = e;
        clearTimeout(timeout.current);
        set("on");
      }
      const clamp = (x) => Math.min(1, Math.max(-1, x / 28));
      const angle = ((window.screen.orientation?.angle || 0) * Math.PI) / 180;
      const x = clamp(e.gamma - base.gamma),
        y = clamp(e.beta - base.beta);
      control.current.tilt = [
        x * Math.cos(angle) + y * Math.sin(angle),
        y * Math.cos(angle) - x * Math.sin(angle),
      ];
    }
    const state = control.current;
    timeout.current = setTimeout(() => set("unavailable"), 3600);
    window.addEventListener("deviceorientation", sample);
    return () => {
      clearTimeout(timeout.current);
      state.tilt = null;
      window.removeEventListener("deviceorientation", sample);
    };
  }, [active, control]);
  async function toggle() {
    if (active) {
      set("off");
      return;
    }
    try {
      const sensor = window.DeviceOrientationEvent;
      if (!sensor || !window.isSecureContext) {
        set("unavailable");
        return;
      }
      if (sensor.requestPermission && (await sensor.requestPermission()) !== "granted") {
        set("unavailable");
        return;
      }
      set("waiting");
      pulse();
    } catch {
      set("unavailable");
    }
  }
  if (!navigator.maxTouchPoints || reduced()) return null;
  const labels = tr
    ? { off: "Eğim", waiting: "Bekleniyor…", on: "Eğim açık", unavailable: "Sensör yok · Sürükle" }
    : { off: "Tilt", waiting: "Waiting…", on: "Tilt on", unavailable: "No sensor · Drag" };
  return (
    <button className="tilt" aria-pressed={active} onClick={toggle}>
      <LuSmartphone />
      {labels[status]}
    </button>
  );
}

export function useWorlds(visit, select, initialAngle = 0) {
  const control = useRef({ tilt: null, angle: initialAngle, pitch: 0 });
  const [mode, setMode] = useState("");
  const [stars, setStars] = useState(false);
  const taps = useRef([]);
  const timers = useRef({});
  useEffect(() => {
    const refs = timers.current;
    const cancel = () => {
      clearTimeout(refs.zoom);
      clearTimeout(refs.clear);
      setMode("");
    };
    window.addEventListener("hashchange", cancel);
    return () => {
      window.removeEventListener("hashchange", cancel);
      Object.values(refs).forEach(clearTimeout);
    };
  }, []);
  function enter(e, gaming) {
    if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || e.button !== 0) return;
    pulse();
    select(gaming);
    if (reduced() || lowPower) return;
    e.preventDefault();
    setMode((gaming ? "gaming" : "engineering") + " zoom");
    const refs = timers.current;
    clearTimeout(refs.zoom);
    clearTimeout(refs.clear);
    refs.zoom = setTimeout(() => {
      const hash = gaming ? "#games" : "#projects";
      if (window.location.hash !== hash) window.history.pushState(null, "", hash);
      document.getElementById("work").scrollIntoView({ behavior: "instant" });
      document.querySelector('.switch [aria-pressed="true"]')?.focus({ preventScroll: true });
      setMode(gaming ? "gaming arrival" : "engineering arrival");
      refs.clear = setTimeout(() => setMode(""), 480);
    }, 450);
  }
  function tap() {
    const now = performance.now();
    taps.current = taps.current.filter((t) => now - t < 1200).concat(now);
    if (taps.current.length >= 3) {
      taps.current = [];
      setStars((x) => !x);
      visit("secret");
      return true;
    }
  }
  return { mode, control, enter, tap, stars };
}
