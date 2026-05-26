"use client";

import { getColourHex, getDisplayPrice, isVinyl } from "@/lib/records";
import type { Record } from "@/lib/records";
import VinylDisc from "./VinylDisc";

interface Props {
  record: Record;
  onClick: () => void;
  index: number;
}

export default function RecordCard({ record: r, onClick, index }: Props) {
  const hex = getColourHex(r.colour);
  const price = getDisplayPrice(r);
  const fmtShort = isVinyl(r)
    ? "Vinyl"
    : r.format.includes("CD")
    ? "CD"
    : r.format.toLowerCase().includes("box")
    ? "Box Set"
    : r.format;

  return (
    <article
      onClick={onClick}
      className="group relative flex flex-col cursor-pointer transition-all duration-200 hover:-translate-y-1"
      style={{
        background: "var(--warm-white)",
        border: "1px solid var(--border)",
        animationDelay: `${Math.min(index * 18, 300)}ms`,
        animationFillMode: "both",
      }}
    >
      {/* Colour accent strip top */}
      <div className="h-0.5 w-full flex-shrink-0" style={{ background: hex }} />

      {/* Vinyl art area */}
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{ background: "var(--vinyl-dark)", height: 140 }}
      >
        <VinylDisc record={r} size="md" />

        {/* Format badge */}
        <div
          className="absolute top-2 left-2 font-mono-custom text-xs uppercase tracking-wider px-1.5 py-0.5"
          style={{
            fontSize: 9,
            background: "rgba(200,135,58,0.18)",
            color: "var(--amber-light)",
            border: "1px solid rgba(200,135,58,0.28)",
            letterSpacing: "0.12em",
          }}
        >
          {fmtShort}
        </div>

        {/* Discs badge */}
        {r.discs > 1 && (
          <div
            className="absolute top-2 right-2 font-mono-custom"
            style={{ fontSize: 9, color: "rgba(245,240,232,0.38)", letterSpacing: "0.08em" }}
          >
            {r.discs}LP
          </div>
        )}

        {/* Last copy ribbon */}
        {r.lastCopy && (
          <div
            className="absolute bottom-0 left-0 right-0 text-center font-mono-custom text-white uppercase tracking-widest"
            style={{ fontSize: 8, background: "rgba(192,57,43,0.9)", padding: "4px 0", letterSpacing: "0.2em" }}
          >
            Last copy
          </div>
        )}

        {/* Unsealed badge */}
        {!r.sealed && !r.lastCopy && (
          <div
            className="absolute bottom-2 right-2 font-mono-custom uppercase"
            style={{ fontSize: 8, color: "rgba(245,240,232,0.3)", letterSpacing: "0.1em" }}
          >
            unsealed
          </div>
        )}

        {/* Hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
          style={{ background: "rgba(200,135,58,0.1)" }}
        >
          <span
            className="font-mono-custom uppercase tracking-widest"
            style={{ fontSize: 9, color: "var(--amber-light)" }}
          >
            View details
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-3">
        <p
          className="font-mono-custom truncate mb-0.5"
          style={{ fontSize: 9, letterSpacing: "0.15em", color: "var(--amber)", fontWeight: 500, textTransform: "uppercase" }}
        >
          {r.artist}
        </p>
        <h3
          className="font-display flex-1 leading-tight mb-2"
          style={{
            fontSize: "0.85rem",
            fontWeight: 700,
            color: "var(--ink)",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {r.title}
        </h3>

        {/* Price row */}
        <div className="flex items-baseline justify-between mt-auto">
          <span className="font-display font-bold" style={{ fontSize: "1.05rem", color: "var(--ink)" }}>
            £{price.toFixed(2)}
          </span>
          {r.direct && r.ebay && (
            <span className="font-mono-custom line-through" style={{ fontSize: 10, color: "var(--ink-faint)" }}>
              £{r.ebay.toFixed(2)}
            </span>
          )}
        </div>

        {r.saving && (
          <div className="mt-1 flex items-center gap-1.5">
            <span
              className="font-mono-custom"
              style={{ fontSize: 9, color: "#2A6E3F", background: "#E0F0E5", padding: "2px 6px", letterSpacing: "0.06em" }}
            >
              Save {r.saving}%
            </span>
            <span className="font-mono-custom" style={{ fontSize: 9, color: "var(--ink-faint)" }}>
              vs eBay
            </span>
          </div>
        )}
      </div>

      {/* Bottom border hover effect */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: "var(--amber)" }}
      />
    </article>
  );
}
