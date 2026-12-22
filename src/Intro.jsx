import React, { useEffect } from "react";
import { LuArrowRight } from "react-icons/lu";
import BrandGlyph from "./BrandGlyph";

export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export function pulse() {
  if (!reduced() && navigator.userActivation?.isActive && navigator.maxTouchPoints)
    navigator.vibrate?.(12);
}

// Interleaved rows of dots assemble into the same vector mark used by the header.
// Only the wrapper transforms and opacity change during playback.
function IntroLogo() {
  return (
    <div className="intro-logo" aria-hidden="true">
      {["north", "east", "south", "west", "solid"].map((layer) => (
        <div key={layer} className={"intro-layer " + layer}>
          <svg viewBox="0 0 86 32">
            <defs>
              <linearGradient id={"ink-" + layer} gradientUnits="userSpaceOnUse" x2="76">
                <stop stopColor="#56afff" />
                <stop offset=".46" stopColor="#e2f5ff" />
                <stop offset="1" stopColor="#bf8aff" />
              </linearGradient>
            </defs>
            <BrandGlyph fill={"url(#ink-" + layer + ")"} />
          </svg>
        </div>
      ))}
    </div>
  );
}

export default function Intro({ tr, finish }) {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      finish();
      return;
    }
    const timeout = setTimeout(finish, 1900);
    const skip = (e) => {
      if (["Escape", "Enter", "Tab", " "].includes(e.key)) finish();
    };
    motion.addEventListener("change", finish);
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", finish, { passive: true });
    return () => {
      clearTimeout(timeout);
      motion.removeEventListener("change", finish);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", finish);
    };
  }, [finish]);
  return (
    <div
      className="intro"
      onClick={finish}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) finish();
      }}
    >
      <IntroLogo />
      <button>
        {tr ? "Atla" : "Skip"} <LuArrowRight aria-hidden="true" />
      </button>
    </div>
  );
}
