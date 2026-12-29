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
import {
  CAREER_TIMELINE,
  EVENTS,
  FAQS,
  LEADER_PROFILE,
  NEWS_STORIES,
  SOCIAL_LINKS,
  TEAM_MEMBERS,
  TESTIMONIALS,
  VISION_PILLARS,
} from "../data/campaignData";
import {
  AnimatedProgress,
  CounterPro,
  RevealBlock,
} from "../components/MotionPrimitives";
import { AgendaSpotlightSection } from "../components/AgendaSpotlightSection";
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
  const standsFor = [
    {
      num: "01",
      title: "Grassroots First",
      desc: "Beginning as a Comba booth president in 1990, Girish believes enduring politics starts in every ward and gram sabha.",
    },
    {
      num: "02",
      title: "Youth & Livelihoods",
      desc: "A former Curchorem higher secondary teacher championing 5,000 structured annual jobs for Goan youth.",
    },
    {
      num: "03",
      title: "Protecting Goa's Land",
      desc: "Defending village ecosystems, halting indiscriminate land conversions, and safeguarding the Mhadei river.",
    },
    {
      num: "04",
      title: "Constitutional Integrity",
      desc: "Uncompromising stance against political defections, upholding secular harmony and democratic accountability.",
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="About Girish Chodankar"
        title="About Us"
        subtitle="From a teacher in Curchorem and Comba booth worker to President of the Goa Pradesh Congress Committee and Permanent Invitee to the Congress Working Committee."
      />

      {/* Bio Split */}
      <section className="sub-section sub-section--white section-pad">
        <div className="container about-bio-grid">
          <div className="about-bio-media">
            <img
              src="/images/girish-portrait.png"
              alt="Girish Chodankar at Congress headquarters"
              className="about-bio-img"
            />
          </div>
          <div className="about-bio-copy">
            <span className="eyebrow">Biography &amp; Roots</span>
            <h2 className="display-lg" style={{ margin: "12px 0 18px" }}>
              Three Decades of Organizational Discipline
            </h2>
            <p className="sub-p">
              Born into a Bhandari family in Goa to Raya Chodankar, Girish Raya
              Chodankar earned his M.Com. in Business Management from Goa University
              (1990) and B.Ed. in Commerce from Annamalai University (1993). Before
              full-time public service, he taught commerce at a higher secondary school
              in Curchorem.
            </p>
            <p className="sub-p">
              Joining the Indian National Congress in 1989, he rose through every layer
              of the party—Margao Municipal Councillor (1995), Goa Pradesh Youth
              Congress President (2000–2008), AICC Secretary &amp; NSUI National
              In-Charge (2013), Permanent Invitee to the CWC (2023), and AICC In-Charge
              for Northeast states as well as Tamil Nadu &amp; Puducherry—before
              returning to lead Goa Congress as GPCC President in May 2026.
            </p>

            <div className="bio-facts">
              <div className="bio-fact">
                <span className="bio-fact__label">Education</span>
                <span className="bio-fact__val">
                  M.Com. (Goa University) · B.Ed. (Annamalai University)
                </span>
              </div>
              <div className="bio-fact">
                <span className="bio-fact__label">Residence</span>
                <span className="bio-fact__val">{LEADER_PROFILE.homeTown}</span>
              </div>
              <div className="bio-fact">
                <span className="bio-fact__label">Official Reference</span>
                <a
                  href={SOCIAL_LINKS.wikipedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bio-fact__link"
                >
                  Wikipedia Biography <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Stand For (01-04 matching Politia /about) */}
      <section className="sub-section sub-section--cream section-pad">
        <div className="container">
          <div style={{ marginBottom: 44 }}>
            <span className="eyebrow">Core Values</span>
            <h2 className="display-lg" style={{ marginTop: 12 }}>
              What We Stand For
            </h2>
          </div>
          <div className="stands-grid">
            {standsFor.map((s) => (
              <div key={s.num} className="stands-card">
                <span className="stands-card__num">{s.num}</span>
                <h3 className="stands-card__title">{s.title}</h3>
                <p className="stands-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section id="timeline" className="sub-section sub-section--white section-pad">
        <div className="container">
          <div style={{ marginBottom: 44 }}>
            <span className="eyebrow">Service Record</span>
            <h2 className="display-lg" style={{ marginTop: 12 }}>
              Political Journey (1989 – Present)
            </h2>
          </div>
          <div className="timeline-list">
            {CAREER_TIMELINE.map((item, idx) => (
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

      {/* Party Structure */}
      <section className="sub-section sub-section--stone section-pad">
        <div className="container">
          <div className="section-row-head">
            <div>
              <span className="eyebrow">Goa Pradesh Congress Committee</span>
              <h2 className="display-lg">Meet Our Party Organization</h2>
            </div>
            <Link to="/team" className="btn-pill btn-pill--outline">
              View Full Structure <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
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
  const [filter, setFilter] = useState<"All" | "North Goa" | "South Goa">("All");
  const filtered =
    filter === "All" ? EVENTS : EVENTS.filter((e) => e.district === filter);

  return (
    <div>
      <PageHeader
        eyebrow="Goa Outreach Calendar"
        title="Campaign Events"
        subtitle="Join Girish Chodankar and Goa Congress leaders at public sabhas, youth dialogues, and booth karyakarta samelans."
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container">
          <div className="filter-bar">
            {(["All", "North Goa", "South Goa"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={`filter-pill ${filter === tab ? "is-active" : ""}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="cards-3col">
            {filtered.map((ev) => (
              <article key={ev.slug} className="event-card">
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
                    <span>RSVP &amp; Details</span>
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
  const { slug } = useParams();
  const event = EVENTS.find((e) => e.slug === slug) || EVENTS[0];
  const [rsvpDone, setRsvpDone] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setRsvpDone(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow={`${event.category} · ${event.district}`}
        title={event.title}
        subtitle={`${event.date} at ${event.time} — ${event.location}`}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container detail-grid">
          <div>
            <Link to="/events" className="back-link">
              <ArrowLeft size={16} /> Back to All Events
            </Link>
            <div className="detail-cover">
              <img src={event.image} alt={event.title} />
            </div>
            <h2 className="display-md" style={{ margin: "28px 0 14px" }}>
              About This Sabha
            </h2>
            <p className="sub-p">{event.summary}</p>
            <h3 className="display-md" style={{ fontSize: 28, margin: "28px 0 12px" }}>
              Program Agenda
            </h3>
            <ul className="agenda-list">
              {event.agenda.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <aside className="rsvp-box">
            <span className="eyebrow">Confirm Attendance</span>
            <h3 className="display-md" style={{ fontSize: 32, margin: "10px 0 8px" }}>
              Register for Free
            </h3>
            <p className="sub-p" style={{ fontSize: 15 }}>
              Reserve your seat and receive updates from the Goa Congress organizing
              team.
            </p>
            {rsvpDone ? (
              <div className="success-box">
                <CheckCircle2 size={28} color="#138808" />
                <h4>Registration Confirmed</h4>
                <p>
                  Thank you, <strong>{name}</strong>. We look forward to welcoming you at{" "}
                  <strong>{event.location}</strong> on {event.date}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="clean-form">
                <label className="form-field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Rohan Naik"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="form-field">
                  <span>Phone Number / WhatsApp</span>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98220 XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
                <button type="submit" className="btn-pill btn-pill--saffron" style={{ width: "100%" }}>
                  Confirm Seat <ArrowUpRight size={16} />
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
  const [cat, setCat] = useState("All");
  const cats = ["All", "Organization", "Goa Policy", "Biography"];
  const list =
    cat === "All" ? NEWS_STORIES : NEWS_STORIES.filter((n) => n.category === cat);

  return (
    <div>
      <PageHeader
        eyebrow="Press & Dispatches"
        title="Latest News & Updates"
        subtitle="Policy announcements, press statements, and updates from Girish Chodankar and the Goa Pradesh Congress Committee."
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container">
          <div className="filter-bar">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                className={`filter-pill ${cat === c ? "is-active" : ""}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="cards-3col">
            {list.map((story) => (
              <Link key={story.slug} to={`/news/${story.slug}`} className="news-card">
                <div className="news-card__media">
                  <img src={story.image} alt={story.title} className="news-card__img" />
                </div>
                <div className="news-card__body">
                  <span className="news-card__tag">{story.category}</span>
                  <h3 className="news-card__title">{story.title}</h3>
                  <p className="sub-p" style={{ fontSize: 14, marginBottom: 4 }}>
                    {story.excerpt}
                  </p>
                  <span className="news-card__date">
                    {story.date} · {story.readTime}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const NewsDetailPage: React.FC = () => {
  const { slug } = useParams();
  const story = NEWS_STORIES.find((s) => s.slug === slug) || NEWS_STORIES[0];

  return (
    <div>
      <PageHeader
        eyebrow={`${story.category} · ${story.date}`}
        title={story.title}
        subtitle={story.excerpt}
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container article-narrow">
          <Link to="/news" className="back-link">
            <ArrowLeft size={16} /> Back to All News
          </Link>
          <div className="detail-cover" style={{ marginBottom: 32 }}>
            <img src={story.image} alt={story.title} style={{ objectPosition: "top center" }} />
          </div>
          {story.content.map((para) => (
            <p key={para.slice(0, 24)} className="article-para">
              {para}
            </p>
          ))}
          <div className="article-footer-cta">
            <p>Follow live statements directly on official channels:</p>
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
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- CONTACT / JOIN PAGE ---------------- */
export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    constituency: "Panaji",
    role: "Booth & Community Volunteer",
    message: "",
  });

  const constituencies = [
    "Panaji",
    "Margao",
    "Fatorda",
    "Mapusa",
    "Calangute",
    "Porvorim",
    "Ponda",
    "Vasco-da-Gama",
    "Curchorem",
    "Bicholim",
    "Pernem",
    "Canacona",
    "Other Goa Constituency",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Connect & Volunteer"
        title="Contact Us"
        subtitle="Reach Congress House in Panaji, share a local constituency concern, or volunteer with Girish Chodankar's grassroots team."
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">GPCC Headquarters</span>
            <h2 className="display-md" style={{ margin: "12px 0 18px" }}>
              Direct Channels
            </h2>
            <div className="faq-contact-box" style={{ marginBottom: 28 }}>
              <div className="faq-contact-row">
                <MapPin size={18} />
                <span>{LEADER_PROFILE.officeAddress}</span>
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
              Official Handles
            </h3>
            <div className="social-stack">
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-link"
              >
                <div>
                  <strong>X (Twitter)</strong>
                  <span>@girishgoaINC</span>
                </div>
                <ArrowUpRight size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-link"
              >
                <div>
                  <strong>Facebook</strong>
                  <span>/GirishChodankarGoa</span>
                </div>
                <ArrowUpRight size={18} />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="social-card-link"
              >
                <div>
                  <strong>Instagram</strong>
                  <span>@girishgoainc</span>
                </div>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <div className="rsvp-box">
            <span className="eyebrow">Join The Movement</span>
            <h3 className="display-md" style={{ fontSize: 34, margin: "10px 0 16px" }}>
              Send a Message or Volunteer
            </h3>
            {submitted ? (
              <div className="success-box">
                <CheckCircle2 size={32} color="#138808" />
                <h4>Thank you for standing with Goa Congress</h4>
                <p>
                  We have recorded your submission for{" "}
                  <strong>{form.constituency}</strong> ({form.role}). Our GPCC
                  coordinator will connect with you shortly.
                </p>
                <button
                  type="button"
                  className="btn-pill btn-pill--outline"
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="clean-form">
                <label className="form-field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </label>
                <label className="form-field">
                  <span>Email or Mobile Number</span>
                  <input
                    type="text"
                    required
                    placeholder="you@example.com / +91..."
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <div className="form-row-2">
                  <label className="form-field">
                    <span>Goa Constituency</span>
                    <select
                      value={form.constituency}
                      onChange={(e) =>
                        setForm({ ...form, constituency: e.target.value })
                      }
                    >
                      {constituencies.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="form-field">
                    <span>How You Want to Help</span>
                    <select
                      value={form.role}
                      onChange={(e) => setForm({ ...form, role: e.target.value })}
                    >
                      <option>Booth &amp; Community Volunteer</option>
                      <option>Youth / NSUI Organizer</option>
                      <option>Digital &amp; Media Advocacy</option>
                      <option>Share Local Issue / Grievance</option>
                    </select>
                  </label>
                </div>
                <label className="form-field">
                  <span>Message or Constituency Issue</span>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your neighbourhood or how you'd like to contribute..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>
                <button
                  type="submit"
                  className="btn-pill btn-pill--primary"
                  style={{ width: "100%" }}
                >
                  Submit to GPCC Team <ArrowUpRight size={17} />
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
  const [selectedTier, setSelectedTier] = useState("₹1,000");
  const [supporterName, setSupporterName] = useState("");
  const [pledged, setPledged] = useState(false);

  const tiers = ["₹500", "₹1,000", "₹2,500", "₹5,000", "Volunteer Hours"];

  return (
    <div>
      <PageHeader
        eyebrow="Support the Movement"
        title="Stand With Goa Congress"
        subtitle="Grassroots movements run on the strength of ordinary citizens. Join 32,450+ Goan supporters backing transparent leadership."
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container support-wrap">
          <div className="support-card">
            <div className="support-card__header">
              <span className="support-card__label">Citizens Enrolled Statewide</span>
              <span className="support-card__status">40 Constituencies Active</span>
            </div>
            <div className="support-card__figure">
              <CounterPro from={12000} to={32450} duration={1.8} suffix="+" />
            </div>
            <div className="support-card__goal-row">
              <span>Movement Goal: 50,000 Goan Households</span>
              <span className="support-card__pct">65% Reached</span>
            </div>
            <AnimatedProgress targetPercent={65} />
            <p className="sub-p" style={{ fontSize: 15 }}>
              Every pledge directly strengthens booth-level voter outreach, Goa Youth
              Employment town halls, and legal defense of Goa&apos;s land and Mhadei
              waters.
            </p>
            <div className="vision-cards" style={{ marginTop: 22 }}>
              {VISION_PILLARS.map((v) => (
                <div key={v.number} className="mini-pillar">
                  <strong>{v.number}</strong>
                  <span>{v.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rsvp-box">
            <span className="eyebrow">Pledge Your Support</span>
            <h3 className="display-md" style={{ fontSize: 32, margin: "10px 0 16px" }}>
              Choose Your Contribution
            </h3>
            {pledged ? (
              <div className="success-box">
                <CheckCircle2 size={32} color="#138808" />
                <h4>Thank You for Your Pledge</h4>
                <p>
                  <strong>{supporterName || "Fellow Goan"}</strong>, your{" "}
                  <strong>{selectedTier}</strong> pledge for the Goa Pradesh Congress
                  Committee movement has been noted. Our Panaji office will follow up
                  with official INC receipt details.
                </p>
                <button
                  type="button"
                  className="btn-pill btn-pill--outline"
                  onClick={() => setPledged(false)}
                >
                  Make Another Pledge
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
                  {tiers.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`tier-btn ${selectedTier === t ? "is-selected" : ""}`}
                      onClick={() => setSelectedTier(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <label className="form-field">
                  <span>Your Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={supporterName}
                    onChange={(e) => setSupporterName(e.target.value)}
                  />
                </label>
                <label className="form-field">
                  <span>Email or Mobile Number</span>
                  <input type="text" required placeholder="Contact details" />
                </label>
                <button
                  type="submit"
                  className="btn-pill btn-pill--saffron"
                  style={{ width: "100%" }}
                >
                  Record Pledge ({selectedTier}) <ArrowUpRight size={17} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------------- TEAM, TESTIMONIALS, FAQ, LEGAL, 404 ---------------- */
export const TeamPage: React.FC = () => (
  <div>
    <PageHeader
      eyebrow="Organization"
      title="Our Team & Wings"
      subtitle="Working across every taluka of North and South Goa to build an accountable, citizen-led Congress movement."
    />
    <section className="sub-section sub-section--white section-pad">
      <div className="container team-grid">
        {TEAM_MEMBERS.map((m) => (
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

export const TestimonialsPage: React.FC = () => (
  <div>
    <PageHeader
      eyebrow="Community Voices"
      title="Real People. Real Impact."
      subtitle="Stories from Goan students, business owners, and block organizers working alongside Girish Chodankar."
    />
    <section className="sub-section sub-section--white section-pad">
      <div className="container cards-3col">
        {TESTIMONIALS.map((t) => (
          <article key={t.id} className="voice-tile">
            <img src={t.avatar} alt={t.name} className="voice-tile__img" />
            <blockquote className="voice-tile__quote">{t.quote}</blockquote>
            <p className="story-card__name">{t.name}</p>
            <p className="story-card__meta">
              {t.role} · {t.location}
            </p>
          </article>
        ))}
      </div>
    </section>
  </div>
);

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <div>
      <PageHeader
        eyebrow="Information"
        title="Questions & Answers"
        subtitle="Answers about volunteering, Goa Pradesh Congress Committee priorities, and reaching Girish Chodankar's office."
      />
      <section className="sub-section sub-section--white section-pad">
        <div className="container article-narrow">
          <div className="faq-right">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question} className={`faq-item ${isOpen ? "is-open" : ""}`}>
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

export const LegalPage: React.FC<{ kind: "privacy" | "terms" }> = ({ kind }) => (
  <div>
    <PageHeader
      eyebrow="Information"
      title={kind === "privacy" ? "Privacy Policy" : "Terms & Conditions"}
      subtitle="Official portal guidelines for Girish Chodankar — Goa Pradesh Congress Committee (INC)."
    />
    <section className="sub-section sub-section--white section-pad">
      <div className="container article-narrow">
        <p className="article-para">
          {kind === "privacy"
            ? "Citizen details submitted via volunteer, event RSVP, or contact forms on this portal are used solely to coordinate Goa Pradesh Congress Committee civic outreach, town hall invitations, and constituency support."
            : "This informational portal presents verified biographical details, policy priorities, and public outreach channels for Girish Chodankar, President of the Goa Pradesh Congress Committee (INC)."}
        </p>
        <p className="article-para">
          For queries or updates, contact {LEADER_PROFILE.officeAddress} or write to{" "}
          {LEADER_PROFILE.email}.
        </p>
      </div>
    </section>
  </div>
);

export const AgendaPage: React.FC = () => (
  <div>
    <PageHeader
      eyebrow="Goa Pradesh Congress Committee · Manifesto"
      title="Agenda For A Stronger Goa"
      subtitle="Explore our grassroots impact and six core commitments for Goan youth, land protection, livelihoods, and accountable governance. Click any floating card to inspect details."
    />
    <AgendaSpotlightSection />
  </div>
);

export const NotFoundPage: React.FC = () => (
  <section className="sub-hero" style={{ minHeight: "65vh", display: "flex", alignItems: "center" }}>
    <div className="container sub-hero__inner" style={{ textAlign: "center" }}>
      <span className="eyebrow">404 Page</span>
      <h1 className="display-xl sub-hero__title">Page Not Found</h1>
      <p className="sub-hero__sub" style={{ margin: "0 auto 28px" }}>
        The page you are looking for may have moved. Return to the main Goa Congress
        portal to explore our vision, events, and updates.
      </p>
      <Link to="/" className="btn-pill btn-pill--primary">
        Back to Home <ArrowUpRight size={17} />
      </Link>
    </div>
  </section>
);
