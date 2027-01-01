import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import Lenis from "lenis";
import { useLanguage } from "../i18n/LanguageContext";

/**
 * Smooth inertia scrolling matching Politia's SmoothScroll_Prod Lenis setup.
 */
export const SmoothScroll: React.FC = () => {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
};

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
}

/**
 * Politia-style spring scroll reveal (y: 40 -> 0, opacity: 0 -> 1).
 */
export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  y = 36,
  duration = 0.75,
  className = "",
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.16 }}
    transition={{
      type: "spring",
      duration,
      bounce: 0,
      delay,
    }}
  >
    {children}
  </motion.div>
);

interface CounterProProps {
  from?: number;
  to: number;
  duration?: number;
  suffix?: string;
  useCommas?: boolean;
}

/**
 * Politia's Counter Pro animated roll-up number triggered on viewport entry.
 */
export const CounterPro: React.FC<CounterProProps> = ({
  from = 0,
  to,
  duration = 1.8,
  suffix = "",
  useCommas = true,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(from, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, from, to, duration]);

  const formatted = useCommas
    ? display.toLocaleString("en-IN")
    : String(display);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

interface AnimatedProgressProps {
  targetPercent: number;
}

export const AnimatedProgress: React.FC<AnimatedProgressProps> = ({
  targetPercent,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { t } = useLanguage();

  return (
    <div
      ref={ref}
      className="progress-track"
      aria-label={t.support.progressAria}
    >
      <motion.div
        className="progress-fill"
        initial={{ width: "0%" }}
        animate={{ width: inView ? `${targetPercent}%` : "0%" }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      />
    </div>
  );
};

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  className = "",
  offset = 28,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
};
