import React, { createContext, useState, useContext, useEffect } from "react";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem("bfk-language") === "tr" ? "tr" : "en",
  );
  const toggleLanguage = () => setLanguage((prev) => (prev === "en" ? "tr" : "en"));
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("bfk-language", language);
    document.title =
      "Burak Fevzi Kar | " +
      (language === "tr"
        ? "Yazılım Mühendisi ve Oyun Geliştirici"
        : "Software Engineer & Game Developer");
  }, [language]);
  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>{children}</LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
