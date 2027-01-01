import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { CongressEmblem } from "./CongressEmblem";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLanguage } from "../i18n/LanguageContext";
import "./Navbar.css";

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { t, data } = useLanguage();

  const navItems = [
    { label: t.nav.home, to: "/" },
    { label: t.nav.about, to: "/about" },
    { label: t.nav.agenda, to: "/agenda" },
    { label: t.nav.events, to: "/events" },
    { label: t.nav.news, to: "/news" },
    { label: t.nav.contact, to: "/contact" },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-header__pill">
        <div className="site-header__tricolor" aria-hidden="true" />
        <Link to="/" className="site-brand" aria-label={data.leaderName}>
          <CongressEmblem size={36} variant="tricolor" />
          <div className="site-brand__text">
            <span className="site-brand__name">{data.leaderName}</span>
            <span className="site-brand__party">{t.nav.partyTag}</span>
          </div>
        </Link>

        <nav className="site-nav" aria-label={t.nav.primaryNavLabel}>
          <ul className="site-nav__list">
            {navItems.map((item) => (
              <li key={item.to} className="site-nav__item">
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `site-nav__link ${isActive ? "is-active" : ""}`
                  }
                >
                  <span className="site-nav__dot" aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <LanguageSwitcher variant="pill" />

          <Link to="/donations" className="btn-pill btn-pill--saffron site-header__cta">
            <span>{t.nav.supportCta}</span>
            <ArrowUpRight size={15} />
          </Link>

          <button
            type="button"
            className="site-header__burger"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <LanguageSwitcher variant="mobile" />
          <ul className="mobile-drawer__list">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `mobile-drawer__link ${isActive ? "is-active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-drawer__footer">
            <Link
              to="/donations"
              className="btn-pill btn-pill--saffron"
              style={{ width: "100%" }}
            >
              {t.nav.supportMobileCta}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
