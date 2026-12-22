import { roles } from "./roles";
import coreImage from "./images/dual-core.webp";
import { Tilt, Worlds, useWorlds } from "./Worlds";
import React, { useEffect, useRef, useState } from "react";
import { LuRotate3D, LuCodeXml, LuGamepad2, LuArrowRight, LuArrowDown } from "react-icons/lu";
import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export function Socials() {
  return (
    <div className="socials">
      <a
        href="https://github.com/burakfevzikar53"
        aria-label="GitHub"
        target="_blank"
        rel="noreferrer"
      >
        <FaGithub />
      </a>
      <a
        href="https://www.linkedin.com/in/burak-fevzi-kar-2903b3201/"
        aria-label="LinkedIn"
        target="_blank"
        rel="noreferrer"
      >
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

// Static landscape drawn at display resolution. No per-frame particle loop.
function landscape(canvas) {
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
  const mobile = w < 760;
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
        (mobile ? 0.84 : 0.756) +
        0.17 * Math.sin(x * Math.PI) +
        z * 0.19 -
        wave * (0.7 + 0.3 * Math.cos(x * 6));
      ctx.lineTo(px, y * h);
      if ((px + 3 * j) % 39 === 0 && j % 2 === 0) ctx.fillRect(px - 1, y * h - 1, 1.85, 1.85);
    }
    ctx.stroke();
  }
}

