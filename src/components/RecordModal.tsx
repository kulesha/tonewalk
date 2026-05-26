"use client";

import { useEffect } from "react";
import { X, Mail, Phone, Package, Disc3, Tag, Info } from "lucide-react";
import { getColourHex } from "@/lib/records";
import type { Record } from "@/lib/records";
import VinylDisc from "./VinylDisc";

interface Props {
  record: Record | null;
  onClose: () => void;
}

export default function RecordModal({ record: r, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    if (r) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [r]);

  if (!r) return null;

  const hex = getColourHex(r.colour);
  const emailSubject = encodeURIComponent(`Enquiry: ${r.artist} – ${r.title}`);
  const emailBody = encodeURIComponent(
    `Hi Tony,\n\nI'm interested in stock #${r.id}: ${r.artist} – ${r.title}.\n\nPlease let me know availability and postage cost.\n\nThanks`
  );

  const details = [
    { label: "Stock No.", value: `#${r.id}`, icon: Tag },
    { label: "Format", value: r.format, icon: Disc3 },
    { label: "Discs", value: String(r.discs), icon: Package },
    { label: "Condition", value: r.sealed ? "New & Sealed" : "New (unsealed)", icon: Info },
    ...(r.colour ? [{ label: "Vinyl colour", value: r.colour, icon: null }] : []),
    ...(r.notes ? [{ label: "Notes", value: r.notes, icon: null }] : []),
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ background: "rgba(13,10,8,0.88)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full animate-modal-in overflow-hidden"
        style={{
          maxWidth: 600,
          maxHeight: "90vh",
          overflowY: "auto",
          background: "var(--cream)",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 flex items-center justify-center transition-colors duration-150"
          style={{
            width: 32,
            height: 32,
            background: "rgba(245,240,232,0.1)",
            border: "1px solid rgba(245,240,232,0.2)",
            color: "rgba(245,240,232,0.6)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--amber)";
            (e.currentTarget as HTMLButtonElement).style.color = "var(--amber)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(245,240,232,0.2)";
            (e.currentTarget as HTMLButtonElement).style.color = "rgba(245,240,232,0.6)";
          }}
        >
          <X size={14} />
        </button>

        {/* Header */}
        <div className="flex items-start gap-5 p-6" style={{ background: "var(--vinyl-dark)" }}>
          <div className="relative flex-shrink-0">
            <VinylDisc record={r} size="lg" spinning />
          </div>
          <div className="flex-1 min-w-0 pt-1">
            <p
              className="font-mono-custom uppercase mb-1.5"
              style={{ fontSize: 10, letterSpacing: "0.3em", color: "var(--amber)" }}
            >
              {r.artist}
            </p>
            <h2
              className="font-display leading-tight mb-3"
              style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--cream)" }}
            >
              {r.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                r.format,
                r.discs > 1 ? `${r.discs} discs` : null,
                r.colour || null,
                !r.sealed ? "Unsealed" : null,
                r.lastCopy ? "Last copy" : null,
              ]
                .filter(Boolean)
                .map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-custom"
                    style={{
                      fontSize: 9,
                      letterSpacing: "0.1em",
                      padding: "3px 8px",
                      border:
                        tag === "Last copy" || tag === "Unsealed"
                          ? "1px solid rgba(192,57,43,0.45)"
                          : "1px solid rgba(200,135,58,0.3)",
                      color:
                        tag === "Last copy" || tag === "Unsealed"
                          ? "rgba(255,170,160,0.8)"
                          : "rgba(245,240,232,0.55)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
            </div>
          </div>
        </div>

        {/* Colour strip */}
        <div className="h-0.5 w-full" style={{ background: hex }} />

        {/* Prices */}
        <div
          className="grid gap-0"
          style={{ background: "var(--groove)", gridTemplateColumns: r.direct ? "1fr 1fr" : "1fr" }}
        >
          {r.direct ? (
            <>
              <div
                className="text-center py-5 px-4"
                style={{ borderRight: "1px solid rgba(245,240,232,0.06)" }}
              >
                <p className="font-mono-custom mb-1" style={{ fontSize: 9, letterSpacing: "0.25em", color: "rgba(245,240,232,0.38)", textTransform: "uppercase" }}>
                  Direct price
                </p>
                <p className="font-display" style={{ fontSize: "2.2rem", fontWeight: 700, color: "var(--amber-light)", lineHeight: 1 }}>
                  £{r.direct.toFixed(2)}
                </p>
              </div>
              <div className="text-center py-5 px-4">
                <p className="font-mono-custom mb-1" style={{ fontSize: 9, letterSpacing: "0.25em", color: "rgba(245,240,232,0.38)", textTransform: "uppercase" }}>
                  eBay price
                </p>
                <p className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700, color: "rgba(245,240,232,0.4)", lineHeight: 1 }}>
                  £{r.ebay.toFixed(2)}
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-5 px-4">
              <p className="font-mono-custom mb-1" style={{ fontSize: 9, letterSpacing: "0.25em", color: "rgba(245,240,232,0.38)", textTransform: "uppercase" }}>
                eBay / enquire
              </p>
              <p className="font-display" style={{ fontSize: "2.2rem", fontWeight: 700, color: "var(--amber-light)", lineHeight: 1 }}>
                £{r.ebay.toFixed(2)}
              </p>
            </div>
          )}
        </div>

        {/* Saving bar */}
        {r.saving && (
          <div
            className="text-center font-mono-custom uppercase"
            style={{
              fontSize: 9,
              letterSpacing: "0.18em",
              padding: "8px 12px",
              background: "rgba(200,135,58,0.1)",
              color: "var(--amber)",
              borderTop: "1px solid rgba(200,135,58,0.15)",
            }}
          >
            Save {r.saving}% vs eBay · Packaging included · Postage at cost
          </div>
        )}

        {/* Details */}
        <div className="px-6 py-4">
          {details.map(({ label, value }) => (
            <div
              key={label}
              className="flex justify-between items-baseline py-2.5"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span className="font-mono-custom uppercase" style={{ fontSize: 9, letterSpacing: "0.15em", color: "var(--ink-faint)" }}>
                {label}
              </span>
              <span style={{ fontSize: "0.85rem", color: "var(--ink)" }}>{value}</span>
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className="grid grid-cols-2 gap-3 px-6 pb-4" style={{ borderTop: "1px solid var(--border)", paddingTop: 16 }}>
          <a
            href={`mailto:tony.tonewalk@outlook.com?subject=${emailSubject}&body=${emailBody}`}
            className="flex items-center justify-center gap-2 font-mono-custom uppercase tracking-widest transition-colors duration-150"
            style={{
              padding: "12px",
              background: "var(--amber)",
              color: "var(--vinyl-dark)",
              fontSize: 10,
              letterSpacing: "0.15em",
              textDecoration: "none",
              fontWeight: 500,
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--amber-light)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "var(--amber)"; }}
          >
            <Mail size={12} />
            Enquire by email
          </a>
          <a
            href="tel:07717547488"
            className="flex items-center justify-center gap-2 font-mono-custom uppercase transition-colors duration-150"
            style={{
              padding: "12px",
              background: "none",
              border: "1px solid var(--border-strong)",
              color: "var(--ink-muted)",
              fontSize: 10,
              letterSpacing: "0.15em",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--amber)";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--amber)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-strong)";
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--ink-muted)";
            }}
          >
            <Phone size={12} />
            07717 547488
          </a>
        </div>

        {/* Footer note */}
        <div
          className="px-6 py-3 font-mono-custom"
          style={{ fontSize: 9, color: "var(--ink-faint)", background: "var(--cream)", borderTop: "1px solid var(--border)", letterSpacing: "0.06em" }}
        >
          Prices include packaging · Postage charged at cost · Last updated 22 May 2026
        </div>
      </div>
    </div>
  );
}
