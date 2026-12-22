import React, { useEffect, useRef, useState } from "react";
import {
  LuArrowUpRight,
  LuBatteryFull,
  LuCheckCheck,
  LuChevronLeft,
  LuChevronRight,
  LuColumns2,
  LuEllipsis,
  LuMaximize2,
  LuMic,
  LuSignal,
  LuWifi,
  LuX,
} from "react-icons/lu";
import { games, projects } from "./portfolio";
import { screens } from "./clovizScreens";
import { useSwipe } from "./Showcase";
// Vodafone's static TOBi avatar: https://cms.vodafone.com.tr/static/img/content/23-12/01/tobi.svg
import avatar from "./images/tobi.svg";
import room from "./images/games/showcase/cloviz-room.webp";
import logo from "./images/games/showcase/cloviz-logo.webp";
import ace from "./images/games/showcase/face-a.webp";
import back from "./images/games/showcase/cloviz-back.webp";
import queen from "./images/games/showcase/face-q.webp";

function StatusBar() {
  return (
    <div className="sim-status" aria-hidden="true">
      <b>9:41</b>
      <LuSignal />
      <LuWifi />
      <LuBatteryFull />
    </div>
  );
}

function TobiChat({ tr, interactive = false }) {
  const [topic, setTopic] = useState(0);
  const samples = [
    {
      label: tr ? "İnternet" : "Data",
      prompt: tr ? "Ne kadar internetim kaldı?" : "How much data is left?",
      value: "8 GB",
      total: "20 GB",
      percent: 40,
    },
    {
      label: tr ? "Dakika" : "Calls",
      prompt: tr ? "Kaç dakikam kaldı?" : "How many minutes are left?",
      value: tr ? "640 dk" : "640 min",
      total: tr ? "1000 dk" : "1000 min",
      percent: 64,
    },
    {
      label: "SMS",
      prompt: tr ? "Kaç SMS’im kaldı?" : "How many texts are left?",
      value: "180 SMS",
      total: "250 SMS",
      percent: 72,
    },
  ];
  const sample = samples[topic];
  return (
    <div className="sim-chat">
      <div className="sim-red">
        <StatusBar />
        <div className="sim-head">
          {!interactive && <LuChevronLeft aria-hidden="true" />}
          <img src={avatar} alt="" />
          <div>
            <b>TOBi</b>
            <small>Vodafone</small>
          </div>
          {!interactive && <LuEllipsis aria-hidden="true" />}
        </div>
      </div>
      <div className="sim-feed">
        <small>{tr ? "Bugün" : "Today"}</small>
        <div className="sim-bubble">
          {tr
            ? "Merhaba! Ben TOBi. Sana nasıl yardımcı olabilirim?"
            : "Hi, I’m TOBi. How can I help you today?"}
        </div>
        <div className="sim-answer" aria-live={interactive ? "polite" : "off"}>
          <div key={topic}>
            <div className="sim-bubble outgoing">
              {sample.prompt}
              <small>
                9:41 <LuCheckCheck aria-hidden="true" />
              </small>
            </div>
            <div className="sim-bubble sim-usage">
              <b>{tr ? "Kalan kullanımın" : "Your balance"}</b>
              <div>
                <strong>{sample.value}</strong>
                <span> / {sample.total}</span>
              </div>
              <div className="sim-meter">
                <i style={{ width: sample.percent + "%" }} />
              </div>
              <span>
                {tr ? "Paketin 12 gün sonra yenilenecek." : "Your plan renews in 12 days."}
              </span>
            </div>
          </div>
        </div>
      </div>
      {interactive ? (
        <div
          className="sim-topics"
          role="group"
          aria-label={tr ? "Örnek sorgular" : "Sample questions"}
        >
          {samples.map(({ label }, i) => (
            <button key={i} aria-pressed={topic === i} onClick={() => setTopic(i)}>
              {label}
            </button>
          ))}
        </div>
      ) : (
        <div className="sim-composer">
          {tr ? "Mesaj yaz" : "Message"}
          <LuMic />
        </div>
      )}
    </div>
  );
}

function SplitArtwork({ tr }) {
  return (
    <>
      <div className="sim-mini">
        <div className="sim-red">
          <b>9:41</b>
          <strong>TOBi</strong>
        </div>
        <img src={avatar} alt="" />
        <div className="sim-bubble">{tr ? "Merhaba!" : "Hello!"}</div>
        <div className="sim-bubble outgoing">{tr ? "Paketim" : "My plan"}</div>
        <div className="sim-bubble sim-usage">
          {tr ? "İnternet" : "Data"}
          <strong>8 GB</strong>
          <div className="sim-meter">
            <i />
          </div>
        </div>
        <div className="sim-composer">{tr ? "Mesaj yaz" : "Message"}</div>
      </div>
      <div
        className="sim-game-cover"
        style={{
          backgroundImage: "linear-gradient(#02091a44, #06091444 50%, #03091bfa),url(" + room + ")",
        }}
      >
        <div className="sim-icons">
          <LuSignal />
          <LuWifi />
          <LuBatteryFull />
        </div>
        <img src={logo} alt="" />
        <div className="sim-fan">
          <img src={queen} alt="" />
          <img src={back} alt="" />
          <img src={ace} alt="" />
        </div>
        <span>Cloviz</span>
      </div>
    </>
  );
}

