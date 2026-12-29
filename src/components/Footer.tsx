import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { CongressEmblem } from "./CongressEmblem";
import { LEADER_PROFILE, SOCIAL_LINKS } from "../data/campaignData";
import "./Footer.css";

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div
        className="site-footer__bg"
        style={{ backgroundImage: "url(/images/footer-flag-bg.jpg)" }}
        aria-hidden="true"
      />
      <div className="site-footer__overlay" aria-hidden="true" />
      <div className="tricolor-bar" style={{ position: "relative", zIndex: 2 }} />
      <div className="site-footer__container">
        <div className="site-footer__top">
          {/* Left Identity Column */}
          <div className="site-footer__brand-col">
            <Link to="/" className="site-footer__brand">
              <CongressEmblem size={38} variant="light" />
              <span>{LEADER_PROFILE.name}</span>
            </Link>
            <p className="site-footer__bio">
              President, Goa Pradesh Congress Committee (INC) &amp; Permanent Invitee to
              the Congress Working Committee. Dedicated to Goan youth, land protection,
              and transparent grassroots governance across all 40 constituencies.
            </p>

            <div className="site-footer__socials" aria-label="Official Social Profiles">
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                X / @girishgoaINC <ArrowUpRight size={14} />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Facebook <ArrowUpRight size={14} />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Instagram <ArrowUpRight size={14} />
              </a>
              <a
                href={SOCIAL_LINKS.wikipedia}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                Wikipedia <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Right 3 Columns matching Politia */}
          <div className="site-footer__links-grid">
            <div className="site-footer__col">
              <h4 className="site-footer__col-title">Leadership</h4>
              <ul className="site-footer__list">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/team">Our Team</Link>
                </li>
                <li>
                  <Link to="/testimonials">Community Stories</Link>
                </li>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h4 className="site-footer__col-title">Navigate</h4>
              <ul className="site-footer__list">
                <li>
                  <Link to="/events">Events</Link>
                </li>
                <li>
                  <Link to="/events/goa-youth-jobs-town-hall-panaji">
                    Featured Town Hall
                  </Link>
                </li>
                <li>
                  <Link to="/news">News &amp; Updates</Link>
                </li>
                <li>
                  <Link to="/news/girish-chodankar-gpcc-president-goa-congress-revival">
                    Featured Story
                  </Link>
                </li>
                <li>
                  <Link to="/donations">Support Movement</Link>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h4 className="site-footer__col-title">Resources</h4>
              <ul className="site-footer__list">
                <li>
                  <Link to="/faq">FAQ</Link>
                </li>
                <li>
                  <Link to="/news">Press Releases</Link>
                </li>
                <li>
                  <Link to="/about#timeline">Political Journey</Link>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.googleSearch}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Public Profile
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Politia-style editorial portrait + oversized serif watermark band */}
        <div className="site-footer__showcase">
          <div className="site-footer__wordmark">
            <span className="site-footer__eyebrow">Indian National Congress · Goa</span>
            <p className="site-footer__giant-name">Girish Chodankar</p>
            <p className="site-footer__office">{LEADER_PROFILE.officeAddress}</p>
          </div>
          <div className="site-footer__portrait-wrap">
            <img
              src="/images/girish-portrait.png"
              alt="Girish Chodankar at Congress Headquarters"
              className="site-footer__portrait"
              loading="lazy"
            />
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} Girish Chodankar · Goa Pradesh Congress
            Committee (INC).
          </p>
          <div className="site-footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
