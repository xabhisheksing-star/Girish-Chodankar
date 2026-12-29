import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Plus,
} from "lucide-react";
import {
  EVENTS,
  FAQS,
  HERO_DATA,
  INVOLVEMENT_TRACKS,
  LEADER_PROFILE,
  NEWS_STORIES,
  QUOTE_DATA,
  SOCIAL_LINKS,
  TESTIMONIALS,
  VISION_PILLARS,
} from "../data/campaignData";
import {
  CongressEmblem,
  CongressHandWatermark,
  TricolorQuoteMark,
} from "../components/CongressEmblem";
import { AgendaSpotlightSection } from "../components/AgendaSpotlightSection";
import {
  AnimatedProgress,
  CounterPro,
  ParallaxFrame,
  RevealBlock,
} from "../components/MotionPrimitives";
import "./HomePage.css";

export const HomePage: React.FC = () => {
  const [expandedPillar, setExpandedPillar] = useState<string | null>("01");
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const heroWrapRef = useRef<HTMLDivElement>(null);

  // Scroll-linked subtle scale & dim as the 2nd sheet slides up over the sticky Hero
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroWrapRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(heroScroll, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(heroScroll, [0, 0.85, 1], [1, 0.72, 0.35]);

  const prevSlide = () => {
    setSlideDir(-1);
    setActiveSlide((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  const nextSlide = () => {
    setSlideDir(1);
    setActiveSlide((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const currentTestimonial = TESTIMONIALS[activeSlide];

  return (
    <div className="home-page">
      {/* 1. STICKY HERO STAGE + SLIDING SHEET WRAPPER (Politia sticky-curtain transition) */}
      <div ref={heroWrapRef} className="hero-stage">
        <motion.section
          className="hero"
          style={{ scale: heroScale, opacity: heroOpacity }}
        >
          <motion.div
            className="hero__backdrop"
            style={{ backgroundImage: `url(${HERO_DATA.image})` }}
            initial={{ scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 40,
              mass: 4,
            }}
            aria-hidden="true"
          />
          <div className="hero__scrim" aria-hidden="true" />
          <div className="container hero__content">
            <motion.div
              className="hero__badge"
              initial={{ opacity: 0.001, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, delay: 0.15, duration: 0.6 }}
            >
              <span className="hero__badge-dot" />
              <span>{HERO_DATA.eyebrow}</span>
            </motion.div>

            <motion.h1
              className="display-xl hero__title"
              initial={{ opacity: 0.001, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, delay: 0.32, duration: 0.85 }}
            >
              {HERO_DATA.headline}
            </motion.h1>

            <motion.p
              className="hero__subtitle"
              initial={{ opacity: 0.001, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, delay: 0.52, duration: 0.8 }}
            >
              {HERO_DATA.subheadline}
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0.001, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0, delay: 0.72, duration: 0.8 }}
            >
              <Link to="/contact" className="btn-pill btn-pill--saffron">
                <span>{HERO_DATA.primaryCta}</span>
                <ArrowUpRight size={17} />
              </Link>
              <Link to="/about" className="btn-pill btn-pill--white">
                <span>{HERO_DATA.secondaryCta}</span>
              </Link>
            </motion.div>
          </div>
        </motion.section>

        {/* 2. EDITORIAL QUOTE SHEET — Slides up over the sticky landing Hero */}
        <section className="quote-section inc-tricolor-wash section-pad-lg sliding-sheet">
          <CongressHandWatermark className="quote-section__watermark" />
          <div className="sliding-sheet__handle" aria-hidden="true" />
          <div className="container quote-section__inner">
            <RevealBlock delay={0.05} y={24}>
              <TricolorQuoteMark className="quote-section__mark" />
            </RevealBlock>
            <RevealBlock delay={0.14} y={36}>
              <h2 className="display-md quote-section__text">{QUOTE_DATA.quote}</h2>
            </RevealBlock>
            <RevealBlock delay={0.22} y={24} className="quote-section__meta">
              <img
                src="/images/girish-signature.svg"
                alt="Girish Chodankar signature"
                style={{ height: 38, margin: "0 auto 10px", opacity: 0.85 }}
              />
              <h4 className="quote-section__author">{QUOTE_DATA.author}</h4>
              <p className="quote-section__context">{QUOTE_DATA.context}</p>
            </RevealBlock>
          </div>
        </section>
      </div>

      {/* Rest of the page flows cleanly at z-index: 2 above sticky layer */}
      <div className="page-flow-layer">

      {/* 3. THE VISION FOR TOMORROW */}
      <section className="vision-section section-pad">
        <div className="container vision-grid">
          <div className="vision-left">
            <RevealBlock>
              <span className="eyebrow">The Vision</span>
              <h2 className="display-lg vision-left__title">The Vision For Tomorrow</h2>
              <p className="vision-left__intro">
                Our campaign is grounded in a simple truth: real leadership means showing
                up at the booth level, listening deeply to Goan families, and following
                through.
              </p>
            </RevealBlock>

            <div className="vision-cards">
              {VISION_PILLARS.map((pillar, idx) => {
                const isOpen = expandedPillar === pillar.number;
                return (
                  <RevealBlock key={pillar.number} delay={idx * 0.1} y={30}>
                    <article
                      className={`vision-card vision-card--${idx === 0 ? "saffron" : idx === 1 ? "green" : "blue"} ${isOpen ? "is-open" : ""}`}
                    >
                      <div className="vision-card__top">
                        <span className="vision-card__num">{pillar.number}</span>
                        <div className="vision-card__body">
                          <h3 className="vision-card__title">{pillar.title}</h3>
                          <p className="vision-card__summary">{pillar.summary}</p>
                          <button
                            type="button"
                            className="vision-card__toggle"
                            onClick={() =>
                              setExpandedPillar(isOpen ? null : pillar.number)
                            }
                            aria-expanded={isOpen}
                          >
                            <span>
                              {isOpen ? "Hide policy details" : "Read the full policy"}
                            </span>
                            <ChevronDown
                              size={16}
                              className={`vision-card__chevron ${isOpen ? "rotated" : ""}`}
                            />
                          </button>
                        </div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                            style={{ overflow: "hidden" }}
                          >
                            <div className="vision-card__expanded">
                              <p className="vision-card__detail">{pillar.fullDetail}</p>
                              <ul className="vision-card__points">
                                {pillar.keyPoints.map((pt) => (
                                  <li key={pt}>{pt}</li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  </RevealBlock>
                );
              })}
            </div>
          </div>

          <div className="vision-right">
            <ParallaxFrame offset={24}>
              <motion.div
                className="vision-portrait-card"
                initial={{ opacity: 0, scale: 1.06 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 90, damping: 24 }}
              >
                <div className="vision-portrait-card__accent" aria-hidden="true" />
                <div className="vision-portrait-card__frame">
                  <img
                    src="/images/girish-portrait.png"
                    alt="Girish Chodankar, President of Goa Pradesh Congress Committee"
                    className="vision-portrait-card__img"
                  />
                  <div className="vision-portrait-card__caption">
                    <div className="tricolor-bar" style={{ marginBottom: 14, borderRadius: 999 }} />
                    <span className="caption-pill">Indian National Congress · Goa</span>
                    <p className="caption-name">{LEADER_PROFILE.name}</p>
                    <p className="caption-role">
                      GPCC President &amp; CWC Permanent Invitee
                    </p>
                  </div>
                </div>
              </motion.div>
            </ParallaxFrame>
          </div>
        </div>
      </section>

      {/* 4 & 5. STICKY PORTRAIT + CLICKABLE FLOATING CARDS + AGENDA FOR A STRONGER GOA */}
      <AgendaSpotlightSection />

      {/* 6. COMMUNITY STORIES — ANIMATED CAROUSEL */}
      <section className="stories-section section-pad">
        <div className="container">
          <RevealBlock className="stories-head">
            <div>
              <span className="eyebrow">Community Stories</span>
              <h2 className="display-lg">Real People. Real Impact.</h2>
            </div>
            <div className="stories-controls">
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={prevSlide}
                aria-label="Previous story"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={nextSlide}
                aria-label="Next story"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </RevealBlock>

          <div className="story-card" style={{ overflow: "hidden" }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentTestimonial.id}
                className="story-card__media"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="story-card__img"
                />
              </motion.div>
            </AnimatePresence>

            <div className="story-card__content">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentTestimonial.id}
                  initial={{ opacity: 0, x: slideDir * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: slideDir * -28 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <blockquote className="story-card__quote">
                    {currentTestimonial.quote}
                  </blockquote>
                  <div className="story-card__footer">
                    <div>
                      <p className="story-card__name">{currentTestimonial.name}</p>
                      <p className="story-card__meta">
                        {currentTestimonial.role} · {currentTestimonial.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div
                className="story-dots"
                style={{ marginTop: 22 }}
                role="tablist"
                aria-label="Story slides"
              >
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`story-dot ${idx === activeSlide ? "is-active" : ""}`}
                    onClick={() => {
                      setSlideDir(idx > activeSlide ? 1 : -1);
                      setActiveSlide(idx);
                    }}
                    aria-label={`View story from ${t.name}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GET INVOLVED — SPLIT FEATURE */}
      <section className="involved-section">
        <div className="involved-grid">
          <motion.div
            className="involved-media"
            initial={{ opacity: 0, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 90, damping: 28 }}
            style={{ overflow: "hidden" }}
          >
            <img
              src="/images/girish-meeting-goa.jpg"
              alt="Girish Chodankar meeting community leaders and organizers in Goa"
              className="involved-media__img"
            />
          </motion.div>
          <div className="involved-body">
            <RevealBlock>
              <span className="eyebrow">Get Involved</span>
              <h2 className="display-lg involved-body__title">
                Be Part Of The Movement
              </h2>
              <p className="involved-body__sub">
                Grassroots organizing builds Goa&apos;s future. Join dedicated volunteers,
                youth activists, and block workers making an impact in every taluka today.
              </p>
              <div style={{ marginBottom: 32 }}>
                <Link to="/contact" className="btn-pill btn-pill--primary">
                  <span>Become a Volunteer</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </RevealBlock>

            <div className="involved-tracks">
              {INVOLVEMENT_TRACKS.map((track, idx) => (
                <RevealBlock key={track.title} delay={idx * 0.08} y={20}>
                  <div className="track-item">
                    <span className="track-item__dot" aria-hidden="true" />
                    <div>
                      <h3 className="track-item__title">{track.title}</h3>
                      <p className="track-item__desc">{track.description}</p>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. UPCOMING EVENTS */}
      <section className="events-section section-pad">
        <div className="container">
          <RevealBlock className="section-row-head">
            <div>
              <span className="eyebrow">Upcoming Events</span>
              <h2 className="display-lg">Meet Us In Your Community</h2>
            </div>
            <Link to="/events" className="btn-pill btn-pill--outline">
              <span>View All</span>
              <ArrowUpRight size={16} />
            </Link>
          </RevealBlock>

          <div className="cards-3col">
            {EVENTS.map((ev, idx) => (
              <motion.article
                key={ev.slug}
                className="event-card"
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: "spring",
                  bounce: 0,
                  duration: 0.7,
                  delay: idx * 0.1,
                }}
              >
                <Link to={`/events/${ev.slug}`} className="event-card__media">
                  <img src={ev.image} alt={ev.title} className="event-card__img" />
                  <span className="event-card__badge">{ev.district}</span>
                </Link>
                <div className="event-card__body">
                  <div className="event-card__meta">
                    <span>
                      <Calendar size={14} /> {ev.date}
                    </span>
                    <span>
                      <MapPin size={14} /> {ev.location}
                    </span>
                  </div>
                  <h3 className="event-card__title">
                    <Link to={`/events/${ev.slug}`}>{ev.title}</Link>
                  </h3>
                  <p className="event-card__summary">{ev.summary}</p>
                  <Link
                    to={`/events/${ev.slug}`}
                    className="btn-pill btn-pill--outline event-card__btn"
                  >
                    <span>Register</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. LATEST NEWS & UPDATES */}
      <section className="news-section section-pad">
        <div className="container">
          <RevealBlock className="section-row-head">
            <div>
              <span className="eyebrow">Press &amp; Dispatches</span>
              <h2 className="display-lg">Latest News &amp; Updates</h2>
            </div>
            <Link to="/news" className="btn-pill btn-pill--outline">
              <span>All stories</span>
              <ArrowUpRight size={16} />
            </Link>
          </RevealBlock>

          <div className="cards-3col">
            {NEWS_STORIES.map((story, idx) => (
              <motion.div
                key={story.slug}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: "spring",
                  bounce: 0,
                  duration: 0.7,
                  delay: idx * 0.1,
                }}
              >
                <Link to={`/news/${story.slug}`} className="news-card">
                  <div className="news-card__media">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="news-card__img"
                    />
                  </div>
                  <div className="news-card__body">
                    <span className="news-card__tag">{story.category}</span>
                    <h3 className="news-card__title">{story.title}</h3>
                    <span className="news-card__date">{story.date}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. SUPPORT THE MOVEMENT — PROGRESS CARD WITH ANIMATED COUNTER & BAR */}
      <section className="support-section inc-tricolor-wash section-pad">
        <div className="container support-wrap">
          <RevealBlock className="support-intro">
            <span className="eyebrow">Support INC Goa</span>
            <h2 className="display-lg">Your Voice &amp; Support Makes It Real</h2>
            <p className="support-intro__sub">
              Every contribution and volunteer pledge fuels booth outreach, youth town
              halls, and citizen advocacy across Goa. Join thousands of Goans backing an
              accountable Indian National Congress vision.
            </p>
          </RevealBlock>

          <RevealBlock delay={0.12}>
            <div className="support-card">
              <div className="tricolor-bar" style={{ margin: "-40px -40px 26px", width: "calc(100% + 80px)" }} />
              <div className="support-card__header">
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <CongressEmblem size={34} variant="tricolor" />
                  <span className="support-card__label">Citizens Enrolled Statewide</span>
                </div>
                <span className="support-card__status">40 Constituencies Active</span>
              </div>
              <div className="support-card__figure">
                <CounterPro from={12000} to={32450} duration={1.9} suffix="+" />
              </div>
              <div className="support-card__goal-row">
                <span>Movement Goal: 50,000 Goan Households</span>
                <span className="support-card__pct">65% Reached</span>
              </div>
              <AnimatedProgress targetPercent={65} />
              <div className="support-card__footer">
                <Link
                  to="/donations"
                  className="btn-pill btn-pill--saffron"
                  style={{ width: "100%" }}
                >
                  <span>Join &amp; Support Now</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 11. QUESTIONS & ANSWERS — ANIMATED ACCORDION */}
      <section className="faq-section section-pad">
        <div className="container faq-grid">
          <RevealBlock className="faq-left">
            <span className="eyebrow">FAQ&apos;s</span>
            <h2 className="display-lg faq-left__title">Questions &amp; Answers</h2>
            <p className="faq-left__sub">
              Have something else on your mind? Reach our Goa Pradesh Congress Committee
              headquarters or official channels directly.
            </p>

            <div className="faq-contact-box">
              <div className="faq-contact-row">
                <MapPin size={17} />
                <span>{LEADER_PROFILE.officeAddress}</span>
              </div>
              <div className="faq-contact-row">
                <Phone size={17} />
                <span>{LEADER_PROFILE.phone}</span>
              </div>
              <div className="faq-contact-row">
                <Mail size={17} />
                <a href={`mailto:${LEADER_PROFILE.email}`}>{LEADER_PROFILE.email}</a>
              </div>
            </div>

            <div className="faq-socials">
              <a href={SOCIAL_LINKS.x} target="_blank" rel="noopener noreferrer">
                X (@girishgoaINC)
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1} className="faq-right">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-item__trigger"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <span className="faq-item__icon" aria-hidden="true">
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
          </RevealBlock>
        </div>
      </section>

      {/* 12. BOTTOM FULL-BLEED CTA BANNER — SPRING SCALE REVEAL */}
      <section className="bottom-cta">
        <motion.div
          className="bottom-cta__bg"
          style={{ backgroundImage: "url(/images/bottom-cta-bg.jpg)" }}
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 80, damping: 32, mass: 2 }}
          aria-hidden="true"
        />
        <div className="bottom-cta__overlay" aria-hidden="true" />
        <div className="container bottom-cta__content">
          <RevealBlock delay={0.05} y={24}>
            <span className="eyebrow eyebrow--light">Indian National Congress · Goa</span>
          </RevealBlock>
          <RevealBlock delay={0.14} y={36}>
            <h2 className="display-xl bottom-cta__title">
              Together We Build A Better Goa
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.24} y={28}>
            <p className="bottom-cta__sub">
              The time for accountable leadership is now. Stand with Girish Chodankar and
              help write the next chapter of Goa&apos;s shared story.
            </p>
          </RevealBlock>
          <RevealBlock delay={0.34} y={24}>
            <Link to="/contact" className="btn-pill btn-pill--white">
              <span>Join The Movement</span>
              <ArrowUpRight size={17} />
            </Link>
          </RevealBlock>
        </div>
      </section>
      </div>
    </div>
  );
};
