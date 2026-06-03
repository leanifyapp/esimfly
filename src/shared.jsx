/* shared.jsx — atoms shared across every eSIMFly screen */

const TI = ({ name, size, style, className }) => (
  <i className={"ti ti-" + name + (className ? " " + className : "")}
     style={{ fontSize: size ? size : undefined, ...style }} />
);

/* Logo: 3 ascending rounded bars over an arc, gradient fill */
function Logo({ size = 26, mono = false, showWord = true }) {
  const gid = React.useMemo(() => "lg" + Math.random().toString(36).slice(2, 8), []);
  const h = size;
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.34 }}>
      <svg width={h} height={h} viewBox="0 0 32 32" fill="none" aria-label="eSIMFly">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--logo-stop-1, #93C5FD)" />
            <stop offset="1" stopColor="var(--logo-stop-2, #2563EB)" />
          </linearGradient>
        </defs>
        <rect x="4"  y="13" width="6" height="11" rx="3" fill={mono ? "currentColor" : `url(#${gid})`} />
        <rect x="13" y="8"  width="6" height="16" rx="3" fill={mono ? "currentColor" : `url(#${gid})`} />
        <rect x="22" y="3"  width="6" height="21" rx="3" fill={mono ? "currentColor" : `url(#${gid})`} />
        <path d="M3 27.5C7 30.5 25 30.5 29 27.5" stroke={mono ? "currentColor" : `url(#${gid})`}
              strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      {showWord && (
        <span style={{ fontSize: size * 0.74, letterSpacing: "-.4px", color: "var(--text)", display: "inline-flex" }}>
          <b style={{ fontWeight: 600 }}>eSIM</b><span style={{ fontWeight: 400 }}>Fly</span>
        </span>
      )}
    </div>
  );
}

function LogoPro({ size = 24 }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Logo size={size} showWord />
      <span style={{
        fontSize: size * 0.42, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase",
        color: "var(--accent)", background: "color-mix(in srgb, var(--accent) 14%, transparent)",
        padding: "3px 7px", borderRadius: 5, marginLeft: -2
      }}>Pro</span>
    </div>
  );
}

/* Trust signal chips (always-on, above the fold) */
const TRUST = {
  ssl:    { icon: "shield-check", text: "SSL · PCI-DSS Secure" },
  bolt:   { icon: "bolt",         text: "Instant QR delivery" },
  world:  { icon: "world",        text: "200+ countries · 5G" },
  star:   { icon: "star",         text: "4.8★ · 50,000+ reviews" },
  leaf:   { icon: "leaf",         text: "Zero plastic · eco eSIM" },
  head:   { icon: "headset",      text: "24/7 support · 2 min reply" },
};
function TrustBar({ keys = ["ssl", "bolt", "world", "star"], size = 12, gap = 22, muted = false, color, iconColor }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: `10px ${gap}px` }}>
      {keys.map((k) => {
        const t = TRUST[k];
        return (
          <div key={k} style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: `calc(${size}px * var(--font-scale))`, fontWeight: 500,
            color: color || (muted ? "var(--text-3)" : "var(--text-2)")
          }}>
            <TI name={t.icon} size={size + 4} style={{ color: iconColor || color || "var(--accent)" }} />
            {t.text}
          </div>
        );
      })}
    </div>
  );
}

/* a flag/emoji-free destination glyph: 2-letter code in a tinted chip */
function DestChip({ code, size = 40, hue }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.28, flex: "0 0 auto",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 600, fontSize: size * 0.36, letterSpacing: ".02em",
      color: hue ? `oklch(0.45 0.13 ${hue})` : "var(--accent)",
      background: hue ? `oklch(0.93 0.04 ${hue})` : "var(--primary-soft)"
    }}>{code}</div>
  );
}

/* signal-strength bars */
function Signal({ level = 3, color = "var(--accent)" }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "flex-end", gap: 2, height: 14 }}>
      {[6, 9, 12, 14].map((h, i) => (
        <span key={i} style={{
          width: 3, height: h, borderRadius: 1,
          background: i < level ? color : "color-mix(in srgb, var(--text-3) 35%, transparent)"
        }} />
      ))}
    </div>
  );
}

/* data progress bar */
function DataBar({ used, total, color = "var(--accent)" }) {
  const pct = Math.min(100, Math.round((used / total) * 100));
  return (
    <div style={{ height: 6, borderRadius: 6, background: "var(--surface-2)", overflow: "hidden" }}>
      <div style={{ width: pct + "%", height: "100%", borderRadius: 6, background: color }} />
    </div>
  );
}

Object.assign(window, { TI, Logo, LogoPro, TrustBar, TRUST, DestChip, Signal, DataBar });
