import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  GraduationCap,
  ShieldCheck,
  Trees,
  Users,
  X,
} from "lucide-react";
import {
  FLOATING_AGENDA_CARDS,
  PRIORITIES,
  type FloatingStatCard,
  type PriorityItem,
} from "../data/campaignData";
import { CounterPro, RevealBlock } from "./MotionPrimitives";
import "./AgendaSpotlightSection.css";

const PriorityIcon: React.FC<{ name: PriorityItem["iconName"] }> = ({ name }) => {
  switch (name) {
    case "briefcase":
      return <Briefcase size={24} strokeWidth={1.6} />;
    case "trees":
      return <Trees size={24} strokeWidth={1.6} />;
    case "graduation":
      return <GraduationCap size={24} strokeWidth={1.6} />;
    case "compass":
      return <Compass size={24} strokeWidth={1.6} />;
    case "shield":
      return <ShieldCheck size={24} strokeWidth={1.6} />;
    case "users":
      return <Users size={24} strokeWidth={1.6} />;
  }
};

export const AgendaSpotlightSection: React.FC = () => {
  const [selectedCard, setSelectedCard] = useState<FloatingStatCard | null>(null);

  const leftCards = FLOATING_AGENDA_CARDS.filter((c) => c.side === "left");
  const rightCards = FLOATING_AGENDA_CARDS.filter((c) => c.side === "right");

  const renderFloatingCard = (card: FloatingStatCard, index: number) => {
    const toneClass =
      index % 3 === 0
        ? "floating-stat-card--saffron"
        : index % 3 === 1
          ? "floating-stat-card--green"
          : "floating-stat-card--blue";
    return (
    <motion.button
      key={card.id}
      type="button"
      className={`floating-stat-card floating-stat-card--${card.side} ${toneClass}`}
      onClick={() => setSelectedCard(card)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.99 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        type: "spring",
        stiffness: 160,
        damping: 22,
        delay: index * 0.08,
      }}
      aria-label={`${card.value}${card.suffix || ""} ${card.label} — click for details`}
    >
      <div className="floating-stat-card__top">
        <span className="floating-stat-card__value">
          <CounterPro
            from={card.value > 1000 ? Math.floor(card.value * 0.5) : 0}
            to={card.value}
            duration={1.5}
            suffix={card.suffix || ""}
            useCommas={card.useCommas !== false}
          />
        </span>
        <span className="floating-stat-card__arrow" aria-hidden="true">
          <ArrowUpRight size={17} />
        </span>
      </div>
      <div className="floating-stat-card__label">{card.label}</div>
      <div className="floating-stat-card__hint">Explore INC Goa</div>
    </motion.button>
  );
  };

  return (
    <>
      {/* STICKY PORTRAIT + FLOATING CLICKABLE CARDS (Matching Reference Video) */}
      <section className="agenda-spotlight" aria-label="Goa Movement Impact">
        <div className="agenda-spotlight__sticky-wrap">
          <div className="agenda-spotlight__sticky-stage">
            <motion.div
              className="agenda-spotlight__portrait-frame"
              initial={{ opacity: 0.7, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ type: "spring", stiffness: 80, damping: 28 }}
            >
              <img
                src="/images/girish-agenda-center.jpg"
                alt="Girish Chodankar — President, Goa Pradesh Congress Committee"
                className="agenda-spotlight__portrait-img"
              />
              <div className="agenda-spotlight__fade-bottom" aria-hidden="true" />
            </motion.div>
          </div>

          {/* Floating Clickable Cards Layer scrolling over the sticky centered portrait */}
          <div className="container agenda-spotlight__cards-layer">
            <div className="agenda-spotlight__col agenda-spotlight__col--left">
              {leftCards.map((c, idx) => renderFloatingCard(c, idx))}
            </div>
            <div className="agenda-spotlight__col agenda-spotlight__col--right">
              {rightCards.map((c, idx) => renderFloatingCard(c, idx))}
            </div>
          </div>
        </div>
      </section>

      {/* OUR PRIORITIES / AGENDA FOR A STRONGER GOA (Directly below sticky stage as in video) */}
      <section id="priorities" className="priorities-section inc-tricolor-wash section-pad">
        <div className="container">
          <RevealBlock className="section-head section-head--center">
            <span className="priorities-pill">
              <span className="priorities-pill__tricolor" />
              <span>Indian National Congress · Our Priorities</span>
            </span>
            <h2 className="display-lg">Agenda For A Stronger Goa</h2>
            <p className="section-head__sub">
              Six core commitments shaped by thousands of conversations with families,
              youth, and workers across North and South Goa.
            </p>
          </RevealBlock>

          <div className="priorities-grid">
            {PRIORITIES.map((item, idx) => (
              <motion.article
                key={item.id}
                className="priority-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  type: "spring",
                  bounce: 0,
                  duration: 0.65,
                  delay: (idx % 3) * 0.1,
                }}
              >
                <div className="priority-card__icon">
                  <PriorityIcon name={item.iconName} />
                </div>
                <h3 className="priority-card__title">{item.title}</h3>
                <p className="priority-card__desc">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE MODAL WHEN ANY FLOATING CARD IS CLICKED */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            className="agenda-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCard(null)}
          >
            <motion.div
              className="agenda-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="agenda-modal-title"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="agenda-modal__close"
                onClick={() => setSelectedCard(null)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
              <span className="eyebrow">Goa Pradesh Congress Committee</span>
              <div className="agenda-modal__value">
                {selectedCard.useCommas === false
                  ? selectedCard.value
                  : selectedCard.value.toLocaleString("en-IN")}
                {selectedCard.suffix || ""}
              </div>
              <h3 id="agenda-modal-title" className="agenda-modal__title">
                {selectedCard.label}
              </h3>
              <p className="agenda-modal__detail">{selectedCard.detail}</p>
              <div className="agenda-modal__actions">
                <Link
                  to={selectedCard.to}
                  className="btn-pill btn-pill--primary"
                  onClick={() => setSelectedCard(null)}
                >
                  <span>Explore Section</span>
                  <ArrowUpRight size={16} />
                </Link>
                <button
                  type="button"
                  className="btn-pill btn-pill--outline"
                  onClick={() => setSelectedCard(null)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
