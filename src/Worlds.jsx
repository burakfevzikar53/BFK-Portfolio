import React, { useEffect, useRef } from "react";
import cardAce from "./images/games/showcase/face-a.webp";
import cardQueen from "./images/games/showcase/face-q.webp";
import cardKing from "./images/games/showcase/face-k.webp";
import cardBack from "./images/games/showcase/cloviz-back.webp";
export function Worlds() {
  return (
    <div className="worlds" aria-hidden="true">
      <div className="grid-world">
        <svg viewBox="0 0 640 680" preserveAspectRatio="none">
          {[
            "M-10 46H185L240 101H356L475 220H640",
            "M0 68H172L229 125H342L454 237H640",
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
            [185, 46],
            [356, 101],
            [342, 125],
            [265, 515],
            [376, 542],
            [44, 297],
            [525, 130],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="1"
              vectorEffect="non-scaling-stroke"
              stroke="currentColor"
              strokeWidth="5"
            />
          ))}
        </svg>
        <code>socket.connect()</code>
        <code>await response.json()</code>
      </div>
      <div className="game-world">
        {[cardBack, cardQueen, cardAce, cardKing].map((icon, i) => (
          <div key={icon} className={"pip pip" + i}>
            <span>
              <img src={icon} loading="lazy" alt="" draggable="false" />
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

// Static landscape drawn at display resolution. No per-frame particle loop.
function landscape(canvas) {
  if (!canvas.clientWidth || !canvas.clientHeight) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    scale = Math.min(2, window.devicePixelRatio);
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.scale(scale, scale);
  let seed = 392;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const hue = ctx.createLinearGradient(0, 0, w, 0);
  hue.addColorStop(0, "#318aff");
  hue.addColorStop(0.35, "#4b91ff");
  hue.addColorStop(0.6, "#8761ff");
  hue.addColorStop(1, "#bc64ff");
  ctx.strokeStyle = hue;
  ctx.fillStyle = hue;
  for (let i = 0; i < (w * h) / 1650; i++) {
    const x = random() * w,
      y = random() * h,
      size = random() ** 5 * 1.45 + 0.35;
    ctx.globalAlpha = random() * 0.77 + 0.12;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let j = 0; j < 58; j++) {
    const z = j / 57;
    ctx.lineWidth = 0.65;
    ctx.globalAlpha = (1 - z ** 0.48) * 0.49 + 0.028;
    ctx.beginPath();
    for (let px = 0; px <= w + 3; px += 3) {
      const x = px / w;
      const wave =
        Math.sin(x * 16 + z * 5 - 0.7) * 0.041 +
        Math.cos(x * 8 - z * 4) * 0.048 +
        Math.sin(x * 24 - z * 3) * 0.013;
      const y =
        0.756 + 0.17 * Math.sin(x * Math.PI) + z * 0.19 - wave * (0.7 + 0.3 * Math.cos(x * 6));
      ctx.lineTo(px, y * h);
      if ((px + 3 * j) % 39 === 0 && j % 2 === 0) ctx.fillRect(px - 1, y * h - 1, 1.85, 1.85);
    }
    ctx.stroke();
  }
}

export function Sky() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    let frame;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => landscape(canvas));
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return <canvas className="sky" ref={ref} aria-hidden="true" />;
}
