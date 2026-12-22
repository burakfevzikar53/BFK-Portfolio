import React, { useState, useEffect, useRef } from "react";
import {
  LuSparkles,
  LuX,
  LuArrowUp,
  LuArrowUpRight,
  LuWorkflow,
  LuVolume2,
  LuSquare,
  LuChevronLeft,
} from "react-icons/lu";
import { matchTopic } from "./answers";
import { games } from "./portfolio";
import { Toast } from "./Rewards";
import "./Guide.css";

function Flow({ tr, last, labels, speaking, speak, notice }) {
  const [step, mark] = useState(4);
  useEffect(() => {
    if (!last || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      mark(4);
      return;
    }
    mark(0);
    const timers = [1, 2, 3, 4].map((i) => setTimeout(() => mark(i), 300 * i));
    return () => timers.forEach(clearTimeout);
  }, [last]);
  const topic = last?.topic;
  const steps = [
    [tr ? "Mesaj alındı" : "Message received", last?.q],
    [
      tr ? "Niyet eşleştirme" : "Intent match",
      topic?.action
        ? topic.action === "lookup"
          ? tr
            ? "Kayıt sorgula"
            : "Ticket lookup"
          : tr
            ? "Kaydı yeniden aç"
            : "Reopen ticket"
        : topic
          ? labels[topic.id] + " · " + topic.words.join(" ")
          : tr
            ? "Eşleşme yok"
            : "No match",
    ],
    [
      tr ? "Servis isteği" : "Service request",
      topic?.action
        ? "ticket." + topic.action + "(204)"
        : topic
          ? "portfolio.lookup(“" + topic.id + "”)"
          : "contact.fallback()",
    ],
    [
      tr ? "Yanıt seçimi" : "Response selection",
      topic?.action
        ? topic.action === "lookup"
          ? tr
            ? "204 · Çözüldü"
            : "204 · Resolved"
          : tr
            ? "204 · İncelemede"
            : "204 · In review"
        : topic
          ? tr
            ? "Yerel portfolyo kaydı · Türkçe"
            : "Local portfolio record · English"
          : tr
            ? "İletişime yönlendir"
            : "Offer direct contact",
    ],
    [
      tr ? "Sesli yanıt" : "Voice response",
      tr ? "Metinden sese · cihaz sesi" : "Text to speech · device voice",
    ],
  ];
  return (
    <aside className="flow">
      <div className="kicker">{tr ? "İşlem akışı" : "How it works"}</div>
      <p>
        {tr
          ? "TOBi çalışmalarından esinlenen bir simülasyon. Mesajın cihazında eşleştirilir. Vodafone servislerine bağlanmaz."
          : "A simulation inspired by Burak’s TOBi work. Matching runs locally, without connecting to Vodafone services."}
      </p>
      {!last ? (
        <p>{tr ? "Akışı görmek için bir soru seç." : "Choose a question to see the flow."}</p>
      ) : (
        <ol key={last.q}>
          {steps.map(([name, value], i) => (
            <li key={name} className={step >= i ? "lit" : ""}>
              <b>{name}</b>
              <small>{step >= i ? value : "…"}</small>
            </li>
          ))}
        </ol>
      )}
      {last && (
        <button className="listen" onClick={speak}>
          {speaking ? <LuSquare /> : <LuVolume2 />}
          {speaking ? (tr ? "Durdur" : "Stop") : tr ? "Yanıtı dinle" : "Play answer"}
        </button>
      )}
      {notice && <p role="status">{notice}</p>}
    </aside>
  );
}

