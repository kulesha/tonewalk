"use client";

import { getArtistInitials, getColourHex } from "@/lib/records";
import type { Record } from "@/lib/records";

interface Props {
  record: Record;
  size?: "sm" | "md" | "lg";
  spinning?: boolean;
}

const sizes = {
  sm: { outer: 72, label: 20, font: 9 },
  md: { outer: 96, label: 26, font: 11 },
  lg: { outer: 130, label: 36, font: 14 },
};

export default function VinylDisc({ record, size = "md", spinning = false }: Props) {
  const hex = getColourHex(record.colour);
  const initials = getArtistInitials(record.artist);
  const s = sizes[size];

  return (
    <div
      className={`relative flex items-center justify-center rounded-full vinyl-groove-rings ${spinning ? "animate-spin-slow" : ""}`}
      style={{
        width: s.outer,
        height: s.outer,
        background: hex,
        boxShadow: `0 0 0 3px rgba(255,255,255,0.04), inset 0 0 30px rgba(0,0,0,0.4)`,
        flexShrink: 0,
      }}
    >
      {/* Outer groove rings */}
      {[0.72, 0.56, 0.42].map((scale, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: s.outer * scale,
            height: s.outer * scale,
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        />
      ))}
      {/* Centre label */}
      <div
        className="relative z-10 flex items-center justify-center rounded-full font-display font-black"
        style={{
          width: s.label,
          height: s.label,
          background: "#C8873A",
          color: "#0D0A08",
          fontSize: s.font,
          letterSpacing: "0.04em",
        }}
      >
        {initials}
      </div>
    </div>
  );
}
