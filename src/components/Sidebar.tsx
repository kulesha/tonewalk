"use client";

interface Props {
  artists: { name: string; count: number }[];
  activeArtist: string | null;
  onArtistChange: (a: string | null) => void;
  activePrice: string;
  onPriceChange: (p: string) => void;
  totalCount: number;
}

const PRICE_RANGES = [
  { id: "all", label: "All prices" },
  { id: "under25", label: "Under £25" },
  { id: "25-50", label: "£25 – £50" },
  { id: "50-100", label: "£50 – £100" },
  { id: "over100", label: "Over £100" },
];

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div
      className="overflow-hidden"
      style={{ border: "1px solid var(--border)", background: "var(--warm-white)", marginBottom: "1rem" }}
    >
      <div
        className="font-mono-custom uppercase"
        style={{
          fontSize: 9,
          fontWeight: 500,
          letterSpacing: "0.28em",
          color: "var(--ink-faint)",
          padding: "9px 14px",
          borderBottom: "1px solid var(--border)",
          background: "var(--cream)",
        }}
      >
        {title}
      </div>
      <div className="py-1">{children}</div>
    </div>
  );
}

function SidebarOpt({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count?: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between px-3.5 py-1.5 transition-colors duration-100 text-left"
      style={{
        background: active ? "var(--amber-pale)" : "transparent",
        cursor: "pointer",
        border: "none",
      }}
      onMouseEnter={(e) => {
        if (!active) (e.currentTarget as HTMLButtonElement).style.background = "rgba(245,229,200,0.5)";
      }}
      onMouseLeave={(e) => {
        if (!active) (e.currentTarget as HTMLButtonElement).style.background = "transparent";
      }}
    >
      <span
        style={{
          fontSize: "0.78rem",
          color: active ? "var(--amber)" : "var(--ink-muted)",
          fontWeight: active ? 500 : 400,
        }}
      >
        {label}
      </span>
      {count !== undefined && (
        <span
          className="font-mono-custom"
          style={{
            fontSize: 9,
            color: "var(--ink-faint)",
            background: "rgba(26,22,18,0.07)",
            padding: "1px 6px",
            letterSpacing: "0.05em",
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
}

export default function Sidebar({ artists, activeArtist, onArtistChange, activePrice, onPriceChange, totalCount }: Props) {
  return (
    <aside>
      <SidebarSection title="Artist">
        <SidebarOpt
          label="All Artists"
          count={totalCount}
          active={activeArtist === null}
          onClick={() => onArtistChange(null)}
        />
        {artists.map((a) => (
          <SidebarOpt
            key={a.name}
            label={a.name}
            count={a.count}
            active={activeArtist === a.name}
            onClick={() => onArtistChange(a.name)}
          />
        ))}
      </SidebarSection>

      <SidebarSection title="Price Range">
        {PRICE_RANGES.map((p) => (
          <SidebarOpt
            key={p.id}
            label={p.label}
            active={activePrice === p.id}
            onClick={() => onPriceChange(p.id)}
          />
        ))}
      </SidebarSection>
    </aside>
  );
}
