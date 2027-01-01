import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LANGUAGES, type LangCode } from "../i18n/translations";
import { useLanguage } from "../i18n/LanguageContext";
import "./LanguageSwitcher.css";

export const LanguageSwitcher: React.FC<{ variant?: "pill" | "mobile" }> = ({
  variant = "pill",
}) => {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const current = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleSelect = (code: LangCode) => {
    setLang(code);
    setOpen(false);
  };

  if (variant === "mobile") {
    return (
      <div className="lang-mobile">
        <div className="lang-mobile__label">
          <Globe size={15} />
          <span>{t.nav.languageLabel}</span>
        </div>
        <div className="lang-mobile__grid" role="group" aria-label={t.nav.languageLabel}>
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              className={`lang-mobile__btn ${item.code === lang ? "is-active" : ""}`}
              onClick={() => setLang(item.code)}
            >
              {item.nativeName}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="lang-switcher">
      <button
        type="button"
        className="lang-switcher__trigger"
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.nav.languageLabel}: ${current.nativeName}`}
      >
        <Globe size={15} />
        <span>{current.short}</span>
        <ChevronDown
          size={14}
          className={`lang-switcher__chev ${open ? "is-open" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="lang-switcher__menu"
            role="listbox"
            aria-label={t.nav.languageLabel}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {LANGUAGES.map((item) => {
              const active = item.code === lang;
              return (
                <li key={item.code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    className={`lang-switcher__option ${active ? "is-active" : ""}`}
                    onClick={() => handleSelect(item.code)}
                  >
                    <span className="lang-switcher__names">
                      <strong>{item.nativeName}</strong>
                      <small>{item.name}</small>
                    </span>
                    {active && <Check size={15} className="lang-switcher__check" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};
