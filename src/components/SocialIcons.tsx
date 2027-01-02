import React from "react";

export const XLogoIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const FacebookLogoIcon: React.FC<{ size?: number }> = ({ size = 19 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M13.5 21v-7.5h2.5l.375-3H13.5V8.625c0-.87.24-1.462 1.488-1.462H16.5V4.47c-.263-.035-1.165-.113-2.215-.113-2.192 0-3.693 1.338-3.693 3.795V10.5H8.1v3h2.492V21h2.908Z" />
  </svg>
);

export const InstagramLogoIcon: React.FC<{ size?: number }> = ({ size = 19 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
    <circle cx="12" cy="12" r="4.1" />
    <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const WikipediaLogoIcon: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M2.2 5.5h3.3l.1.5c-.6.1-1 .3-1 .7 0 .2.1.6.3 1l3.6 8.3 2.5-5.6-1.4-3.3c-.2-.5-.4-.8-.6-.9-.2-.1-.5-.2-.9-.2l-.1-.5h3.9l.1.5c-.6 0-.9.2-.9.5 0 .2.1.6.4 1.2l.8 1.9 1-2.1c.3-.6.4-1 .4-1.2 0-.3-.3-.4-.9-.4l-.1-.5h3.2l.1.5c-.5.1-.8.2-1 .3-.3.2-.6.6-.9 1.2l-1.4 3 2.6 6 3.4-8.1c.2-.5.3-.9.3-1.1 0-.4-.4-.6-1.1-.7l-.1-.5h3.5l.1.5c-.5.1-.9.2-1.1.5-.3.3-.6.7-.9 1.4l-4.5 10.6h-.7l-2.9-6.6-3.1 6.6h-.7L3.4 7.3c-.3-.7-.5-1.1-.7-1.2-.2-.2-.5-.3-.9-.4l.4-.2Z" />
  </svg>
);
