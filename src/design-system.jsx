/* design-system.jsx — eSIMFly DS v2 reference */

function Swatch({ name, val, sub }) {
  return (
    <div style={{ borderRadius: 10, overflow: "hidden", border: ".5px solid var(--border)" }}>
      <div style={{ height: 64, background: val }} />
      <div style={{ padding: "9px 11px", background: "var(--surface)" }}>
        <div style={{ fontSize: 12.5, fontWeight: 600 }}>{name}</div>
        <div className="t-caption" style={{ fontSize: 11, fontFamily: "ui-monospace, monospace" }}>{sub}</div>
      </div>
    </div>
  );
}

function DSGroup({ title, desc, children }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <div style={{ marginBottom: 16 }}>
        <h2 className="t-h1" style={{ fontSize: 22 }}>{title}</h2>
        {desc && <p className="t-caption" style={{ marginTop: 2 }}>{desc}</p>}
      </div>
      {children}
    </section>
  );
}

function DesignSystem() {
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "40px 40px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <Logo size={30} />
        <span className="es-badge es-badge-accent">Design System v2</span>
      </div>
      <h1 className="t-display" style={{ fontSize: 40, marginTop: 14 }}>Buy once. Land anywhere.</h1>
      <p className="t-body" style={{ color: "var(--text-2)", maxWidth: 560 }}>The complete token + component reference. Switch theme, mode, accent and density from the Tweaks panel to preview every surface.</p>
      <div style={{ height: 1, background: "var(--border)", margin: "28px 0 36px" }} />

      <DSGroup title="Logo" desc="3 ascending bars, rounded, gradient fill + arc. Pro variant for B2B.">
        <div style={{ display: "flex", gap: 30, flexWrap: "wrap", alignItems: "center" }}>
          <div className="es-card" style={{ display: "flex", gap: 28, alignItems: "center", padding: "24px 30px" }}>
            <Logo size={40} showWord={false} />
            <Logo size={30} />
            <LogoPro size={28} />
          </div>
        </div>
      </DSGroup>

      <DSGroup title="B2C palette" desc="Consumer app & website. Cobalt-led, light surfaces.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 12 }}>
          <Swatch name="Cobalt" val="#2563EB" sub="#2563EB" />
          <Swatch name="Sky" val="#3B82F6" sub="#3B82F6" />
          <Swatch name="Mist" val="#DBEAFE" sub="#DBEAFE" />
          <Swatch name="Ice" val="#EFF6FF" sub="#EFF6FF" />
          <Swatch name="Navy" val="#1E3A8A" sub="#1E3A8A" />
          <Swatch name="Page" val="#F8FAFC" sub="#F8FAFC" />
        </div>
      </DSGroup>

      <DSGroup title="B2B palette" desc="Partner portal. Night-navy base, indigo-led.">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 12 }}>
          <Swatch name="Night" val="#07142B" sub="#07142B" />
          <Swatch name="Deep" val="#0F2040" sub="#0F2040" />
          <Swatch name="Border" val="#1E3A5F" sub="#1E3A5F" />
          <Swatch name="Indigo" val="#4338CA" sub="#4338CA" />
          <Swatch name="Violet" val="#6366F1" sub="#6366F1" />
          <Swatch name="Iris" val="#A5B4FC" sub="#A5B4FC" />
        </div>
      </DSGroup>

      <DSGroup title="Status" desc="Shared across B2C + B2B.">
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <span className="es-status es-status-success">Active</span>
          <span className="es-status es-status-warning">Expiring</span>
          <span className="es-status es-status-danger">Expired</span>
          <span className="es-status es-status-info">Tip</span>
          <span className="es-badge es-badge-success"><TI name="leaf" size={11} /> Eco</span>
          <span className="es-badge es-badge-warning">Best seller</span>
          <span className="es-badge es-badge-accent">Featured</span>
        </div>
      </DSGroup>

      <DSGroup title="Typography" desc="Inter · 400/500/600 only. Never 700+ in body.">
        <div className="es-card" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="t-display">Display · 40 / 700</div>
          <div className="t-h1">Heading 1 · 28 / 600</div>
          <div className="t-h2">Heading 2 · 20 / 500</div>
          <div className="t-h3">Heading 3 · 16 / 500</div>
          <div className="t-body" style={{ maxWidth: 560 }}>Body · 15 / 400 / 1.7 — Instant data in 200+ countries. No SIM swap, no roaming bills. Your QR arrives in two minutes.</div>
          <div className="t-caption">Caption · 12 / 400 · muted</div>
          <div className="t-overline">Overline · 10 / 600 · uppercase</div>
        </div>
      </DSGroup>

      <DSGroup title="Buttons" desc="Radius 10/8/7. CTA uses gradient + shadow.">
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <button className="es-btn es-btn-primary es-btn-lg">Get your eSIM</button>
          <button className="es-btn es-btn-primary">Continue</button>
          <button className="es-btn es-btn-outline">See plans</button>
          <button className="es-btn">Secondary</button>
          <button className="es-btn es-btn-ghost" style={{ color: "var(--accent)" }}>Ghost link</button>
          <button className="es-btn es-btn-primary es-btn-sm"><TI name="bolt" size={15} /> Small</button>
        </div>
      </DSGroup>

      <DSGroup title="Cards & inputs" desc="Card radius 12, 0.5px border. Inputs focus-ring 3px.">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          <div className="es-card">
            <div className="t-overline">Standard</div>
            <div style={{ fontWeight: 600, fontSize: 16, marginTop: 6 }}>Japan · 5 GB</div>
            <div className="t-caption">30 days · 5G</div>
          </div>
          <div className="es-card es-card-featured" style={{ position: "relative" }}>
            <span className="es-badge es-badge-accent">Best value</span>
            <div className="t-overline" style={{ marginTop: 12 }}>Featured</div>
            <div style={{ fontWeight: 600, fontSize: 16, marginTop: 6 }}>Unlimited · 30d</div>
            <div className="t-caption">Shaded + ring · draws the click</div>
          </div>
          <div className="es-card" style={{ display: "flex", flexDirection: "column", gap: 10, justifyContent: "center" }}>
            <input className="es-input" placeholder="Email address" />
            <input className="es-input" placeholder="Focus me" />
          </div>
        </div>
      </DSGroup>

      <DSGroup title="Trust signals" desc="Always visible above the fold.">
        <div className="es-card"><TrustBar keys={["ssl", "bolt", "world", "star", "leaf", "head"]} size={13} gap={26} /></div>
      </DSGroup>

      <DSGroup title="Icons" desc="Tabler outline · 20px inline, 24px decorative. Curated for travel, eSIM & telco.">
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            ["Travel", ["plane-departure", "world", "map-pin", "compass", "luggage", "route", "building-airport", "gps"]],
            ["Connectivity & eSIM", ["device-sim", "qrcode", "device-mobile", "wifi", "antenna-bars-5", "cell-signal-5", "router", "access-point"]],
            ["Plans & value", ["infinity", "gauge", "hourglass", "calendar-time", "database", "recycle", "leaf", "world-bolt"]],
            ["Trust, pay & support", ["shield-check", "lock", "discount-check", "credit-card", "wallet", "headset", "message-2", "star"]],
          ].map(([label, names]) => (
            <div key={label} className="es-card">
              <div className="t-overline" style={{ marginBottom: 14 }}>{label}</div>
              <div style={{ display: "flex", gap: 18, flexWrap: "wrap", color: "var(--accent)" }}>
                {names.map((n) => (
                  <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, width: 72 }}>
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: "var(--primary-faint)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <TI name={n} size={24} />
                    </div>
                    <span className="t-caption" style={{ fontSize: 9.5, color: "var(--text-3)", textAlign: "center", lineHeight: 1.25 }}>{n}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DSGroup>
    </div>
  );
}

Object.assign(window, { DesignSystem });
