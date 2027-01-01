import React from "react";
import { useLanguage } from "../i18n/LanguageContext";

interface EmblemProps {
  size?: number;
  variant?: "tricolor" | "light" | "blue";
  className?: string;
}

/**
 * Official Indian National Congress emblem image used across the
 * navigation bar, support card, footer branding, and watermarks.
 */
export const CongressEmblem: React.FC<EmblemProps> = ({
  size = 36,
  className = "",
}) => {
  const { t } = useLanguage();
  return (
    <img
      src="/images/congress-logo.png"
      alt={t.nav.logoAlt}
      width={size}
      height={size}
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        flexShrink: 0,
        display: "block",
      }}
    />
  );
};

export const TricolorQuoteMark: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    width="76"
    height="64"
    viewBox="0 0 76 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M17.5 10C8.8 16.5 4 25.2 4 36.2C4 47.4 11.2 54 19.6 54C26.8 54 32.2 48.6 32.2 41.6C32.2 34.8 27.2 29.8 20.6 29.8C18.8 29.8 17.2 30.2 16 30.9C16.8 23.6 20.6 18 27.4 13.4L17.5 10Z"
      fill="#FF6B00"
    />
    <path
      d="M55.5 10C46.8 16.5 42 25.2 42 36.2C42 47.4 49.2 54 57.6 54C64.8 54 70.2 48.6 70.2 41.6C70.2 34.8 65.2 29.8 58.6 29.8C56.8 29.8 55.2 30.2 54 30.9C54.8 23.6 58.6 18 65.4 13.4L55.5 10Z"
      fill="#138808"
    />
  </svg>
);

export const CongressHandWatermark: React.FC<{ className?: string }> = ({
  className = "",
}) => (
  <img
    src="/images/congress-logo.png"
    alt=""
    aria-hidden="true"
    className={className}
    style={{
      borderRadius: "50%",
      objectFit: "cover",
    }}
  />
);