export default function Hero({ tr, select, visit, go, role }) {
  const info = roles[role],
    lang = tr ? "tr" : "en";
  const { mode, control, enter, tap, stars } = useWorlds(visit, select, info.angle);
  const [available, ready] = useState(false);
  const [hover, focus] = useState("");
  const active = mode || hover;
  const touch = useRef(null);
  const pending = useRef({});
  const [target, setTarget] = useState("");
  useEffect(() => {
    const refs = pending.current;
    function cancel() {
      clearTimeout(refs.hold);
      clearTimeout(refs.jump);
      touch.current = null;
    }
    window.addEventListener("blur", cancel);
    window.addEventListener("scroll", cancel);
    return () => {
      cancel();
      window.removeEventListener("blur", cancel);
      window.removeEventListener("scroll", cancel);
    };
  }, []);
  function hit(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = 1 - ((e.clientY - rect.top) / rect.height) * 2;
    return control.current.pick ? control.current.pick(x, y) : x < 0 ? "projects" : "games";
  }
  function begin(e) {
    if (!e.isPrimary || e.button !== 0) return;
    const refs = pending.current;
    clearTimeout(refs.jump);
    clearTimeout(refs.hold);
    touch.current = { x: e.clientX, y: e.clientY, id: hit(e) };
    setTarget("");
    if (touch.current.id)
      refs.hold = setTimeout(() => {
        touch.current = null;
        go("arcade");
      }, 620);
  }
  function abort() {
    clearTimeout(pending.current.hold);
    touch.current = null;
    setTarget("");
  }
  function move(e) {
    const start = touch.current;
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 7) abort();
    if (!e.buttons && e.pointerType === "mouse") setTarget(hit(e) || "");
  }
  function release(e) {
    const start = touch.current;
    abort();
    if (!start?.id || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 7) return;
    // Leave a short window for the hidden three-tap achievement.
    if (!tap())
      pending.current.jump = setTimeout(() => {
        if (!document.querySelector("dialog[open]")) go(start.id);
      }, 310);
  }
  const flipTouch = useRef(false);
  function flip() {
    rotate(Math.PI, true);
  }
  const hero = useRef(null),
    background = useRef(null),
    core = useRef(null),
    metal = useRef(null);
  useEffect(() => {
    const node = background.current;
    const observer = new ResizeObserver(() => landscape(node));
    observer.observe(node);
    let disposed = false,
      clear;
    const image = core.current;
    Promise.all([import("./Sculpture"), image.decode()])
      .then(([{ mountSculpture }]) => {
        if (!disposed) {
          clear = mountSculpture(metal.current, hero.current, control.current, image);
          ready(!!clear);
        }
      })
      .catch(() => {
        /* A local still remains visible when WebGL is unavailable. */
      });
    return () => {
      disposed = true;
      observer.disconnect();
      clear?.();
    };
  }, [control]);
  function rotate(delta, reset = false) {
    if (reset) control.current.pitch = 0;
    control.current.angle += delta;
    if (control.current.refresh) control.current.refresh();
  }
  const sides = [
    {
      icon: <LuCodeXml />,
      label: tr ? "Mühendislik" : "Engineering",
      first: tr ? "Yazılım" : "Software",
      second: tr ? "Mühendisi" : "Engineer",
      text: tr
        ? "Vodafone’da milyonlara ulaşan TOBi’yi ve yapay zekâ araçlarını geliştiriyorum."
        : "I build systems that serve millions at Vodafone and AI tools for developers.",
      button: tr ? "Projeleri gör" : "Explore projects",
    },
    {
      icon: <LuGamepad2 />,
      label: tr ? "Oyun" : "Gaming",
      first: tr ? "Oyun" : "Game",
      second: tr ? "Geliştirici" : "Developer",
      text: tr
        ? "Bloom Games’te mobil oyunlar tasarlıyor, geliştiriyor ve yayımlıyorum."
        : "I make mobile games at Bloom Games, from the first prototype to launch.",
      button: tr ? "Oyunları gör" : "Explore games",
    },
  ];
  if (info.headline) {
    sides[0].first = info.headline[lang];
    if (role !== "ai") sides[0].second = tr ? "Geliştirici" : "Developer";
    sides[0].text = info.hero[lang];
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
    sides[1].label = "Bloom Games";
    sides[0].text = tr
      ? "Cloviz’de Spring Boot ve WebSocket ile çok oyunculu oyun servisleri geliştirdim."
      : "I built Cloviz’s multiplayer services with Spring Boot and WebSocket.";
  }
  return (
    <section
      className={"hero " + active + (stars ? " stars" : "")}
      ref={hero}
      id="home"
      aria-label="Burak Fevzi Kar"
    >
      <canvas className="sky" ref={background} aria-hidden="true" />
      <Worlds mode={active} />
      {role !== "general" && (
        <button className="role-tag" onClick={() => go("finder")}>
          {info.label[lang]} <span>{tr ? "Değiştir" : "Change"} ↗</span>
        </button>
      )}
      <div className="stage">
        <div className="art">
          <div className="orbit">
            <i />
            <i />
            <i />
            <i />
          </div>
          <button
            className="metal"
            aria-label={
              tr
                ? "Çift çekirdek · Sürükleyerek döndür, Enter ile profili aç"
                : "Dual core · Drag to rotate, Enter for profile"
            }
            onPointerDown={begin}
            onPointerMove={move}
            onPointerLeave={() => setTarget("")}
            onPointerCancel={abort}
            onPointerUp={release}
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => {
              if (!e.detail) go("about");
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                rotate(e.key === "ArrowRight" ? Math.PI / 8 : -Math.PI / 8);
              } else if (e.key === "Home" || e.key === "End") {
                e.preventDefault();
                rotate(
                  (e.key === "End" ? Math.PI : 0) - (control.current.angle % (Math.PI * 2)),
                  true,
                );
              }
            }}
          >
            <img ref={core} src={coreImage} alt="" draggable="false" />
            <canvas ref={metal} />
          </button>
          {available && (
            <button
              className="flip-core"
              onPointerDown={(e) => {
                flipTouch.current = e.pointerType === "touch";
              }}
              onPointerUp={(e) => {
                // A touch swipe can suppress the next synthetic click.
                if (flipTouch.current && e.isPrimary) flip();
              }}
              onClick={(e) => {
                if (e.detail === 0 || !flipTouch.current) flip();
              }}
              aria-label={tr ? "Kürenin diğer yüzünü göster" : "Show the other side of the sphere"}
            >
              <LuRotate3D /> 180°
            </button>
          )}
          {available && !control.current.software && <Tilt tr={tr} control={control} />}
          <button className="launch" onClick={() => go("arcade")} aria-haspopup="dialog">
            <LuGamepad2 /> Core Defender
          </button>
          {target && (
            <span className="surface-hint">
              {
                {
                  projects: tr ? "Projeler" : "Projects",
                  games: tr ? "Oyunlar" : "Games",
                  about: tr ? "Hakkımda" : "About",
                }[target]
              }{" "}
              ↗
            </span>
          )}
          {stars && <div className="star-ring" aria-hidden="true" />}
        </div>
        <h1 className="sr-only">
          Burak Fevzi Kar — {sides.map((s) => s.first + " " + s.second).join(" & ")}
        </h1>
        {sides.map(({ icon, label, first, second, text, button }, i) => (
          <div
            className={"identity " + (i ? "play" : "build")}
            key={i}
            onPointerEnter={() => focus(i ? "gaming" : "engineering")}
            onPointerLeave={() => focus("")}
            onPointerCancel={() => focus("")}
            onFocus={() => focus(i ? "gaming" : "engineering")}
            onBlur={() => focus("")}
          >
            <div className="kicker">
              {icon}
              {label}
            </div>
            <h2>
              {first}
              <br />
              {second}
              <em>.</em>
            </h2>
            <p>{text}</p>
            <a className="action" href={i ? "#games" : "#projects"} onClick={(e) => enter(e, !!i)}>
              {button}
              <LuArrowRight />
            </a>
          </div>
        ))}
      </div>
      <div className="hero-base">
        <Socials />
        <a className="down" href="#work">
          <LuArrowDown />
          {tr ? "Keşfet" : "Scroll to explore"}
        </a>
      </div>
    </section>
  );
}
