import React, { useState } from "react";
import { LuArrowUpRight, LuCodeXml, LuGamepad2 } from "react-icons/lu";
import { games, projects, prototypes } from "./portfolio";

import { Pager, GameArt, useSwipe } from "./Showcase";
import { GameFeature, Covers } from "./GameGallery";
import Architecture, { ArchitecturePreview } from "./Architecture";
import { systems } from "./architectureData";
import { roles } from "./roles";
import { LuNetwork } from "react-icons/lu";
import { pulse } from "./Intro";

export default function Work(props) {
  return <Gallery key={props.role + String(props.gaming)} {...props} />;
}

function Gallery({ tr, lang, gaming, select, chosen, go, role }) {
  const collection = gaming ? [...games, ...prototypes] : roles[role].order.map((i) => projects[i]);
  const [index, setIndex] = useState(() => Math.max(0, collection.indexOf(chosen)));
  const main = collection[index];
  const [voice, setVoice] = useState(false);
  const [entry, open] = useState(null);
  const system = systems.find((s) => s.project === main);
  const explore = system && (
    <button
      className="lab-link"
      onClick={() => open({ system, node: 0, voice: system.id === "tobi" && voice })}
    >
      <LuNetwork />
      {tr ? "Mimariyi keşfet" : "Explore architecture"}
      <LuArrowUpRight />
    </button>
  );
  const list = collection.filter((item) => item !== main);
  const mainName = main.name[lang] || main.name;
  const tech = main.technologies || main.tech;
  function move(delta) {
    setIndex((i) => (i + delta + collection.length) % collection.length);
    pulse();
  }
  const swipe = useSwipe(move);
  function switchTo(state) {
    pulse();
    setIndex(0);
    select(state);
    window.history.replaceState(null, "", state ? "#games" : "#projects");
  }
  return (
    <section className={"block work " + (gaming ? "play" : "build")} id="work">
      <span className="anchor" id="games" />
      <span className="anchor" id="projects" />
      <div className="kicker">01 / {tr ? "Portfolyo" : "Portfolio"}</div>
      <div className="work-head">
        <h2>
          {tr ? "Seçili işler" : "Selected work"}
          <em>.</em>
        </h2>
        <div className="switch">
          <button aria-pressed={!gaming} onClick={() => switchTo(false)}>
            <LuCodeXml />
            {tr ? "Mühendislik" : "Engineering"}
          </button>
          <button aria-pressed={gaming} onClick={() => switchTo(true)}>
            <LuGamepad2 />
            {tr ? "Oyunlar" : "Games"}
          </button>
        </div>
      </div>
      {entry && <Architecture entry={entry} tr={tr} close={() => open(null)} />}
      <div key={String(gaming)} className="collection">
        <div className="gallery-nav">
          {gaming ? <Covers tr={tr} index={index} choose={setIndex} /> : explore}
          <Pager tr={tr} index={index} total={collection.length} move={move} />
        </div>
        {gaming && explore}
        {gaming && main.id ? (
          <GameFeature key={main.id} game={main} lang={lang} tr={tr} swipe={swipe} />
        ) : (
          <article className="feature" {...swipe} key={mainName}>
            <div className="case-copy">
              <div className="kicker">
                {gaming ? (
                  <a href="https://bloomgamesofficial.com/" target="_blank" rel="noreferrer">
                    Bloom Games <LuArrowUpRight />
                  </a>
                ) : (
                  "Vodafone"
                )}
              </div>
              <h3 aria-live="polite">{mainName}</h3>
              <p>{(main.description || main.tagline || main.desc)[lang]}</p>
              <div className="tags">
                {(Array.isArray(tech) ? tech : [tech]).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              {main === projects[4] && (
                <button className="demo-open" onClick={() => go("guide")}>
                  {tr ? "Sohbet demosunu dene" : "Try the chat demo"} <LuArrowUpRight />
                </button>
              )}
            </div>
            {gaming ? (
              <GameArt tr={tr} game={main} index={index} />
            ) : (
              <ArchitecturePreview
                system={system}
                tr={tr}
                open={open}
                voice={system.id === "tobi" && voice}
                set={setVoice}
              />
            )}
          </article>
        )}
        {(main.points || main.highlights) && (
          <details key={mainName + "-info"}>
            <summary>
              {mainName}{" "}
              <small>
                {main.metric?.[lang] || (main.id === "cloviz" ? "2v2 · WebSocket" : "Unity · C#")}
              </small>
            </summary>
            <ul>
              {(main.points || main.highlights).map((point) => (
                <li key={point.en}>{point[lang]}</li>
              ))}
            </ul>
          </details>
        )}
        {list.map((item) => (
          <details key={item.name.en || item.name}>
            <summary>
              {item.name[lang] || item.name}
              <small>
                {item.metric?.[lang] ||
                  (item.id === "cloviz"
                    ? "2v2 · WebSocket"
                    : item.stats
                      ? "Unity · C#"
                      : tr
                        ? "Prototip"
                        : "Prototype")}
              </small>
            </summary>
            <p>{(item.tagline || item.description || item.desc)[lang]}</p>
            <ul>
              {(item.points || item.highlights)?.map((point) => (
                <li key={point.en}>{point[lang]}</li>
              ))}
            </ul>
            {systems.some((s) => s.project === item) && (
              <button
                className="demo-open"
                onClick={() => open({ system: systems.find((s) => s.project === item), node: 0 })}
              >
                <LuNetwork />
                {tr ? "Simülasyonu aç" : "Open simulation"}
              </button>
            )}
            <p className="stack">{[item.technologies || item.tech].flat().join(" · ")}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
