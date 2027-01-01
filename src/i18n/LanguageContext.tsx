import React, { createContext, useContext, useEffect, useState } from "react";
import {
  UI_TRANSLATIONS,
  type LangCode,
  type UiStrings,
} from "./translations";
import {
  getLocalizedCampaignData,
  type LocalizedCampaignData,
} from "./dataTranslations";

interface LanguageContextValue {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  t: UiStrings;
  data: LocalizedCampaignData;
}

const STORAGE_KEY = "girish_goa_inc_lang";
const VALID_LANGS: LangCode[] = ["en", "hi", "mr", "kok"];

function getInitialLang(): LangCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as LangCode | null;
    if (saved && VALID_LANGS.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return "en";
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: UI_TRANSLATIONS.en,
  data: getLocalizedCampaignData("en"),
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<LangCode>(getInitialLang);

  const setLang = (code: LangCode) => {
    const safeCode = VALID_LANGS.includes(code) ? code : "en";
    setLangState(safeCode);
    try {
      window.localStorage.setItem(STORAGE_KEY, safeCode);
    } catch {
      // Ignore storage access errors
    }
  };

  const t = UI_TRANSLATIONS[lang] ?? UI_TRANSLATIONS.en;
  const data = getLocalizedCampaignData(lang);

  useEffect(() => {
    document.documentElement.lang = lang === "kok" ? "kok" : lang;
    document.title = t.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute("content", t.meta.description);
    }
  }, [lang, t]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, data }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
