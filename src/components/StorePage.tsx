"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { records, getDisplayPrice, isVinyl, isBox } from "@/lib/records";
import type { Record } from "@/lib/records";
import RecordCard from "@/components/RecordCard";
import RecordModal from "@/components/RecordModal";
import Sidebar from "@/components/Sidebar";

type SortKey = "artist" | "price-asc" | "price-desc" | "saving" | "stock";
type PriceRange = "all" | "under25" | "25-50" | "50-100" | "over100";

function matchesPrice(r: Record, p: PriceRange): boolean {
  const price = getDisplayPrice(r);
  if (p === "all") return true;
  if (p === "under25") return price < 25;
  if (p === "25-50") return price >= 25 && price <= 50;
  if (p === "50-100") return price > 50 && price <= 100;
  if (p === "over100") return price > 100;
  return true;
}

function matchesFormat(r: Record, f: string): boolean {
  if (!f) return true;
  const fmt = r.format.toLowerCase();
  if (f === "vinyl") return fmt.includes("vinyl 12");
  if (f === "cd") return fmt.includes("cd") || fmt.includes("box") || fmt.includes("lp box");
  if (f === "7") return fmt.includes('7"');
  return true;
}

const topArtists = (() => {
  const counts: Record2 = {};
  type Record2 = { [k: string]: number };
  records.forEach((r) => { counts[r.artist] = (counts[r.artist] || 0) + 1; });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 22)
    .map(([name, count]) => ({ name, count }));
})();

