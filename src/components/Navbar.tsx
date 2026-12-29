import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { CongressEmblem } from "./CongressEmblem";
import "./Navbar.css";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Agenda", to: "/agenda" },
  { label: "Events", to: "/events" },
  { label: "News", to: "/news" },
  { label: "Contact", to: "/contact" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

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
        <Link to="/" className="site-brand" aria-label="Girish Chodankar Home">
          <CongressEmblem size={36} variant="tricolor" />
          <div className="site-brand__text">
            <span className="site-brand__name">Girish Chodankar</span>
            <span className="site-brand__party">Indian National Congress · Goa</span>
          </div>
        </Link>

        <nav className="site-nav" aria-label="Primary Navigation">
          <ul className="site-nav__list">
            {NAV_ITEMS.map((item) => (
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
          <Link to="/donations" className="btn-pill btn-pill--saffron site-header__cta">
            <span>Support INC</span>
            <ArrowUpRight size={15} />
          </Link>

          <button
            type="button"
            className="site-header__burger"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-drawer__list">
            {NAV_ITEMS.map((item) => (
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
              Support Movement
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
