import React from 'react';

// Browser-window "BLOG" glyph. Takes the same size/color props as lucide icons.
export default function BlogIcon({ size = 24, color = 'currentColor' }) {
  return (
    <svg
      width={size}
      height={size * 0.7}
      viewBox="0 0 100 70"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="96" height="66" rx="8" fill={color} />
      <circle cx="12" cy="11" r="3.5" fill="#fff" />
      <circle cx="23" cy="11" r="3.5" fill="#fff" />
      <circle cx="34" cy="11" r="3.5" fill="#fff" />
      <rect x="6" y="18" width="88" height="3" fill="#fff" />
      <text
        x="50"
        y="52"
        textAnchor="middle"
        fill="#fff"
        fontFamily="Arial Black, Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontSize="28"
      >
        BLOG
      </text>
      <rect x="6" y="60" width="88" height="3" fill="#fff" />
    </svg>
  );
}
