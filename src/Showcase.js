import React, { useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight, LuRotateCcw } from "react-icons/lu";
import { GiCastle, GiFactory, GiSoccerBall } from "react-icons/gi";

import { pulse } from "./Intro";
import bloom from "./images/games/site-bloom-logo-sm.webp";

export function useSwipe(move) {
  const origin = useRef(null);
  return {
    onPointerDown(e) {
      if (!e.isPrimary || e.button !== 0 || e.target.closest("input,a,button")) return;
      e.stopPropagation();
      origin.current = [e.clientX, e.clientY];
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerUp(e) {
      if (!origin.current || !e.isPrimary) return;
      const dx = e.clientX - origin.current[0],
        dy = e.clientY - origin.current[1];
      origin.current = null;
      if (Math.abs(dx) > 38 && Math.abs(dx) > 1.35 * Math.abs(dy)) move(dx < 0 ? 1 : -1);
    },
    onPointerCancel() {
      origin.current = null;
    },
  };
}

export function Pager({ tr, index, total, move, screen = false }) {
  const label = screen ? (tr ? "görsel" : "image") : tr ? "proje" : "project";
  return (
    <div className="pager">
      <button aria-label={(tr ? "Önceki " : "Previous ") + label} onClick={() => move(-1)}>
        <LuArrowLeft />
      </button>
      <span aria-live="polite">
        {String(index + 1).padStart(2, "0")} <i /> {String(total).padStart(2, "0")}
      </span>
      <button aria-label={(tr ? "Sonraki " : "Next ") + label} onClick={() => move(1)}>
        <LuArrowRight />
      </button>
    </div>
  );
}

export function Phone({ tr, shots, descriptions, index, set }) {
  const [angle, rotate] = useState(-18);
  function change(delta) {
    set((i) => (i + delta + shots.length) % shots.length);
    if (Math.abs(angle) > 65) rotate(0);
    pulse();
  }
  const swipe = useSwipe(change);
  return (
    <div className="phone-demo">
      <div className="phone-scene" {...swipe}>
        <div className="device" style={{ "--yaw": angle + "deg" }}>
          {Array.from({ length: 12 }, (_, i) => (
            <div className="rim" key={i} style={{ transform: "translateZ(" + (i - 6) + "px)" }} />
          ))}
          <div className="phone-back">
            <i />
            <img loading="lazy" src={bloom} alt="Bloom Games" />
          </div>
          <div className="display">
            <div className="shots" style={{ transform: "translateX(-" + index * 100 + "%)" }}>
              {shots.map((shot, i) => (
                <img
                  draggable="false"
                  loading="lazy"
                  key={shot}
                  src={shot}
                  aria-hidden={index !== i}
                  alt={"Cloviz · " + descriptions[i][1]}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="spin">
        <LuRotateCcw />
        <input
          type="range"
          min="-180"
          max="180"
          value={angle}
          aria-label={tr ? "Telefonu döndür" : "Rotate phone"}
          onChange={(e) => rotate(Number(e.target.value))}
        />
        <button onClick={() => rotate(0)} aria-label={tr ? "Öne döndür" : "Face forward"}>
          {angle}°
        </button>
      </div>
      <Pager screen tr={tr} index={index} total={shots.length} move={change} />
    </div>
  );
}

export function GameArt({ index, game, tr }) {
  const Icon = [GiCastle, GiFactory, GiSoccerBall][index - 2];
  return (
    <div className="game-art">
      <Icon />
      <small>
        {game.stats ? (tr ? "25 boss savaşı" : "25 boss fights") : tr ? "Prototip" : "Prototype"}
      </small>
    </div>
  );
}
