import React from "react";
import { Link } from "react-router-dom";
import { CongressEmblem } from "./CongressEmblem";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  WikipediaLogoIcon,
  XLogoIcon,
} from "./SocialIcons";
import { SOCIAL_LINKS } from "../data/campaignData";
import { useLanguage } from "../i18n/LanguageContext";
import "./Footer.css";

export const Footer: React.FC = () => {
  const { t, data } = useLanguage();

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
          <div className="site-footer__brand-col">
            <Link to="/" className="site-footer__brand">
              <CongressEmblem size={38} variant="light" />
              <span>{data.leaderName}</span>
            </Link>
            <p className="site-footer__bio">{t.footer.bio}</p>

            <div
              className="site-footer__socials"
              aria-label={t.social.officialProfilesLabel}
            >
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-icon-btn--x"
                aria-label={t.social.xHandle}
                title={t.social.xHandle}
              >
                <XLogoIcon size={17} />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-icon-btn--facebook"
                aria-label={t.social.facebook}
                title={t.social.facebook}
              >
                <FacebookLogoIcon size={19} />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-icon-btn--instagram"
                aria-label={t.social.instagram}
                title={t.social.instagram}
              >
                <InstagramLogoIcon size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.wikipedia}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon-btn social-icon-btn--wikipedia"
                aria-label={t.social.wikipedia}
                title={t.social.wikipedia}
              >
                <WikipediaLogoIcon size={19} />
              </a>
            </div>
          </div>

          <div className="site-footer__links-grid">
            <div className="site-footer__col">
              <h4 className="site-footer__col-title">{t.footer.leadershipCol}</h4>
              <ul className="site-footer__list">
                <li>
                  <Link to="/">{t.nav.home}</Link>
                </li>
                <li>
                  <Link to="/about">{t.nav.about}</Link>
                </li>
                <li>
                  <Link to="/team">{t.footer.ourTeam}</Link>
                </li>
                <li>
                  <Link to="/testimonials">{t.footer.communityStories}</Link>
                </li>
                <li>
                  <Link to="/contact">{t.nav.contact}</Link>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h4 className="site-footer__col-title">{t.footer.navigateCol}</h4>
              <ul className="site-footer__list">
                <li>
                  <Link to="/events">{t.nav.events}</Link>
                </li>
                <li>
                  <Link to="/events/goa-youth-jobs-town-hall-panaji">
                    {t.footer.featuredTownHall}
                  </Link>
                </li>
                <li>
                  <Link to="/news">{t.nav.news}</Link>
                </li>
                <li>
                  <Link to="/news/girish-chodankar-gpcc-president-goa-congress-revival">
                    {t.footer.featuredStory}
                  </Link>
                </li>
                <li>
                  <Link to="/donations">{t.footer.supportMovement}</Link>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h4 className="site-footer__col-title">{t.footer.resourcesCol}</h4>
              <ul className="site-footer__list">
                <li>
                  <Link to="/faq">{t.footer.faq}</Link>
                </li>
                <li>
                  <Link to="/news">{t.footer.pressReleases}</Link>
                </li>
                <li>
                  <Link to="/about#timeline">{t.footer.politicalJourney}</Link>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.googleSearch}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.footer.publicProfile}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__showcase">
          <div className="site-footer__wordmark">
            <span className="site-footer__eyebrow">{t.nav.partyTag}</span>
            <p className="site-footer__giant-name">{data.leaderName}</p>
            <p className="site-footer__office">{data.officeAddress}</p>
          </div>
          <div className="site-footer__portrait-wrap">
            <img
              src="/images/girish-portrait.png"
              alt={data.leaderName}
              className="site-footer__portrait"
              loading="lazy"
            />
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p className="site-footer__credit">
            {t.footer.designedBy} <strong>RAJCOSMOS</strong>
          </p>
          <div className="site-footer__legal">
            <Link to="/privacy-policy">{t.footer.privacyPolicy}</Link>
            <Link to="/terms-and-conditions">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
