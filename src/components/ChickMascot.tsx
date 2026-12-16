import React from "react";

export function ChickMascot({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="shrink-0 rounded-full bg-white border border-amber-400"
      aria-label="신문 병아리"
    >
      <circle cx="32" cy="34" r="21" fill="#FDE047" />
      <ellipse cx="14" cy="35" rx="6" ry="4" transform="rotate(-20 14 35)" fill="#FDE047" />
      <ellipse cx="50" cy="35" rx="6" ry="4" transform="rotate(20 50 35)" fill="#FDE047" />
      <circle cx="24" cy="31" r="2.6" fill="#1F2937" />
      <circle cx="40" cy="31" r="2.6" fill="#1F2937" />
      <ellipse cx="20" cy="35.5" rx="3.2" ry="2" fill="#FDA4AF" opacity="0.7" />
      <ellipse cx="44" cy="35.5" rx="3.2" ry="2" fill="#FDA4AF" opacity="0.7" />
      <polygon points="32,33 28.5,37 35.5,37" fill="#F97316" />
      <path d="M26 54 L24 58 M26 54 L28 58 M38 54 L36 58 M38 54 L40 58" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
