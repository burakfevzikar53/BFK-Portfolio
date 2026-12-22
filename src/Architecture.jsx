import React, { useEffect, useState, useRef } from "react";
import {
  LuX,
  LuPlay,
  LuPause,
  LuRotateCcw,
  LuMaximize2,
  LuMinimize2,
  LuPlus,
  LuMinus,
  LuNetwork,
  LuChevronRight,
  LuMessageCircle,
  LuServer,
  LuCpu,
  LuDatabase,
  LuMonitor,
  LuCheck,
  LuPower,
} from "react-icons/lu";
import { buildSimulation, contributions, initialOptions, systems } from "./architectureData";
import { reduced } from "./Intro";

const maps = {
  pipeline: {
    points: [
      [17, 23],
      [50, 23],
      [83, 23],
      [66.5, 76],
      [33.5, 76],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  fan: {
    points: [
      [21, 22],
      [63, 22],
      [17, 78],
      [50, 78],
      [83, 78],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
    ],
  },
  parallel: {
    points: [
      [17, 50],
      [50, 22],
      [50, 78],
      [83, 22],
      [83, 78],
    ],
    edges: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [3, 4],
    ],
  },
  fork: {
    points: [
      [17, 23],
      [50, 23],
      [83, 23],
      [25, 76],
      [72, 76],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [2, 4],
    ],
  },
};
function Network({ sim, focus, inspect, progress, zoom, tr }) {
  const { points, edges } = maps[sim.layout || "pipeline"];
  const frame = sim.frames[progress];
  const seen = sim.frames.slice(0, progress + 1).flatMap((f) => f.nodes);
  return (
    <div className="net-scroll">
      <div className="net" style={{ width: zoom + "%", height: zoom + "%" }}>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          {edges.map(([i, j]) => {
            const [x, y] = points[i],
              [a, b] = points[j];
            const d =
              y === b || x === a
                ? "M" + x + " " + y + "L" + a + " " + b
                : "M" +
                  x +
                  " " +
                  y +
                  " C" +
                  x +
                  " " +
                  (y + b) / 2 +
                  " " +
                  a +
                  " " +
                  (b + y) / 2 +
                  " " +
                  a +
                  " " +
                  b;
            const sending = focus === -1 || (frame?.nodes.includes(j) && seen.includes(i));
            return (
              <g
                key={i + "-" + j}
                className={
                  sending ? "sending" : seen.includes(j) && seen.includes(i) ? "visited" : ""
                }
              >
                <path d={d} />
                {sending && <path className="packet" pathLength="100" d={d} />}
              </g>
            );
          })}
        </svg>
        {points.map(([x, y], i) => {
          const item = sim.nodes[i];
          const load = sim.load?.[i - 2];
          const active = frame?.nodes.includes(i);
          const off = load === 0;
          const failed = sim.failed?.includes(i) && seen.includes(i);
          const Icon =
            load !== undefined
              ? LuServer
              : [LuMessageCircle, LuNetwork, LuCpu, LuDatabase, LuMonitor][i];
          return (
            <button
              type="button"
              key={i}
              style={{ left: x + "%", top: y + "%" }}
              className={[
                "vertex",
                active ? "current" : "",
                off || failed ? "down-node" : "",
                seen.includes(i) ? "passed" : "",
              ].join(" ")}
              aria-pressed={focus === i}
              aria-label={item.title + (load !== undefined ? " · " + load : "")}
              onClick={() => inspect(i)}
            >
              <span>
                <Icon />
                {item.title}
              </span>
              <small>
                {off ? (
                  tr ? (
                    "Kapalı"
                  ) : (
                    "Offline"
                  )
                ) : load !== undefined ? (
                  load + (tr ? " istek" : " requests")
                ) : failed ? (
                  tr ? (
                    "Hata"
                  ) : (
                    "Failed"
                  )
                ) : seen.includes(i) ? (
                  <LuCheck />
                ) : (
                  "0" + (i + 1)
                )}
              </small>
            </button>
          );
        })}
      </div>
    </div>
  );
}
export function ArchitecturePreview({ system, tr, open, voice, set }) {
  const sim = buildSimulation(voice ? "voice" : system.id, tr, initialOptions(tr));
  return (
    <div className="architecture">
      <button className="preview-label" onClick={() => open({ system, node: 0, voice })}>
        <LuNetwork />
        {tr ? "İnteraktif mimari" : "Interactive architecture"} <LuMaximize2 />
      </button>
      <Network
        sim={sim}
        tr={tr}
        zoom={100}
        focus={-1}
        progress={-1}
        inspect={(node) => open({ system, node, voice })}
      />
      {system.id === "tobi" && (
        <div className="routes">
          <button aria-pressed={!voice} onClick={() => set(false)}>
            {tr ? "Sohbet" : "Chat"}
          </button>
          <button aria-pressed={voice} onClick={() => set(true)}>
            {tr ? "Sesli yanıt" : "Voice"}
          </button>
        </div>
      )}
    </div>
  );
}
function Lab({ tr, system, initialNode }) {
  const id = system.id;
  const lang = tr ? "tr" : "en";
  const [config, setConfig] = useState(() => initialOptions(tr));
  const [progress, step] = useState(-1);
  const [running, run] = useState(false);
  const [focus, inspect] = useState(initialNode);
  const [zoom, scale] = useState(100);
  const sim = buildSimulation(id, tr, config);
  const end = sim.frames.length - 1;
  const last = progress === end;
  const frame = sim.frames[progress];
  useEffect(() => {
    if (!running) return;
    if (progress >= end) {
      run(false);
      return;
    }
    const timer = setTimeout(() => step(progress + 1), reduced() ? 550 : 920);
    return () => clearTimeout(timer);
  }, [progress, end, running]);
  function update(next) {
    run(false);
    step(-1);
    setConfig({ ...config, ...next });
  }
  function start() {
    if (running) {
      run(false);
      return;
    }
    if (last || progress < 0) step(0);
    run(true);
  }
  const label = running
    ? tr
      ? "Duraklat"
      : "Pause"
    : last
      ? tr
        ? "Tekrar çalıştır"
        : "Replay"
      : progress >= 0
        ? tr
          ? "Devam"
          : "Resume"
        : id === "tobi"
          ? tr
            ? "Gönder"
            : "Send"
          : tr
            ? "Çalıştır"
            : "Run";
  const disabled = id === "tobi" && !config.message.trim();
  return (
    <div className="lab-content">
      <div className="lab-left">
        <div className="lab-map">
          <div className="map-tools">
            <span>{tr ? "Bileşen seç" : "Select a component"}</span>
            <button
              disabled={zoom <= 100}
              aria-label={tr ? "Uzaklaştır" : "Zoom out"}
              onClick={() => scale(zoom - 25)}
            >
              <LuMinus />
            </button>
            <button className="zoom-value" onClick={() => scale(100)}>
              {zoom}%
            </button>
            <button
              disabled={zoom >= 200}
              aria-label={tr ? "Yakınlaştır" : "Zoom in"}
              onClick={() => scale(zoom + 25)}
            >
              <LuPlus />
            </button>
          </div>
          <Network {...{ sim, focus, progress, zoom, tr }} inspect={inspect} />
          <div className="run-log" aria-live="polite">
            <b>
              {String(progress + 1).padStart(2, "0")} / 0{end + 1}
            </b>
            <span>
              {frame?.log ||
                (tr
                  ? "Senaryoyu ayarla ve akışı başlat."
                  : "Set up the scenario and start the flow.")}
            </span>
          </div>
        </div>
        <form
          className="scenario"
          onSubmit={(e) => {
            e.preventDefault();
            start();
          }}
        >
          {id === "ha" ? (
            <div className="site-choices">
              {config.online.map((on, i) => (
                <button
                  type="button"
                  key={i}
                  aria-pressed={on}
                  onClick={() => {
                    const online = config.online.map((v, k) => (i === k ? !v : v));
                    setConfig({ ...config, online });
                    inspect(i + 2);
                    step(0);
                    run(true);
                  }}
                >
                  <LuPower />
                  Site 0{i + 1} <small>{on ? (tr ? "Kapat" : "Stop") : tr ? "Aç" : "Start"}</small>
                </button>
              ))}
            </div>
          ) : id === "tobi" ? (
            <input
              maxLength={96}
              value={config.message}
              aria-label={tr ? "Örnek mesaj" : "Sample message"}
              onChange={(e) => update({ message: e.target.value })}
            />
          ) : id === "fusion" ? (
            <label className="distance">
              {tr ? "Mesafe" : "Distance"}{" "}
              <input
                type="range"
                min="1"
                max="10"
                value={config.distance}
                onChange={(e) => update({ distance: Number(e.target.value) })}
              />{" "}
              {config.distance} m
            </label>
          ) : (
            <label className="lab-toggle">
              <input
                type="checkbox"
                checked={config.alternate}
                onChange={(e) => update({ alternate: e.target.checked })}
              />
              {sim.toggle}
            </label>
          )}
          <div className="run-controls">
            <button className="lab-start" disabled={disabled}>
              {running ? <LuPause /> : <LuPlay />}
              {label}
            </button>
            <button
              type="button"
              disabled={disabled || last}
              onClick={() => {
                run(false);
                step(progress + 1);
              }}
            >
              {tr ? "Adım" : "Step"} <LuChevronRight />
            </button>
            <button
              type="button"
              aria-label={tr ? "Sıfırla" : "Reset"}
              onClick={() => {
                update(initialOptions(tr));
                inspect(0);
                scale(100);
              }}
            >
              <LuRotateCcw />
            </button>
          </div>
        </form>
      </div>
      <aside className="lab-info">
        <div className="lab-detail" aria-live="polite">
          <div className="kicker">
            {tr ? "Bileşen" : "Component"} · 0{focus + 1}
          </div>
          <h3>{sim.nodes[focus].title}</h3>
          <p>{sim.nodes[focus].description}</p>
        </div>
        <div className="lab-contribution">
          <div className="kicker">{tr ? "Projedeki katkım" : "My contribution"}</div>
          <p>{contributions[id][lang]}</p>
          <div className="tags">
            {(system.project.technologies || system.project.tech).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

export default function Architecture({ entry, close, tr }) {
  const ref = useRef(null);
  const [id, choose] = useState(entry.voice ? "voice" : entry.system.id);
  const [wide, expand] = useState(false);
  const options = [
    ...systems,
    { ...systems[0], id: "voice", name: tr ? "TOBi · Sesli yanıt" : "TOBi · Voice" },
  ];
  const system = options.find((s) => s.id === id);
  useEffect(() => {
    const box = ref.current;
    box.showModal();
    return () => box.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={"lab pop" + (wide ? " full" : "")}
      onCancel={close}
      aria-label={tr ? "Sistem mimarisi" : "System architecture"}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="lab-shell">
        <header className="lab-head">
          <div>
            <div className="kicker">
              <LuNetwork />
              {tr ? "Sistem mimarisi" : "System architecture"}
            </div>
            <h2>{system.name}</h2>
          </div>
          <select
            value={id}
            onChange={(e) => choose(e.target.value)}
            aria-label={tr ? "Proje seç" : "Choose project"}
          >
            {options.map((s) => (
              <option value={s.id} key={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <button
            className="round"
            onClick={() => expand(!wide)}
            aria-pressed={wide}
            aria-label={tr ? "Tam ekran" : "Full screen"}
          >
            {wide ? <LuMinimize2 /> : <LuMaximize2 />}
          </button>
          <button className="round" onClick={close} aria-label={tr ? "Kapat" : "Close"}>
            <LuX />
          </button>
        </header>
        <div className="lab-note">
          {tr
            ? "Temsili simülasyon · Gerçek servislere bağlanmaz."
            : "Illustrative simulation · No live services are connected."}
        </div>
        <Lab
          key={id}
          system={system}
          tr={tr}
          initialNode={id === (entry.voice ? "voice" : entry.system.id) ? entry.node : 0}
        />
      </div>
    </dialog>
  );
}
