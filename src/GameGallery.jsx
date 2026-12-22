import React, { useRef, useState } from "react";
import { LuArrowUpRight, LuImages, LuPlay, LuX, LuMaximize2 } from "react-icons/lu";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { Phone, Pager, useSwipe } from "./Showcase";
import { pulse } from "./Intro";

import logo from "./images/games/showcase/cloviz-logo.webp";
import room from "./images/games/showcase/cloviz-room.webp";
import crest from "./images/games/showcase/fusion-icon.webp";
import poster from "./images/games/showcase/fusion-camp.jpg";
import clip from "./images/games/showcase/fusion-loop.mp4";
import back from "./images/games/showcase/cloviz-back.webp";
import king from "./images/games/showcase/face-k.webp";
import ace from "./images/games/showcase/face-a.webp";
import queen from "./images/games/showcase/face-q.webp";
import guardian from "./images/games/showcase/guardian.webp";
import mage from "./images/games/showcase/mage.webp";
import storm from "./images/games/showcase/stormcaller.webp";
import siege from "./images/games/showcase/siege-warden.webp";
import knight from "./images/games/showcase/knight.webp";
import ghost from "./images/games/showcase/ghost.webp";
import en_table from "./images/games/showcase/en-table.webp";
import en_lobby from "./images/games/showcase/en-lobby.webp";
import en_guide from "./images/games/showcase/en-guide.webp";
import en_daily from "./images/games/showcase/en-daily.webp";
import en_scores from "./images/games/showcase/en-scores.webp";
import tr_table from "./images/games/showcase/tr-table.webp";
import tr_lobby from "./images/games/showcase/tr-lobby.webp";
import tr_guide from "./images/games/showcase/tr-guide.webp";
import tr_daily from "./images/games/showcase/tr-daily.webp";
import tr_scores from "./images/games/showcase/tr-scores.webp";

const screens = {
  tr: [
    [tr_table, "Oyun masası"],
    [tr_lobby, "Lobi"],
    [tr_guide, "Öğretici"],
    [tr_daily, "Günlük ödül"],
    [tr_scores, "Podyum"],
  ],
  en: [
    [en_table, "Game table"],
    [en_lobby, "Lobby"],
    [en_guide, "Queen ability"],
    [en_daily, "Daily reward"],
    [en_scores, "Scoreboard"],
  ],
};
const characters = [
  [knight, "Dark Knight"],
  [guardian, "Arcane Guardian"],
  [mage, "Archmage"],
  [storm, "Stormcaller"],
  [siege, "Siege Warden"],
  [ghost, "Ghost King"],
];
const games = [
  ["Cloviz", room, back],
  ["Fusion Dungeon", poster, crest],
];

export function Covers({ index, choose, tr }) {
  return (
    <div className="covers" role="group" aria-label={tr ? "Öne çıkan oyunlar" : "Featured games"}>
      {games.map(([name, art, mark], i) => (
        <button
          key={name}
          className={"cover cover-" + i}
          aria-pressed={i === index}
          onClick={() => {
            choose(i);
            pulse();
          }}
        >
          <img alt="" className="cover-art" src={art} draggable="false" />
          <img alt="" className="cover-icon" src={mark} draggable="false" />
          <span>{name}</span>
        </button>
      ))}
    </div>
  );
}

