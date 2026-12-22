import React, { useEffect, useState } from "react";
import { LuLink2, LuCheck, LuArrowUpRight, LuChevronDown } from "react-icons/lu";
import { roleLink, roles } from "./roles";

export default function RolePicker({ tr, lang, role, choose, apply }) {
  const [copied, mark] = useState("");
  const link = roleLink(window.location.href, role);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => mark(""), 3500);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
      mark("done");
    } catch {
      mark("manual");
    }
  }
  return (
    <div className="role-picker">
      <label htmlFor="role-option">{tr ? "Pozisyona göre incele" : "Explore by role"}</label>
      <div className="role-actions">
        <div>
          <select
            id="role-option"
            value={role}
            onChange={(e) => {
              mark("");
              choose(e.target.value);
            }}
          >
            {Object.entries(roles).map(([key, info]) => (
              <option key={key} value={key}>
                {info.label[lang]}
              </option>
            ))}
          </select>
          <LuChevronDown />
        </div>
        <button type="button" onClick={apply}>
          {tr ? "Görünümü aç" : "Open view"}
          <LuArrowUpRight />
        </button>
        <button
          type="button"
          aria-label={tr ? "Pozisyon bağlantısını kopyala" : "Copy role link"}
          title={tr ? "Bağlantıyı kopyala" : "Copy link"}
          onClick={copy}
        >
          {copied === "done" ? <LuCheck /> : <LuLink2 />}
        </button>
      </div>
      <div role="status">
        {copied === "done" ? (
          tr ? (
            "Bağlantı kopyalandı"
          ) : (
            "Link copied"
          )
        ) : copied === "manual" ? (
          <input
            aria-label={tr ? "Bağlantı" : "Link"}
            value={link}
            readOnly
            onFocus={(e) => e.target.select()}
          />
        ) : null}
      </div>
    </div>
  );
}
