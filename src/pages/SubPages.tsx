import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Mail,
  Phone,
  Plus,
} from "lucide-react";
import { LEADER_PROFILE, SOCIAL_LINKS } from "../data/campaignData";
import { useLanguage } from "../i18n/LanguageContext";
import {
  AnimatedProgress,
  CounterPro,
  RevealBlock,
} from "../components/MotionPrimitives";
import { AgendaSpotlightSection } from "../components/AgendaSpotlightSection";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  XLogoIcon,
} from "../components/SocialIcons";
import "./SubPages.css";

const PageHeader: React.FC<{
  eyebrow: string;
  title: string;
  subtitle: string;
}> = ({ eyebrow, title, subtitle }) => (
  <section className="sub-hero">
    <div className="container sub-hero__inner">
      <motion.span
        className="eyebrow"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        {eyebrow}
      </motion.span>
      <motion.h1
        className="display-xl sub-hero__title"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0, duration: 0.75, delay: 0.1 }}
      >
        {title}
      </motion.h1>
      <motion.p
        className="sub-hero__sub"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0, duration: 0.75, delay: 0.22 }}
      >
        {subtitle}
      </motion.p>
    </div>
  </section>
);

/* ---------------- ABOUT PAGE ---------------- */
export const AboutPage: React.FC = () => {
  const { t, data } = useLanguage();
  const s = t.subpages;

  return (
    <div>
      <PageHeader
        eyebrow={s.aboutEyebrow}
        title={s.aboutTitle}
        subtitle={s.aboutSub}
      />

      <section className="sub-section sub-section--white section-pad">
        <div className="container about-bio-grid">
          <div className="about-bio-media">
            <img
              src="/images/girish-portrait.png"
              alt={data.leaderName}
              className="about-bio-img"
            />
          </div>
          <div className="about-bio-copy">
            <span className="eyebrow">{s.bioEyebrow}</span>
            <h2 className="display-lg" style={{ margin: "12px 0 18px" }}>
              {s.bioHeading}
            </h2>
            <p className="sub-p">{s.bioP1}</p>
            <p className="sub-p">{s.bioP2}</p>

            <div className="bio-facts">
              <div className="bio-fact">
                <span className="bio-fact__label">{s.educationLabel}</span>
                <span className="bio-fact__val">{s.educationVal}</span>
              </div>
              <div className="bio-fact">
                <span className="bio-fact__label">{s.residenceLabel}</span>
                <span className="bio-fact__val">{s.residenceVal}</span>
              </div>
              <div className="bio-fact">
                <span className="bio-fact__label">{s.officialRefLabel}</span>
                <a
                  href={SOCIAL_LINKS.wikipedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bio-fact__link"
                >
                  {s.wikiBio} <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sub-section sub-section--cream section-pad">
        <div className="container">
          <div style={{ marginBottom: 44 }}>
            <span className="eyebrow">{s.coreValues}</span>
            <h2 className="display-lg" style={{ marginTop: 12 }}>
              {s.whatWeStandFor}
            </h2>
          </div>
          <div className="stands-grid">
            {data.standsFor.map((item) => (
              <div key={item.num} className="stands-card">
                <span className="stands-card__num">{item.num}</span>
                <h3 className="stands-card__title">{item.title}</h3>
                <p className="stands-card__desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="timeline" className="sub-section sub-section--white section-pad">
        <div className="container">
          <div style={{ marginBottom: 44 }}>
            <span className="eyebrow">{s.serviceRecord}</span>
            <h2 className="display-lg" style={{ marginTop: 12 }}>
              {s.timelineTitle}
            </h2>
          </div>
          <div className="timeline-list">
            {data.careerTimeline.map((item, idx) => (
              <RevealBlock key={item.year} delay={idx * 0.06} y={22}>
                <div className="timeline-row">
                  <div className="timeline-row__year">{item.year}</div>
                  <div className="timeline-row__body">
                    <h3>{item.role}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <section className="sub-section sub-section--stone section-pad">
        <div className="container">
          <div className="section-row-head">
            <div>
              <span className="eyebrow">{s.gpccOrgEyebrow}</span>
              <h2 className="display-lg">{s.meetOrgTitle}</h2>
            </div>
            <Link to="/team" className="btn-pill btn-pill--outline">
              {s.viewFullStructure} <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="team-grid">
            {data.teamMembers.map((member) => (
              <div key={member.name} className="team-card">
                <span className="team-card__region">{member.region}</span>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
                <p className="team-card__bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- EVENTS PAGE & DETAIL ---------------- */
export const EventsPage: React.FC = () => {
  const { t, data } = useLanguage();
  const [filter, setFilter] = useState<"All" | "North Goa" | "South Goa">("All");
  const filtered =
    filter === "All" ? data.events : data.events.filter((e) => e.district === filter);

  const tabs: { id: "All" | "North Goa" | "South Goa"; label: string }[] = [
    { id: "All", label: t.subpages.allFilter },
    { id: "North Goa", label: t.subpages.northGoa },
    { id: "South Goa", label: t.subpages.southGoa },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t.subpages.eventsPageEyebrow}
        title={t.subpages.eventsPageTitle}
        subtitle={t.subpages.eventsPageSub}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container">
          <div className="filter-bar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`filter-pill ${filter === tab.id ? "is-active" : ""}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="cards-3col">
            {filtered.map((ev) => (
              <article key={ev.slug} className="event-card">
                <Link to={`/events/${ev.slug}`} className="event-card__media">
                  <img src={ev.image} alt={ev.title} className="event-card__img" />
                  <span className="event-card__badge">
                    {ev.district === "North Goa"
                      ? t.subpages.northGoa
                      : t.subpages.southGoa}
                  </span>
                </Link>
                <div className="event-card__body">
                  <div className="event-card__meta">
                    <span>
                      <Calendar size={14} /> {ev.date}
                    </span>
                    <span>
                      <Clock size={14} /> {ev.time}
                    </span>
                  </div>
                  <h3 className="event-card__title">
                    <Link to={`/events/${ev.slug}`}>{ev.title}</Link>
                  </h3>
                  <p className="event-card__summary">{ev.summary}</p>
                  <div className="event-card__meta" style={{ marginBottom: 16 }}>
                    <span>
                      <MapPin size={14} /> {ev.location}
                    </span>
                  </div>
                  <Link
                    to={`/events/${ev.slug}`}
                    className="btn-pill btn-pill--primary event-card__btn"
                  >
                    <span>{t.events.rsvpDetails}</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const EventDetailPage: React.FC = () => {
  const { t, data } = useLanguage();
  const { slug } = useParams();
  const event = data.events.find((e) => e.slug === slug) || data.events[0];
  const [rsvpDone, setRsvpDone] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const districtLabel =
    event.district === "North Goa" ? t.subpages.northGoa : t.subpages.southGoa;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setRsvpDone(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow={`${event.category} · ${districtLabel}`}
        title={event.title}
        subtitle={`${event.date} · ${event.time} — ${event.location}`}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container detail-grid">
          <div>
            <Link to="/events" className="back-link">
              <ArrowLeft size={16} /> {t.events.backToAll}
            </Link>
            <div className="detail-cover">
              <img src={event.image} alt={event.title} />
            </div>
            <h2 className="display-md" style={{ margin: "28px 0 14px" }}>
              {t.events.aboutSabha}
            </h2>
            <p className="sub-p">{event.summary}</p>
            <h3 className="display-md" style={{ fontSize: 28, margin: "28px 0 12px" }}>
              {t.events.programAgenda}
            </h3>
            <ul className="agenda-list">
              {event.agenda.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <aside className="rsvp-box">
            <span className="eyebrow">{t.events.confirmAttendance}</span>
            <h3 className="display-md" style={{ fontSize: 32, margin: "10px 0 8px" }}>
              {t.events.registerFree}
            </h3>
            <p className="sub-p" style={{ fontSize: 15 }}>
              {t.events.registerSub}
            </p>
            {rsvpDone ? (
              <div className="success-box">
                <CheckCircle2 size={28} color="#138808" />
                <h4>{t.events.confirmedTitle}</h4>
                <p>
                  {t.events.confirmedMsgBefore}
                  <strong>{name}</strong>
                  {t.events.confirmedMsgMid}
                  <strong>{event.location}</strong>
                  {t.events.confirmedMsgAfter}
                  {event.date}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="clean-form">
                <label className="form-field">
                  <span>{t.events.fullName}</span>
                  <input
                    type="text"
                    required
                    placeholder={t.events.fullName}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="form-field">
                  <span>{t.events.phoneNumber}</span>
                  <input
                    type="tel"
                    required
                    placeholder={t.events.phonePlaceholder}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
                <button
                  type="submit"
                  className="btn-pill btn-pill--saffron"
                  style={{ width: "100%" }}
                >
                  {t.events.confirmSeat} <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
};

/* ---------------- NEWS PAGE & DETAIL ---------------- */
export const NewsPage: React.FC = () => {
  const { t, data } = useLanguage();
  const [cat, setCat] = useState("All");
  const list =
    cat === "All"
      ? data.newsStories
      : data.newsStories.filter((n) => n.category === cat);

  return (
    <div>
      <PageHeader
        eyebrow={t.subpages.newsPageEyebrow}
        title={t.subpages.newsPageTitle}
        subtitle={t.subpages.newsPageSub}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container">
          <div className="filter-bar">
            {data.newsCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`filter-pill ${cat === c.id ? "is-active" : ""}`}
                onClick={() => setCat(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="cards-3col">
            {list.map((story) => {
              const catLabel =
                data.newsCategories.find((c) => c.id === story.category)?.label ??
                story.category;
              return (
                <Link key={story.slug} to={`/news/${story.slug}`} className="news-card">
                  <div className="news-card__media">
                    <img src={story.image} alt={story.title} className="news-card__img" />
                  </div>
                  <div className="news-card__body">
                    <span className="news-card__tag">{catLabel}</span>
                    <h3 className="news-card__title">{story.title}</h3>
                    <p className="sub-p" style={{ fontSize: 14, marginBottom: 4 }}>
                      {story.excerpt}
                    </p>
                    <span className="news-card__date">
                      {story.date} · {story.readTime}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export const NewsDetailPage: React.FC = () => {
  const { t, data } = useLanguage();
  const { slug } = useParams();
  const story =
    data.newsStories.find((s) => s.slug === slug) || data.newsStories[0];
  const catLabel =
    data.newsCategories.find((c) => c.id === story.category)?.label ??
    story.category;

  return (
    <div>
      <PageHeader
        eyebrow={`${catLabel} · ${story.date}`}
        title={story.title}
        subtitle={story.excerpt}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container article-narrow">
          <Link to="/news" className="back-link">
            <ArrowLeft size={16} /> {t.news.backToAll}
          </Link>
          <div className="detail-cover" style={{ marginBottom: 32 }}>
            <img
              src={story.image}
              alt={story.title}
              style={{ objectPosition: "top center" }}
            />
          </div>
          {story.content.map((para, idx) => (
            <p key={idx} className="article-para">
              {para}
            </p>
          ))}
          <div className="article-footer-cta">
            <p>{t.news.followLive}</p>
            <div className="faq-socials">
              <a href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer">
                {t.social.xHandle}
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer">
                {t.social.facebook}
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                {t.social.instagram}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- CONTACT / JOIN PAGE ---------------- */
export const ContactPage: React.FC = () => {
  const { t, data } = useLanguage();
  const s = t.subpages;
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [constIdx, setConstIdx] = useState(0);
  const [roleIdx, setRoleIdx] = useState(0);
  const [message, setMessage] = useState("");

  const selectedConstituency =
    data.constituencies[constIdx] ?? data.constituencies[0];
  const selectedRole = data.helpRoles[roleIdx] ?? data.helpRoles[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow={s.contactEyebrow}
        title={s.contactTitle}
        subtitle={s.contactSub}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">{s.gpccHq}</span>
            <h2 className="display-md" style={{ margin: "12px 0 18px" }}>
              {s.directChannels}
            </h2>
            <div className="faq-contact-box" style={{ marginBottom: 28 }}>
              <div className="faq-contact-row">
                <MapPin size={18} />
                <span>{data.officeAddress}</span>
              </div>
              <div className="faq-contact-row">
                <Phone size={18} />
                <span>{LEADER_PROFILE.phone}</span>
              </div>
              <div className="faq-contact-row">
                <Mail size={18} />
                <a href={`mailto:${LEADER_PROFILE.email}`}>{LEADER_PROFILE.email}</a>
              </div>
            </div>

            <h3 className="display-md" style={{ fontSize: 28, marginBottom: 14 }}>
              {s.officialHandles}
            </h3>
            <div className="social-stack">
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-link"
              >
                <div className="social-card-link__left">
                  <span className="social-card-badge social-icon-btn--x">
                    <XLogoIcon size={16} />
                  </span>
                  <div>
                    <strong>{t.social.xTwitter}</strong>
                    <span>@girishgoaINC</span>
                  </div>
                </div>
                <ArrowUpRight size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-link"
              >
                <div className="social-card-link__left">
                  <span className="social-card-badge social-icon-btn--facebook">
                    <FacebookLogoIcon size={17} />
                  </span>
                  <div>
                    <strong>{t.social.facebook}</strong>
                    <span>/GirishChodankarGoa</span>
                  </div>
                </div>
                <ArrowUpRight size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-link"
              >
                <div className="social-card-link__left">
                  <span className="social-card-badge social-icon-btn--instagram">
                    <InstagramLogoIcon size={17} />
                  </span>
                  <div>
                    <strong>{t.social.instagram}</strong>
                    <span>@girishgoainc</span>
                  </div>
                </div>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div className="rsvp-box">
            <span className="eyebrow">{s.joinEyebrow}</span>
            <h3 className="display-md" style={{ fontSize: 34, margin: "10px 0 16px" }}>
              {s.sendMsgTitle}
            </h3>
            {submitted ? (
              <div className="success-box">
                <CheckCircle2 size={32} color="#138808" />
                <h4>{s.thankYouStanding}</h4>
                <p>
                  {s.recordedMsgBefore}
                  <strong>{selectedConstituency}</strong> ({selectedRole})
                  {s.recordedMsgAfter}
                </p>
                <button
                  type="button"
                  className="btn-pill btn-pill--outline"
                  onClick={() => setSubmitted(false)}
                >
                  {s.submitAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="clean-form">
                <label className="form-field">
                  <span>{s.yourName}</span>
                  <input
                    type="text"
                    required
                    placeholder={t.events.fullName}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="form-field">
                  <span>{t.support.emailOrMobile}</span>
                  <input
                    type="text"
                    required
                    placeholder={s.contactPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <div className="form-row-2">
                  <label className="form-field">
                    <span>{s.goaConstituency}</span>
                    <select
                      value={constIdx}
                      onChange={(e) => setConstIdx(Number(e.target.value))}
                    >
                      {data.constituencies.map((c, idx) => (
                        <option key={idx} value={idx}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    <span>{s.howToHelp}</span>
                    <select
                      value={roleIdx}
                      onChange={(e) => setRoleIdx(Number(e.target.value))}
                    >
                      {data.helpRoles.map((r, idx) => (
                        <option key={idx} value={idx}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="form-field">
                  <span>{s.messageLabel}</span>
                  <textarea
                    rows={4}
                    placeholder={s.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>
                <button
                  type="submit"
                  className="btn-pill btn-pill--primary"
                  style={{ width: "100%" }}
                >
                  {s.submitBtn} <ArrowUpRight size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- SUPPORT / DONATIONS PAGE ---------------- */
export const SupportPage: React.FC = () => {
  const { t, data } = useLanguage();
  const [selectedTierIdx, setSelectedTierIdx] = useState(1);
  const [supporterName, setSupporterName] = useState("");
  const [pledged, setPledged] = useState(false);

  const tiers = t.support.tiers;
  const selectedTier = tiers[selectedTierIdx] ?? tiers[1];

  return (
    <div>
      <PageHeader
        eyebrow={t.support.eyebrow}
        title={t.support.pageTitle}
        subtitle={t.support.pageSub}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container support-wrap">
          <div className="support-card">
            <div className="support-card__header">
              <span className="support-card__label">{t.support.enrolledLabel}</span>
              <span className="support-card__status">
                {t.support.constituenciesActive}
              </span>
            </div>
            <div className="support-card__figure">
              <CounterPro from={12000} to={32450} duration={1.8} suffix="+" />
            </div>
            <div className="support-card__goal-row">
              <span>{t.support.goalText}</span>
              <span className="support-card__pct">{t.support.reachedText}</span>
            </div>
            <AnimatedProgress targetPercent={65} />
            <p className="sub-p" style={{ fontSize: 15 }}>
              {t.support.pageCardDesc}
            </p>
            <div className="vision-cards" style={{ marginTop: 22 }}>
              {data.visionPillars.map((v) => (
                <div key={v.number} className="mini-pillar">
                  <strong>{v.number}</strong>
                  <span>{v.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rsvp-box">
            <span className="eyebrow">{t.support.pledgeEyebrow}</span>
            <h3 className="display-md" style={{ fontSize: 32, margin: "10px 0 16px" }}>
              {t.support.chooseContribution}
            </h3>
            {pledged ? (
              <div className="success-box">
                <CheckCircle2 size={32} color="#138808" />
                <h4>{t.support.thankYouTitle}</h4>
                <p>
                  <strong>{supporterName || data.leaderName}</strong> —{" "}
                  {t.support.thankYouMsgBefore}
                  <strong>{selectedTier}</strong>
                  {t.support.thankYouMsgAfter}
                </p>
                <button
                  type="button"
                  className="btn-pill btn-pill--outline"
                  onClick={() => setPledged(false)}
                >
                  {t.support.makeAnother}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPledged(true);
                }}
                className="clean-form"
              >
                <div className="tier-grid">
                  {tiers.map((tier, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`tier-btn ${selectedTierIdx === idx ? "is-selected" : ""}`}
                      onClick={() => setSelectedTierIdx(idx)}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
                <label className="form-field">
                  <span>{t.support.yourFullName}</span>
                  <input
                    type="text"
                    required
                    placeholder={t.events.fullName}
                    value={supporterName}
                    onChange={(e) => setSupporterName(e.target.value)}
                  />
                </label>
                <label className="form-field">
                  <span>{t.support.emailOrMobile}</span>
                  <input type="text" required placeholder={t.support.emailOrMobile} />
                </label>
                <button
                  type="submit"
                  className="btn-pill btn-pill--saffron"
                  style={{ width: "100%" }}
                >
                  {t.support.recordPledge} ({selectedTier}) <ArrowUpRight size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- TEAM, TESTIMONIALS, FAQ, AGENDA, LEGAL, 404 ---------------- */
export const TeamPage: React.FC = () => {
  const { t, data } = useLanguage();
  return (
    <div>
      <PageHeader
        eyebrow={t.subpages.teamEyebrow}
        title={t.subpages.teamTitle}
        subtitle={t.subpages.teamSub}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container team-grid">
          {data.teamMembers.map((m) => (
            <div key={m.name} className="team-card">
              <span className="team-card__region">{m.region}</span>
              <h3 className="team-card__name">{m.name}</h3>
              <p className="team-card__role">{m.role}</p>
              <p className="team-card__bio">{m.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const TestimonialsPage: React.FC = () => {
  const { t, data } = useLanguage();
  return (
    <div>
      <PageHeader
        eyebrow={t.subpages.storiesPageEyebrow}
        title={t.stories.title}
        subtitle={t.subpages.storiesPageSub}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container cards-3col">
          {data.testimonials.map((item) => (
            <article key={item.id} className="voice-tile">
              <img src={item.avatar} alt={item.name} className="voice-tile__img" />
              <blockquote className="voice-tile__quote">{item.quote}</blockquote>
              <p className="story-card__name">{item.name}</p>
              <p className="story-card__meta">
                {item.role} · {item.location}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export const FaqPage: React.FC = () => {
  const { t, data } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div>
      <PageHeader
        eyebrow={t.subpages.faqPageEyebrow}
        title={t.faq.title}
        subtitle={t.subpages.faqPageSub}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container article-narrow">
          <div className="faq-right">
            {data.faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-item__trigger"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon">
                      <Plus size={18} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="faq-item__answer">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export const LegalPage: React.FC<{ kind: "privacy" | "terms" }> = ({ kind }) => {
  const { t, data } = useLanguage();
  const s = t.subpages;
  return (
    <div>
      <PageHeader
        eyebrow={s.legalEyebrow}
        title={kind === "privacy" ? s.privacyTitle : s.termsTitle}
        subtitle={kind === "privacy" ? s.privacySub : s.termsSub}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container article-narrow">
          <p className="article-para">
            {kind === "privacy" ? s.privacyBody : s.termsBody}
          </p>
          <p className="article-para">
            {s.legalContact}
            {data.officeAddress} ({LEADER_PROFILE.email}).
          </p>
        </div>
      </section>
    </div>
  );
};

export const AgendaPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div>
      <PageHeader
        eyebrow={t.subpages.agendaPageEyebrow}
        title={t.subpages.agendaPageTitle}
        subtitle={t.subpages.agendaPageSub}
      />
      <AgendaSpotlightSection />
    </div>
  );
};

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section
      className="sub-hero"
      style={{ minHeight: "65vh", display: "flex", alignItems: "center" }}
    >
      <div className="container sub-hero__inner" style={{ textAlign: "center" }}>
        <span className="eyebrow">{t.subpages.notFoundEyebrow}</span>
        <h1 className="display-xl sub-hero__title">{t.subpages.notFoundTitle}</h1>
        <p className="sub-hero__sub" style={{ margin: "0 auto 28px" }}>
          {t.subpages.notFoundSub}
        </p>
        <Link to="/" className="btn-pill btn-pill--primary">
          {t.subpages.backToHome} <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
};