export default function Guide({ tr, lang, go, open, close, visit, current, DownloadCV }) {
  const panel = useRef(null),
    feed = useRef(null),
    voice = useRef(null);
  const [history, store] = useState([]),
    [expanded, expand] = useState(false);
  const [speaking, talk] = useState(false),
    [notice, setNotice] = useState("");
  const title = tr ? "Burak’a sor" : "Ask Burak";
  const labels = tr
    ? {
        projects: "Projeler",
        games: "Oyunlar",
        skills: "Yetenekler",
        experience: "Deneyim",
        contact: "İletişim",
        achievements: "Başarılar",
        about: "Hakkımda",
      }
    : {
        projects: "Engineering",
        games: "Games",
        skills: "Skills",
        experience: "Experience",
        contact: "Contact",
        achievements: "Recognition",
        about: "About",
      };
  const questions = tr
    ? [
        "TOBi’de ne yaptı?",
        "Arıza kaydı demosu",
        "Kariyer",
        "Cloviz nedir?",
        "Yapay zekâ projeleri neler?",
        "Yetenekler",
        "Ödülleri",
        "İletişim",
      ]
    : [
        "What did he do on TOBi?",
        "Ticket demo",
        "Career",
        "What is Cloviz?",
        "Which AI agents has he built?",
        "Skills",
        "Awards",
        "Contact",
      ];
  const last = history[history.length - 1];
  function answer(topic) {
    return (
      topic?.answer[lang] ||
      (tr
        ? "Bu konuda bir kayıt bulamadım. Burak’a doğrudan sorabilirsin."
        : "I couldn’t find that in the portfolio. You can ask Burak directly.")
    );
  }
  function stop() {
    if (voice.current) {
      voice.current = null;
      window.speechSynthesis?.cancel();
    }
    talk(false);
    setNotice("");
  }
  function speak() {
    if (speaking) {
      stop();
      return;
    }
    const speech = window.speechSynthesis;
    const local = speech
      ?.getVoices()
      .find((v) => v.localService && v.lang.toLowerCase().startsWith(lang));
    const unavailable = tr
      ? "Bu cihazda Türkçe ses bulunamadı."
      : "No English voice is available on this device.";
    if (!local || !window.SpeechSynthesisUtterance) {
      setNotice(unavailable);
      return;
    }
    const message = new SpeechSynthesisUtterance(answer(last.topic));
    message.voice = local;
    message.lang = local.lang;
    voice.current = message;
    talk(true);
    setNotice("");
    message.onend = message.onerror = (e) => {
      if (voice.current !== message) return;
      voice.current = null;
      talk(false);
      if (e.type === "error") setNotice(unavailable);
    };
    speech.speak(message);
  }
  function ask(text) {
    const q = text.trim();
    if (!q) return;
    stop();
    visit("ask");
    store((prev) => [...prev.slice(-19), { q, topic: matchTopic(q) }]);
  }
  useEffect(() => {
    const el = panel.current;
    if (open) {
      el.showModal();
      window.speechSynthesis?.getVoices();
    } else {
      el.close();
      expand(false);
      stop();
    }
    return () => {
      if (voice.current) window.speechSynthesis?.cancel();
    };
  }, [open]);
  useEffect(() => {
    feed.current.scrollTop = feed.current.scrollHeight;
  }, [history, open, expanded]);
  function toggle() {
    if (!expanded && !last) ask(questions[0]);
    if (expanded) stop();
    expand(!expanded);
  }
  return (
    <>
      <button className="ask" aria-label={title} aria-haspopup="dialog" onClick={() => go("guide")}>
        <LuSparkles />
        <span>{title}</span>
      </button>
      <dialog
        ref={panel}
        className={"guide" + (expanded ? " expanded" : "")}
        onCancel={close}
        aria-label={title}
        onClick={(e) => {
          if (e.target === panel.current) close();
        }}
      >
        <div className="assistant">
          <Toast tr={tr} id={current === "ask" ? current : null} />
          <div className="assist-head">
            <div className="bot-symbol">
              <LuSparkles />
            </div>
            <div>
              <b>{title}</b>
              <small>{tr ? "Portfolyo asistanı" : "Portfolio assistant"}</small>
            </div>
            <button className="explain" aria-pressed={expanded} onClick={toggle}>
              {expanded ? <LuChevronLeft /> : <LuWorkflow />}
              {expanded ? (tr ? "Sohbet" : "Chat") : tr ? "Nasıl çalışıyor?" : "How it works"}
            </button>
            <button className="round" aria-label={tr ? "Kapat" : "Close"} onClick={close}>
              <LuX />
            </button>
          </div>
          <div className="guide-body">
            <div className="guide-inner">
              <div className="feed" ref={feed} role="log">
                <p>
                  {tr
                    ? "Merhaba! Burak’ın Vodafone’da geliştirdiği sistemleri, oyunlarını ve kariyerini anlatabilirim. Soruların bu cihazda kalır."
                    : "Hi! Ask me about Burak’s work at Vodafone, games and career. Your questions stay on this device."}
                </p>
                {history.map(({ q, topic }, i) => {
                  const id = topic?.id || "contact";
                  const item =
                    topic?.item ||
                    (id === "games" && /fusion|dungeon/i.test(q) ? games[1] : undefined);
                  const reopen = topic?.action === "lookup" && i === history.length - 1;
                  return (
                    <React.Fragment key={i}>
                      <p className="query">{q}</p>
                      <p>
                        {answer(topic)}
                        {reopen ? (
                          <button onClick={() => ask(tr ? "Kaydı yeniden aç" : "Reopen ticket")}>
                            {tr ? "Kaydı yeniden aç" : "Reopen ticket"}{" "}
                            <LuArrowUpRight aria-hidden="true" />
                          </button>
                        ) : (
                          <button onClick={() => go(id, item)}>
                            {labels[id]} <LuArrowUpRight />
                          </button>
                        )}
                      </p>
                    </React.Fragment>
                  );
                })}
              </div>
              <div className="examples">
                {questions.map((q) => (
                  <button key={q} onClick={() => ask(q)}>
                    {q}
                  </button>
                ))}
                <DownloadCV tr={tr} />
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  ask(e.currentTarget.elements.query.value);
                  e.currentTarget.reset();
                }}
              >
                <input
                  name="query"
                  maxLength="300"
                  autoComplete="off"
                  aria-label={title}
                  placeholder={tr ? "Bir soru yaz…" : "Ask a question…"}
                  required
                />
                <button aria-label={tr ? "Gönder" : "Send"}>
                  <LuArrowUp />
                </button>
              </form>
            </div>
            {expanded && <Flow {...{ tr, last, labels, speaking, speak, notice }} />}
          </div>
        </div>
      </dialog>
    </>
  );
}