function Handset({ children }) {
  return (
    <div className="handset-fit">
      <div className="handset">
        <div className="handset-screen">{children}</div>
      </div>
    </div>
  );
}

function ClovizGallery({ tr }) {
  const list = screens[tr ? "tr" : "en"];
  const [index, setIndex] = useState(0);
  const step = (delta) => setIndex((previous) => (previous + list.length + delta) % list.length);
  const swipe = useSwipe(step);
  return (
    <div className="sim-gallery" {...swipe}>
      <img key={index} src={list[index][0]} alt={list[index][1]} draggable="false" />
      <div>
        <button aria-label={tr ? "Önceki görsel" : "Previous image"} onClick={() => step(-1)}>
          <LuChevronLeft />
        </button>
        <span aria-live="polite">
          {list[index][1]}{" "}
          <small>
            {index + 1} / {list.length}
          </small>
        </span>
        <button aria-label={tr ? "Sonraki görsel" : "Next image"} onClick={() => step(1)}>
          <LuChevronRight />
        </button>
      </div>
    </div>
  );
}

function PreviewDialog({ tr, go, initial, close }) {
  const [tab, setTab] = useState(initial);
  const ref = useRef(null);
  const chat = tab === "tobi";
  const title = chat ? "TOBi" : "Cloviz";
  function openProject() {
    ref.current.close();
    go(chat ? "projects" : "games", chat ? projects[4] : games[0]);
  }
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className="handset-dialog pop"
      ref={ref}
      onClose={(e) => {
        if (!e.currentTarget.open) close();
      }}
      aria-label={tr ? "Proje önizlemesi" : "Project preview"}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      <div className="preview-inside">
        <div className="preview-top">
          <div role="group" aria-label={tr ? "Proje" : "Project"}>
            <button aria-pressed={chat} onClick={() => setTab("tobi")}>
              TOBi
            </button>
            <button aria-pressed={!chat} onClick={() => setTab("cloviz")}>
              Cloviz
            </button>
          </div>
          <button
            className="round"
            aria-label={tr ? "Kapat" : "Close"}
            onClick={() => ref.current.close()}
          >
            <LuX />
          </button>
        </div>
        <Handset>{chat ? <TobiChat tr={tr} interactive /> : <ClovizGallery tr={tr} />}</Handset>
        <small>
          {chat
            ? tr
              ? "Örnek sohbet · Temsili kullanım bilgileri"
              : "Demo chat · Sample usage data"
            : tr
              ? "Cloviz · Oyun içi görüntüler"
              : "Cloviz · In-game screenshots"}
        </small>
        <button className="preview-more" onClick={openProject}>
          {tr ? title + " projesini gör" : "Explore " + title}
          <LuArrowUpRight />
        </button>
      </div>
    </dialog>
  );
}

export default function SplitShowcase({ tr, go }) {
  const [view, setView] = useState("split");
  const [expanded, expand] = useState(null);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 760px)");
    const reset = () => setView("split");
    desktop.addEventListener("change", reset);
    return () => desktop.removeEventListener("change", reset);
  }, []);
  const items = [
    ["tobi", "TOBi"],
    ["split", tr ? "Bölünmüş görünüm" : "Split view"],
    ["cloviz", "Cloviz"],
  ];
  return (
    <div
      className="split-showcase"
      data-view={view}
      role="group"
      aria-label={tr ? "TOBi ve Cloviz önizlemeleri" : "TOBi and Cloviz previews"}
    >
      <Handset>
        <div className="sim-layers" aria-hidden="true">
          <TobiChat tr={tr} />
          <img
            className="sim-table"
            src={screens[tr ? "tr" : "en"][0][0]}
            alt=""
            draggable="false"
          />
          <SplitArtwork tr={tr} />
          <i className="sim-seam" />
        </div>
        {items
          .filter(([key]) => key !== "split" && (view === "split" || view === key))
          .map(([key, label]) => (
            <button
              className={"sim-hit " + key}
              key={key}
              aria-haspopup="dialog"
              aria-label={tr ? label + " önizlemesini büyüt" : "Enlarge " + label + " preview"}
              onClick={() => expand(key)}
            />
          ))}
      </Handset>
      <div className="sim-controls">
        {items.map(([key, label]) => (
          <button
            key={key}
            onClick={() => setView(key)}
            aria-pressed={view === key}
            aria-label={label}
            title={label}
          >
            {key === "split" ? <LuColumns2 /> : label}
          </button>
        ))}
      </div>
      <button
        className="sim-zoom"
        aria-haspopup="dialog"
        onClick={() => expand(view === "cloviz" ? "cloviz" : "tobi")}
      >
        <LuMaximize2 />
        {tr ? "İncele" : "Preview"}
      </button>
      {expanded && <PreviewDialog tr={tr} initial={expanded} close={() => expand(null)} go={go} />}
    </div>
  );
}
