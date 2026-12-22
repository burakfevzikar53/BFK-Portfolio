import React, { useEffect, useRef } from "react";

export const lowPower =
  navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 4;
export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export function pulse() {
  if (!reduced() && navigator.userActivation?.isActive && navigator.maxTouchPoints)
    navigator.vibrate?.(12);
}

function smooth(x) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}

// Sample the same vector outlines used by the header, then move each point
// onto the two halves of the core as it comes into view.
function particles(width, height, box) {
  const mask = document.createElement("canvas");
  mask.width = 344;
  mask.height = 128;
  const pen = mask.getContext("2d");
  pen.scale(4, 4);
  pen.translate(6, 2);
  pen.transform(1, 0, -0.194, 1, 0, 0);
  document
    .querySelectorAll(".brand path")
    .forEach((path) => pen.fill(new Path2D(path.getAttribute("d")), "evenodd"));
  pen.beginPath();
  pen.arc(80, 24.5, 3.6, 0, Math.PI * 2);
  pen.fill();
  const pixels = pen.getImageData(0, 0, 344, 128).data,
    dots = [];
  const scale = Math.min((0.78 * width) / 344, 1.24),
    spacing = lowPower ? 4 : 2.6;
  for (let y = 0; y < 128; y += spacing)
    for (let x = 0; x < 344; x += spacing) {
      if (!pixels[4 * (Math.floor(y) * 344 + Math.floor(x)) + 3]) continue;
      const a = Math.random() * Math.PI * 2,
        r = Math.sqrt(Math.random()) * 0.4;
      const X = r * Math.cos(a);
      const Y = r * Math.sin(a);
      dots.push([
        Math.random() * width,
        Math.random() * height,
        width / 2 + (x - 172) * scale,
        height / 2 + (y - 64) * scale,
        box.left + box.width * (0.5 + X),
        box.top + box.height * (0.5 + Y),
        Math.random() * 0.09,
        Math.max(1.5, spacing * scale * 0.92),
      ]);
    }
  return dots;
}

export default function Intro({ tr, finish }) {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    const c = el.getContext("2d");
    if (!c) {
      finish();
      return;
    }
    const w = el.clientWidth,
      h = el.clientHeight,
      dpr = Math.min(lowPower ? 1 : 1.5, devicePixelRatio);
    el.width = w * dpr;
    el.height = h * dpr;
    c.scale(dpr, dpr);
    const dots = particles(w, h, document.querySelector(".art").getBoundingClientRect());
    const gradient = c.createLinearGradient(w * 0.16, 0, w * 0.84, 0);
    ["#409eff", "#adeeff", "#fcfaff", "#c6abff", "#9855ff"].forEach((color, i) =>
      gradient.addColorStop(i / 4, color),
    );
    let frame;
    let start;
    function render(now) {
      if (start === undefined) start = now;
      const t = (now - start) / 2080;
      el.parentNode.style.opacity = String(1 - smooth((t - 0.78) / 0.22));
      if (t >= 1) {
        finish();
        return;
      }
      c.clearRect(0, 0, w, h);
      c.fillStyle = gradient;
      for (const [sx, sy, x, y, dx, dy, delay, size] of dots) {
        const a = smooth((t - delay) / 0.25),
          b = smooth((t - 0.46 - delay) / 0.345);
        c.fillRect(
          sx + (x - sx) * a + (dx - x) * b,
          sy + (y - sy) * a + (dy - y) * b + Math.sin(b * Math.PI) * Math.cos(sx) * h * 0.1,
          size,
          size,
        );
      }
      frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
    const timeout = setTimeout(finish, 2300);
    const skip = (e) => {
      if (["Escape", "Enter", "Tab", " "].includes(e.key)) finish();
    };
    window.addEventListener("keydown", skip);
    window.addEventListener("wheel", finish, { passive: true });
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("wheel", finish);
    };
  }, [finish]);
  return (
    <div className="intro" onClick={finish}>
      <canvas aria-hidden="true" ref={canvas} />
      <button>{tr ? "Atla" : "Skip"} →</button>
    </div>
  );
}