export default function StorePage() {
  const [query, setQuery] = useState("");
  const [format, setFormat] = useState("");
  const [sort, setSort] = useState<SortKey>("artist");
  const [sealedOnly, setSealedOnly] = useState(false);
  const [colouredOnly, setColouredOnly] = useState(false);
  const [activeArtist, setActiveArtist] = useState<string | null>(null);
  const [activePrice, setActivePrice] = useState<PriceRange>("all");
  const [selectedRecord, setSelectedRecord] = useState<Record | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return records.filter((r) => {
      if (q && !r.artist.toLowerCase().includes(q) && !r.title.toLowerCase().includes(q)) return false;
      if (!matchesFormat(r, format)) return false;
      if (!matchesPrice(r, activePrice)) return false;
      if (sealedOnly && !r.sealed) return false;
      if (colouredOnly && !r.colour) return false;
      if (activeArtist && r.artist !== activeArtist) return false;
      return true;
    });
  }, [query, format, activePrice, sealedOnly, colouredOnly, activeArtist]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    if (sort === "artist") return copy.sort((a, b) => a.artist.localeCompare(b.artist));
    if (sort === "price-asc") return copy.sort((a, b) => getDisplayPrice(a) - getDisplayPrice(b));
    if (sort === "price-desc") return copy.sort((a, b) => getDisplayPrice(b) - getDisplayPrice(a));
    if (sort === "saving") return copy.sort((a, b) => (b.saving ?? 0) - (a.saving ?? 0));
    if (sort === "stock") return copy.sort((a, b) => (b.lastCopy ? 1 : 0) - (a.lastCopy ? 1 : 0));
    return copy;
  }, [filtered, sort]);

  const stats = useMemo(() => ({
    total: records.length,
    vinyl: records.filter(isVinyl).length,
    box: records.filter(isBox).length,
  }), []);

  const toggleBtn = (active: boolean) => ({
    padding: "8px 14px",
    background: active ? "var(--amber)" : "none",
    border: `1px solid ${active ? "var(--amber)" : "var(--border-strong)"}`,
    color: active ? "var(--vinyl-dark)" : "var(--ink-muted)",
    cursor: "pointer",
    fontFamily: "'DM Mono', monospace",
    fontSize: 10,
    letterSpacing: "0.12em",
    textTransform: "uppercase" as const,
    transition: "all 0.15s",
    whiteSpace: "nowrap" as const,
  });

  return (
    <>
      {/* HEADER */}
      <header style={{ background: "var(--vinyl-dark)", borderBottom: "2px solid var(--amber)", position: "sticky", top: 0, zIndex: 40 }}>
        <div className="max-w-screen-xl mx-auto px-5 flex items-center justify-between" style={{ height: 68 }}>
          <div>
            <div className="font-display font-black uppercase tracking-widest" style={{ fontSize: "1.4rem", color: "var(--cream)", letterSpacing: "0.09em" }}>
              Tonewalk Records
            </div>
            <div className="font-mono-custom uppercase" style={{ fontSize: 8, letterSpacing: "0.32em", color: "var(--amber)", marginTop: 2 }}>
              Direct Sales · All Prices Include Packaging
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <span className="font-mono-custom" style={{ fontSize: 10, color: "rgba(245,240,232,0.55)", letterSpacing: "0.06em" }}>
              <span style={{ color: "var(--amber-light)" }}>tony.tonewalk@outlook.com</span>
            </span>
            <span className="font-mono-custom" style={{ fontSize: 10, color: "rgba(245,240,232,0.55)", letterSpacing: "0.06em" }}>
              <span style={{ color: "var(--amber-light)" }}>07717 547488</span>
            </span>
          </div>
          <div
            className="hidden sm:block font-mono-custom uppercase"
            style={{ fontSize: 9, letterSpacing: "0.14em", padding: "7px 14px", background: "var(--amber)", color: "var(--vinyl-dark)", fontWeight: 500 }}
          >
            May 2026
          </div>
        </div>
      </header>

      {/* HERO */}
      <section style={{ background: "var(--groove)", position: "relative", overflow: "hidden" }}>
        {/* Decorative vinyl ring */}
        <div
          className="absolute pointer-events-none"
          style={{
            right: -80,
            top: "50%",
            transform: "translateY(-50%)",
            width: 480,
            height: 480,
            borderRadius: "50%",
            border: "48px solid rgba(200,135,58,0.06)",
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            right: 40,
            top: "50%",
            transform: "translateY(-50%)",
            width: 320,
            height: 320,
            borderRadius: "50%",
            border: "2px solid rgba(200,135,58,0.12)",
          }}
        />
        <div className="max-w-screen-xl mx-auto px-5 py-12 relative">
          <p className="font-mono-custom uppercase mb-3" style={{ fontSize: 9, letterSpacing: "0.42em", color: "var(--amber)" }}>
            ● Direct from the collector
          </p>
          <h1 className="font-display leading-none mb-3" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 900, color: "var(--cream)" }}>
            New &amp; Sealed<br />
            <em style={{ color: "var(--amber-light)", fontStyle: "italic" }}>Vinyl, CDs &amp; Boxes</em>
          </h1>
          <p className="mb-7" style={{ fontSize: "0.85rem", fontWeight: 300, color: "rgba(245,240,232,0.6)", maxWidth: 460, lineHeight: 1.75 }}>
            Every item new and sealed unless noted. Buy direct and save vs. eBay — all prices include packaging. Postage at cost.
          </p>
          <div className="flex gap-8 flex-wrap">
            {[
              { num: stats.total, label: "Listings" },
              { num: stats.vinyl, label: "Vinyl LPs" },
              { num: stats.box, label: "Box Sets" },
              { num: "8–21%", label: "Avg. saving" },
            ].map(({ num, label }) => (
              <div key={label}>
                <div className="font-display" style={{ fontSize: "1.8rem", fontWeight: 700, color: "var(--amber-light)", lineHeight: 1 }}>
                  {num}
                </div>
                <div className="font-mono-custom uppercase mt-0.5" style={{ fontSize: 8, letterSpacing: "0.2em", color: "rgba(245,240,232,0.38)" }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTROLS BAR */}
      <div
        style={{
          background: "var(--warm-white)",
          borderBottom: "1px solid var(--border)",
          position: "sticky",
          top: 68,
          zIndex: 30,
        }}
      >
        <div className="max-w-screen-xl mx-auto px-5 py-3 flex flex-wrap items-center gap-2">
          {/* Search */}
          <div className="relative" style={{ flex: "1 1 180px", maxWidth: 320 }}>
            <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--ink-faint)" }} />
            <input
              type="text"
              placeholder="Search artist or title…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full"
              style={{
                paddingLeft: 30,
                paddingRight: 10,
                paddingTop: 8,
                paddingBottom: 8,
                border: "1px solid var(--border-strong)",
                background: "var(--cream)",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.82rem",
                color: "var(--ink)",
                outline: "none",
              }}
            />
          </div>

          {/* Format */}
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            style={{
              padding: "8px 28px 8px 10px",
              border: "1px solid var(--border-strong)",
              background: `var(--cream) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238A7D70'/%3E%3C/svg%3E") no-repeat right 9px center`,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.82rem",
              color: "var(--ink)",
              outline: "none",
              appearance: "none",
              cursor: "pointer",
            }}
          >
            <option value="">All Formats</option>
            <option value="vinyl">Vinyl LP</option>
            <option value="cd">CD / Box Set</option>
            <option value="7">7&quot; / 7&quot; Box</option>
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            style={{
              padding: "8px 28px 8px 10px",
              border: "1px solid var(--border-strong)",
              background: `var(--cream) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%238A7D70'/%3E%3C/svg%3E") no-repeat right 9px center`,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.82rem",
              color: "var(--ink)",
              outline: "none",
              appearance: "none",
              cursor: "pointer",
            }}
          >
            <option value="artist">Artist A–Z</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="saving">Biggest Saving</option>
            <option value="stock">Last Copies First</option>
          </select>

          {/* Toggle buttons */}
          <button style={toggleBtn(sealedOnly)} onClick={() => setSealedOnly(!sealedOnly)}>
            Sealed only
          </button>
          <button style={toggleBtn(colouredOnly)} onClick={() => setColouredOnly(!colouredOnly)}>
            Coloured vinyl
          </button>

          {/* Mobile sidebar toggle */}
          <button
            className="lg:hidden"
            style={toggleBtn(sidebarOpen)}
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <SlidersHorizontal size={11} style={{ display: "inline", marginRight: 5, verticalAlign: -1 }} />
            Filters
          </button>

          {/* Count */}
          <span
            className="ml-auto font-mono-custom"
            style={{ fontSize: 9, color: "var(--ink-faint)", letterSpacing: "0.1em", whiteSpace: "nowrap" }}
          >
            <span style={{ color: "var(--amber)", fontWeight: 500 }}>{sorted.length}</span> items
          </span>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <main className="max-w-screen-xl mx-auto px-5 py-6">
        <div className="flex gap-5 items-start">
          {/* Sidebar desktop */}
          <div className="hidden lg:block flex-shrink-0" style={{ width: 210, position: "sticky", top: 130 }}>
            <Sidebar
              artists={topArtists}
              activeArtist={activeArtist}
              onArtistChange={setActiveArtist}
              activePrice={activePrice}
              onPriceChange={(p) => setActivePrice(p as PriceRange)}
              totalCount={records.length}
            />
          </div>

          {/* Sidebar mobile overlay */}
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-40" style={{ background: "rgba(13,10,8,0.7)" }} onClick={() => setSidebarOpen(false)}>
              <div
                className="absolute left-0 top-0 bottom-0 overflow-y-auto p-4"
                style={{ width: 260, background: "var(--cream)" }}
                onClick={(e) => e.stopPropagation()}
              >
                <Sidebar
                  artists={topArtists}
                  activeArtist={activeArtist}
                  onArtistChange={(a) => { setActiveArtist(a); setSidebarOpen(false); }}
                  activePrice={activePrice}
                  onPriceChange={(p) => { setActivePrice(p as PriceRange); setSidebarOpen(false); }}
                  totalCount={records.length}
                />
              </div>
            </div>
          )}

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {sorted.length === 0 ? (
              <div className="py-16 text-center font-display italic" style={{ fontSize: "1.2rem", color: "var(--ink-faint)" }}>
                No records found — try adjusting your filters
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
                  gap: "1.5px",
                }}
              >
                {sorted.map((r, i) => (
                  <RecordCard
                    key={r.id}
                    record={r}
                    index={i}
                    onClick={() => setSelectedRecord(r)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer style={{ background: "var(--vinyl-dark)", borderTop: "2px solid var(--amber)", marginTop: "4rem", padding: "3rem 0 2rem" }}>
        <div className="max-w-screen-xl mx-auto px-5">
          <div className="grid gap-8 mb-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
            <div>
              <h4 className="font-display mb-3" style={{ fontSize: "1rem", color: "var(--cream)" }}>Tonewalk Records</h4>
              <p style={{ fontSize: "0.8rem", color: "rgba(245,240,232,0.45)", lineHeight: 1.75 }}>
                A personal collection for direct sale. Every item guaranteed new &amp; sealed unless stated.
                Also trading as <em>The Moon Shone Bright</em> (Amazon) and <em>You See Red</em> (Discogs).
              </p>
            </div>
            <div>
              <h4 className="font-display mb-3" style={{ fontSize: "1rem", color: "var(--cream)" }}>Contact</h4>
              <a href="mailto:tony.tonewalk@outlook.com" className="block" style={{ fontSize: "0.8rem", color: "rgba(245,240,232,0.45)", lineHeight: 2, textDecoration: "none" }}>
                tony.tonewalk@outlook.com
              </a>
              <a href="tel:07717547488" className="block" style={{ fontSize: "0.8rem", color: "rgba(245,240,232,0.45)", lineHeight: 2, textDecoration: "none" }}>
                07717 547488
              </a>
            </div>
            <div>
              <h4 className="font-display mb-3" style={{ fontSize: "1rem", color: "var(--cream)" }}>Buying Direct</h4>
              <p style={{ fontSize: "0.8rem", color: "rgba(245,240,232,0.45)", lineHeight: 1.75 }}>
                All prices include packaging. Postage charged at cost. Contact Tony by email or phone to arrange purchase.
              </p>
            </div>
          </div>
          <div
            className="flex justify-between items-center pt-5"
            style={{ borderTop: "1px solid rgba(245,240,232,0.08)" }}
          >
            <span className="font-display" style={{ fontSize: "0.9rem", fontWeight: 900, letterSpacing: "0.1em", color: "var(--amber)", textTransform: "uppercase" }}>
              Tonewalk Records
            </span>
            <span className="font-mono-custom" style={{ fontSize: 9, color: "rgba(245,240,232,0.2)", letterSpacing: "0.1em" }}>
              Last updated 22/05/2026 · All items subject to availability
            </span>
          </div>
        </div>
      </footer>

      {/* MODAL */}
      <RecordModal record={selectedRecord} onClose={() => setSelectedRecord(null)} />
    </>
  );
}