function GalleryDialog({ items, tr, dialog, selected, choose, onClose, title }) {
  const video = selected === -1;
  const step = (d) => {
    choose((selected + d + items.length) % items.length);
    pulse();
  };
  const swipe = useSwipe(step);
  return (
    <dialog
      ref={dialog}
      className="art-viewer"
      aria-label={title}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      onKeyDown={(e) => {
        if (!video && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="viewer-inner">
        <div className="viewer-head">
          <strong>{title}</strong>
          <button aria-label={tr ? "Kapat" : "Close"} onClick={() => dialog.current.close()}>
            <LuX />
          </button>
        </div>
        {video ? (
          <video
            src={clip}
            poster={poster}
            controls
            autoPlay
            muted
            loop
            playsInline
            aria-label="Fusion Dungeon"
          />
        ) : (
          <>
            <div className="viewer-scene" {...swipe}>
              <img src={items[selected][0]} draggable="false" alt={items[selected][1]} />
            </div>
            <div className="viewer-foot">
              <span aria-live="polite">{items[selected][1]}</span>
              <Pager screen tr={tr} index={selected} total={items.length} move={step} />
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

export function GameFeature({ game, lang, tr, swipe }) {
  const cards = game.id === "cloviz";
  const items = cards ? screens[lang] : characters;
  const [selected, choose] = useState(0);
  const dialog = useRef(null);
  function inspect(index) {
    choose(index);
    dialog.current.showModal();
  }
  const view = tr ? "Büyüt" : "Enlarge";
  const play = tr ? "Tanıtımı izle" : "Watch preview";
  return (
    <>
      <article
        {...swipe}
        className={"feature game-feature " + game.id}
        style={{ "--scene": 'url("' + (cards ? room : poster) + '")' }}
      >
        <div className="case-copy">
          <a className="studio" href="https://bloomgamesofficial.com/" target="_blank" rel="noreferrer">
            Bloom Games <LuArrowUpRight />
          </a>
          <h3 aria-live="polite">
            {cards ? (
              <img className="game-logo" alt={game.name} src={logo} draggable="false" />
            ) : (
              game.name
            )}
          </h3>
          <p>{game.tagline[lang]}</p>
          <div className="game-data">
            {(cards ? game.stats.slice(1) : game.stats.slice(0, 2)).map((stat) => (
              <div key={stat.label.en}>
                <strong>{stat.value}</strong>
                <small>{stat.label[lang]}</small>
              </div>
            ))}
          </div>
          {cards ? (
            <div className="stores">
              {game.links.map((l, i) => (
                <a key={l.label} aria-label={l.label} href={l.href} target="_blank" rel="noreferrer">
                  {i === 0 ? <FaApple /> : <FaGooglePlay />}
                  {l.label}
                </a>
              ))}
            </div>
          ) : (
            <button className="trailer" onClick={() => inspect(-1)}>
              <LuPlay />
              {play}
              <span>0:06</span>
            </button>
          )}
        </div>
        {cards ? (
          <div className="table-scene">
            <div className="deck" aria-hidden="true">
              {[queen, back, ace, king].map((src) => (
                <img key={src} src={src} draggable="false" alt="" />
              ))}
            </div>
            <Phone
              tr={tr}
              shots={items.map((item) => item[0])}
              descriptions={items}
              index={selected}
              set={choose}
            />
            <button className="expand-shot" aria-label={view} onClick={() => inspect(selected)}>
              <LuMaximize2 />
            </button>
          </div>
        ) : (
          <button className="watch-scene" aria-label={play} onClick={() => inspect(-1)}>
            <LuPlay />
          </button>
        )}
      </article>
      <div className={"art-strip " + game.id}>
        <div className="strip-heading">
          <LuImages />
          <span>
            {cards
              ? tr
                ? "Oyun ekranları"
                : "Screenshots"
              : tr
                ? "Karakter çizimleri"
                : "Character art"}
          </span>
        </div>
        <div className="strip-items">
          {items.map(([source, name], i) => (
            <button key={source} onClick={() => inspect(i)} aria-label={view + " · " + name}>
              <img src={source} alt="" draggable="false" loading="lazy" />
              <span>{name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="tags game-stack">
        {game.tech.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <GalleryDialog
        title={game.name}
        tr={tr}
        items={items}
        selected={selected}
        choose={choose}
        dialog={dialog}
        onClose={() => {
          if (selected === -1) choose(0);
        }}
      />
    </>
  );
}
