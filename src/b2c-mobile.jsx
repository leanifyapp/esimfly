/* b2c-mobile.jsx — eSIMFly consumer app, full clickable flow inside the phone */

/* generated default avatar (gradient + initial) — user can still drop their own photo */
const AVATAR_SVG = "<svg xmlns='http://www.w3.org/2000/svg' width='80' height='80'><defs><linearGradient id='ag' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#60A5FA'/><stop offset='1' stop-color='#1D4ED8'/></linearGradient></defs><rect width='80' height='80' rx='40' fill='url(#ag)'/><text x='40' y='53' font-family='Inter,system-ui,sans-serif' font-size='36' font-weight='600' fill='#fff' text-anchor='middle'>A</text></svg>";
const AVATAR_DATA = "data:image/svg+xml," + encodeURIComponent(AVATAR_SVG);

/* Featured promotional packages */
const PROMOS = [
  { id:"wc26",   tag:"Limited · 2026",  icon:"trophy",  title:"World Cup Bundle",  sub:"USA · Mexico · Canada",     data:"20 GB", days:45, price:28.00, codes:["US","MX","CA"], hues:[250,130,0]   },
  { id:"euro26", tag:"Summer special",   icon:"map-2",   title:"Euro Explorer",     sub:"France · Spain · Italy",    data:"15 GB", days:30, price:22.00, codes:["FR","ES","IT"], hues:[265,40,145]  },
  { id:"asia5g", tag:"5G bundle",        icon:"bolt",    title:"Asia 5G Pass",      sub:"Japan · Thailand · S'pore", data:"10 GB", days:21, price:18.00, codes:["JP","TH","SG"], hues:[10,150,0]   },
];

/* deterministic pseudo-QR matrix (decorative, not scannable) */
function QRCode({ size = 150, seed = 7 }) {
  const n = 21;
  let s = seed * 9301 + 49297;
  const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const cells = [];
  const finder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (finder(r, c)) continue;
    if (rnd() > 0.52) cells.push([r, c]);
  }
  const u = size / n;
  const FinderEl = ({ r, c }) => (
    <g>
      <rect x={c * u} y={r * u} width={7 * u} height={7 * u} rx={u * 1.2} fill="var(--text)" />
      <rect x={(c + 1) * u} y={(r + 1) * u} width={5 * u} height={5 * u} rx={u} fill="#fff" />
      <rect x={(c + 2) * u} y={(r + 2) * u} width={3 * u} height={3 * u} rx={u * 0.6} fill="var(--text)" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: "block" }}>
      <rect x="0" y="0" width={size} height={size} fill="#fff" />
      {cells.map(([r, c], i) => (
        <rect key={i} x={c * u + u * 0.08} y={r * u + u * 0.08} width={u * 0.84} height={u * 0.84} rx={u * 0.22} fill="var(--text)" />
      ))}
      <FinderEl r={0} c={0} /><FinderEl r={0} c={n - 7} /><FinderEl r={n - 7} c={0} />
    </svg>
  );
}

/* phone app shell: status-aware header + content + bottom tabs */
function AppFrame({ children, tab, onTab, header, noScroll }) {
  const tabs = [
    { id: "shop", icon: "world", label: "Shop" },
    { id: "sims", icon: "device-sim", label: "My eSIMs" },
    { id: "help", icon: "headset", label: "Help" },
    { id: "me", icon: "user", label: "Account" },
  ];
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      {header}
      <div className="es-scroll" style={{ flex: 1, overflow: noScroll ? "hidden" : "auto", overflowX: "hidden" }}>
        {children}
      </div>
      <div style={{
        display: "flex", borderTop: ".5px solid var(--border)", background: "var(--surface)",
        paddingBottom: 22, paddingTop: 8
      }}>
        {tabs.map((t) => {
          const on = t.id === tab;
          return (
            <button key={t.id} onClick={() => onTab(t.id)} style={{
              flex: 1, background: "none", border: "none", display: "flex", flexDirection: "column",
              alignItems: "center", gap: 3, color: on ? "var(--accent)" : "var(--text-3)", padding: "4px 0"
            }}>
              <TI name={t.icon} size={23} />
              <span style={{ fontSize: 10.5, fontWeight: on ? 600 : 500 }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* simple top header used on inner screens */
function InnerHeader({ title, onBack, right }) {
  return (
    <div style={{
      paddingTop: 58, paddingBottom: 12, paddingLeft: 14, paddingRight: 16,
      display: "flex", alignItems: "center", gap: 10, background: "var(--surface)",
      borderBottom: ".5px solid var(--border)"
    }}>
      {onBack && (
        <button onClick={onBack} style={{
          width: 38, height: 38, borderRadius: 11, border: "none", background: "var(--surface-2)",
          display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text)"
        }}><TI name="chevron-left" size={22} /></button>
      )}
      <div className="t-h2" style={{ flex: 1, fontWeight: 600 }}>{title}</div>
      {right}
    </div>
  );
}

/* ── HOME ─────────────────────────────────────────────── */
function MHome({ go }) {
  const popular = DESTINATIONS.filter((d) => d.top);
  const header = (
    <div style={{ paddingTop: 58, padding: "58px 18px 0", background: "var(--surface)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Logo size={24} />
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <button style={{ ...iconBtn, position: "relative" }}>
            <TI name="bell" size={20} />
            <span style={{ position: "absolute", top: 7, right: 8, width: 8, height: 8, borderRadius: "50%", background: "var(--danger)", border: "2px solid var(--surface)" }} />
          </button>
          <div style={{ position: "relative", flex: "0 0 auto" }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 0 2px var(--surface), 0 0 0 3.5px var(--accent)" }}>
              <image-slot id="m-avatar" src={AVATAR_DATA} style={{ width: "38px", height: "38px" }} shape="circle" placeholder="Add photo"></image-slot>
            </div>
            <span style={{ position: "absolute", right: 0, bottom: 0, width: 11, height: 11, borderRadius: "50%", background: "var(--success)", border: "2px solid var(--surface)" }} />
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <AppFrame tab="shop" onTab={(t) => { if (t === "sims") go("sims"); }} header={header}>
      <div style={{ padding: "16px 18px 26px" }}>
        <div className="t-display" style={{ fontSize: "calc(32px * var(--font-scale))" }}>Where to next?</div>
        <div className="t-body" style={{ color: "var(--text-2)", marginTop: 2 }}>Buy once. Land anywhere.</div>

        <button onClick={() => go("search")} style={{
          marginTop: 16, width: "100%", display: "flex", alignItems: "center", gap: 10,
          background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12,
          padding: "14px 16px", color: "var(--text-3)", fontSize: 15, boxShadow: "var(--shadow-card)"
        }}>
          <TI name="search" size={20} style={{ color: "var(--accent)" }} />
          Search 200+ countries…
        </button>

        <div style={{ marginTop: 14 }}>
          <TrustBar keys={["bolt", "world", "leaf"]} size={11.5} gap={16} />
        </div>

        {/* active eSIM card */}
        <div className="es-card" onClick={() => go("sims")} style={{ marginTop: 20, padding: 16, cursor: "pointer" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <DestChip code="JP" size={38} hue={10} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>Japan · 5 GB</div>
                <div className="t-caption">Expires in 12 days</div>
              </div>
            </div>
            <span className="es-status es-status-success">Active</span>
          </div>
          <div style={{ marginTop: 12 }}><DataBar used={2.1} total={5} /></div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span className="t-caption">2.1 GB used</span>
            <span className="t-caption">2.9 GB left</span>
          </div>
        </div>

        <SectionTitle title="Featured promotions" />
        <div style={{ margin: "0 -18px", padding: "0 18px 6px", display: "flex", gap: 12, overflowX: "auto", scrollbarWidth: "none" }}>
          {PROMOS.map((promo) => (
            <div key={promo.id} style={{
              flex: "0 0 192px", borderRadius: 16, overflow: "hidden", cursor: "pointer",
              background: "linear-gradient(140deg, #07142B 0%, #1E3A8A 100%)",
              border: ".5px solid rgba(255,255,255,.12)", padding: "14px 14px 13px",
            }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 9.5, fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "#93C5FD", background: "rgba(37,99,235,.28)", padding: "3px 8px", borderRadius: 6 }}>
                <TI name={promo.icon} size={10} /> {promo.tag}
              </span>
              <div style={{ marginTop: 9, fontWeight: 700, fontSize: 15, color: "#fff", lineHeight: 1.2 }}>{promo.title}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.55)", marginTop: 2 }}>{promo.sub}</div>
              <div style={{ display: "flex", gap: 5, marginTop: 10 }}>
                {promo.codes.map((code, ci) => (
                  <DestChip key={code} code={code} size={24} hue={promo.hues[ci]} />
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 11, borderTop: "1px solid rgba(255,255,255,.1)", paddingTop: 9 }}>
                <span style={{ fontSize: 18, fontWeight: 700, color: "#93C5FD" }}>${promo.price.toFixed(2)}</span>
                <span style={{ fontSize: 10.5, color: "rgba(255,255,255,.5)" }}>{promo.data} · {promo.days}d</span>
              </div>
            </div>
          ))}
        </div>

        <SectionTitle title="Popular destinations" action="See all" onAction={() => go("search")} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {popular.map((d) => (
            <button key={d.code} onClick={() => go("plans", d)} style={destCard}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <DestChip code={d.code} size={36} hue={d.hue} />
                {d.code === "JP" && <span className="es-badge es-badge-warning">Best seller</span>}
              </div>
              <div style={{ marginTop: 10, fontWeight: 600, fontSize: 15, textAlign: "left" }}>{d.name}</div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 2 }}>
                <span className="t-caption">{d.nets} · {d.plans} plans</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>${d.from.toFixed(2)}</span>
              </div>
            </button>
          ))}
        </div>

        <SectionTitle title="Regional & global" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {REGIONS.map((r) => (
            <button key={r.code} onClick={() => go("plans", { code: r.code, name: r.name, hue: r.hue, nets: "5G", plans: 6 })} style={regionRow}>
              <DestChip code={r.code} size={40} hue={r.hue} />
              <div style={{ flex: 1, textAlign: "left" }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{r.name}</div>
                <div className="t-caption">{r.count} countries · one eSIM</div>
              </div>
              <span style={{ fontSize: 13, color: "var(--text-3)" }}>from <b style={{ color: "var(--accent)" }}>${r.from.toFixed(2)}</b></span>
              <TI name="chevron-right" size={18} style={{ color: "var(--text-3)" }} />
            </button>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}

/* ── SEARCH ───────────────────────────────────────────── */
function MSearch({ go, back }) {
  const [q, setQ] = React.useState("");
  const list = DESTINATIONS.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()) || d.code.toLowerCase().includes(q.toLowerCase()));
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <div style={{ paddingTop: 58, padding: "58px 16px 12px", background: "var(--surface)", borderBottom: ".5px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={back} style={{ ...iconBtn, background: "var(--surface-2)" }}><TI name="chevron-left" size={22} /></button>
          <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center" }}>
            <TI name="search" size={19} style={{ position: "absolute", left: 13, color: "var(--text-3)" }} />
            <input autoFocus className="es-input" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Country, region or city" style={{ paddingLeft: 40, height: 44 }} />
          </div>
        </div>
      </div>
      <div className="es-scroll" style={{ flex: 1, overflow: "auto", padding: "10px 0" }}>
        {!q && <div style={{ padding: "8px 20px 4px" }} className="t-overline">Trending now</div>}
        {list.map((d) => (
          <button key={d.code} onClick={() => go("plans", d)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "11px 20px",
            background: "none", border: "none", borderBottom: ".5px solid var(--border)"
          }}>
            <DestChip code={d.code} size={36} hue={d.hue} />
            <div style={{ flex: 1, textAlign: "left" }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{d.name}</div>
              <div className="t-caption">{d.region} · {d.nets} · {d.plans} plans</div>
            </div>
            <span style={{ fontSize: 13, color: "var(--text-3)" }}>from <b style={{ color: "var(--accent)" }}>${d.from.toFixed(2)}</b></span>
          </button>
        ))}
        {list.length === 0 && <div style={{ padding: 30, textAlign: "center", color: "var(--text-3)" }}>No matches for “{q}”.</div>}
      </div>
    </div>
  );
}

/* ── PLANS for a destination ──────────────────────────── */
function MPlans({ dest, go, back }) {
  return (
    <AppFrameStatic header={<InnerHeader title={dest.name} onBack={back} right={<button style={iconBtn}><TI name="heart" size={20} /></button>} />}>
      <div style={{ padding: "0 0 26px" }}>
        <div style={{ position: "relative", height: 150, margin: "0", overflow: "hidden" }}>
          <image-slot id={"m-dest-" + dest.code} style={{ width: "100%", height: "150px" }} shape="rect"
            placeholder={dest.name + " photo"}></image-slot>
        </div>
        <div style={{ padding: "14px 18px 0" }}>
          <div className="es-card" style={{ padding: 14, display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <Signal level={4} /><span style={{ fontSize: 13, fontWeight: 600 }}>{dest.nets}</span>
            </div>
            <Divider /><Stat label="Coverage" value="98%" /><Divider /><Stat label="Carriers" value="3" />
            <Divider /><Stat label="From" value={"$" + dest.from.toFixed(2)} />
          </div>

          <div style={{ marginTop: 14, marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <div className="t-h3" style={{ fontWeight: 600 }}>Data plans</div>
            <span className="t-caption">Prices in USD</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {PLANS.map((p) => {
              const gbNum = p.data === "Unlimited" ? null : parseFloat(p.data);
              const fillPct = gbNum ? Math.min(100, (gbNum / 20) * 100) : 100;
              const perDay = (p.price / p.days).toFixed(2);
              return (
                <button
                  key={p.id}
                  onMouseEnter={() => window.dispatchEvent(new CustomEvent("esf-plan-focus", { detail: { plan: p, dest } }))}
                  onMouseLeave={() => window.dispatchEvent(new CustomEvent("esf-plan-focus", { detail: null }))}
                  onClick={() => go("detail", { dest, plan: p })}
                  className={"es-card" + (p.best ? " es-card-featured" : "")}
                  style={{ padding: "14px 12px 12px", textAlign: "left", position: "relative", display: "flex", flexDirection: "column", gap: 7, cursor: "pointer" }}>
                  {p.best && (
                    <span className="es-badge es-badge-accent" style={{ position: "absolute", top: -8, left: 10, fontSize: 9, padding: "2px 7px" }}>Best value</span>
                  )}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-.4px", lineHeight: 1 }}>{p.data}</span>
                    {p.eco && <TI name="leaf" size={13} style={{ color: "var(--success)" }} />}
                  </div>
                  <div style={{ height: 4, borderRadius: 3, background: "var(--surface-2)", overflow: "hidden" }}>
                    <div style={{ width: fillPct + "%", height: "100%", borderRadius: 3,
                      background: p.best ? "var(--accent)" : "color-mix(in srgb, var(--accent) 50%, transparent)" }} />
                  </div>
                  <div className="t-caption" style={{ fontSize: 10.5 }}>{p.days} days · {dest.nets}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 2 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "var(--accent)" }}>${p.price.toFixed(2)}</span>
                    <span className="t-caption" style={{ fontSize: 10 }}>${perDay}/day</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </AppFrameStatic>
  );
}

/* ── DETAIL + CHECKOUT ────────────────────────────────── */
function MDetail({ ctx, go, back }) {
  const { dest, plan } = ctx;
  const [pay, setPay] = React.useState("apple");
  const total = plan.price;
  return (
    <AppFrameStatic header={<InnerHeader title="Checkout" onBack={back} />}>
      <div style={{ padding: "16px 18px 26px" }}>
        <div className="es-card" style={{ padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <DestChip code={dest.code} size={44} hue={dest.hue} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 16 }}>{dest.name}</div>
              <div className="t-caption">{plan.data} · {plan.days} days · {dest.nets}</div>
            </div>
            <span className="es-status es-status-info">eSIM</span>
          </div>
        </div>

        <div className="t-overline" style={{ margin: "20px 0 8px" }}>What's included</div>
        <div className="es-card" style={{ padding: "6px 16px" }}>
          {[["wifi", plan.data + " high-speed data"], ["bolt", "Instant QR — installs in 2 min"], ["world", dest.name + " · " + dest.nets + " network"], ["leaf", "Zero-plastic eco eSIM"], ["refresh", "Top up anytime, no new SIM"]].map((r, i, a) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: i < a.length - 1 ? ".5px solid var(--border)" : "none" }}>
              <TI name={r[0]} size={20} style={{ color: "var(--accent)" }} />
              <span style={{ fontSize: 14 }}>{r[1]}</span>
            </div>
          ))}
        </div>

        <div className="t-overline" style={{ margin: "20px 0 8px" }}>Payment</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
          {[["apple", "brand-apple", "Apple Pay"], ["card", "credit-card", "Visa ···· 4242"], ["paypal", "brand-paypal", "PayPal"]].map((m) => (
            <button key={m[0]} onClick={() => setPay(m[0])} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "13px 15px", borderRadius: 10,
              border: "1px solid " + (pay === m[0] ? "var(--accent)" : "var(--border)"),
              background: pay === m[0] ? "var(--primary-faint)" : "var(--surface)", color: "var(--text)"
            }}>
              <TI name={m[1]} size={21} />
              <span style={{ flex: 1, textAlign: "left", fontSize: 14, fontWeight: 500 }}>{m[2]}</span>
              <span style={{
                width: 19, height: 19, borderRadius: "50%", border: "2px solid " + (pay === m[0] ? "var(--accent)" : "var(--border-strong)"),
                background: pay === m[0] ? "var(--accent)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center"
              }}>{pay === m[0] && <TI name="check" size={11} style={{ color: "#fff" }} />}</span>
            </button>
          ))}
        </div>

        <div className="es-card" style={{ padding: 16, marginTop: 20 }}>
          <Row k="Plan" v={"$" + plan.price.toFixed(2)} />
          <Row k="Eco discount" v="−$0.00" muted />
          <Row k="Taxes" v="Included" muted />
          <div style={{ height: 1, background: "var(--border)", margin: "10px 0" }} />
          <Row k={<b>Total</b>} v={<b style={{ fontSize: 17 }}>${total.toFixed(2)}</b>} />
        </div>
      </div>

      <div style={{ padding: "12px 18px 26px", borderTop: ".5px solid var(--border)", background: "var(--surface)" }}>
        <div style={{ marginBottom: 9 }}><TrustBar keys={["ssl"]} size={11} /></div>
        <button onClick={() => go("qr", ctx)} className="es-btn es-btn-primary es-btn-lg" style={{ width: "100%" }}>
          <TI name="lock" size={18} /> Pay ${total.toFixed(2)} · Get QR
        </button>
      </div>
    </AppFrameStatic>
  );
}

/* ── QR INSTALL ───────────────────────────────────────── */
function MQR({ ctx, go }) {
  const { dest, plan } = ctx;
  return (
    <AppFrameStatic header={<InnerHeader title="Your eSIM is ready" onBack={() => go("home")} />}>
      <div style={{ padding: "12px 18px 26px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 7, color: "var(--success)", fontWeight: 600, fontSize: 14, marginBottom: 14 }}>
          <TI name="circle-check-filled" size={20} /> Payment confirmed · delivered instantly
        </div>
        <div className="es-card" style={{ padding: 22, display: "inline-block" }}>
          <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,.08)" }}>
            <QRCode size={172} seed={dest.code.charCodeAt(0) + plan.days} />
          </div>
          <div style={{ marginTop: 12, fontWeight: 600 }}>{dest.name} · {plan.data}</div>
          <div className="t-caption">Scan with another device, or install directly</div>
        </div>

        <div style={{ display: "flex", gap: 10, margin: "16px 0 6px" }}>
          <button className="es-btn es-btn-primary" style={{ flex: 1 }}><TI name="device-mobile" size={18} /> Install now</button>
          <button className="es-btn es-btn-outline" style={{ flex: 1 }}><TI name="download" size={18} /> Save QR</button>
        </div>

        <div className="t-overline" style={{ textAlign: "left", margin: "20px 0 8px" }}>3 steps to connect</div>
        <div className="es-card" style={{ padding: "4px 16px", textAlign: "left" }}>
          {[["Tap “Install now”", "We add the eSIM to your device automatically."], ["Turn on data roaming", "Settings → Cellular → eSIMFly → Data Roaming."], ["Land & connect", "Activates the moment you arrive in " + dest.name + "."]].map((s, i, a) => (
            <div key={i} style={{ display: "flex", gap: 13, padding: "13px 0", borderBottom: i < a.length - 1 ? ".5px solid var(--border)" : "none" }}>
              <span style={{ width: 26, height: 26, borderRadius: "50%", flex: "0 0 auto", background: "var(--accent)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600 }}>{i + 1}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{s[0]}</div>
                <div className="t-caption">{s[1]}</div>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => go("sims")} className="es-btn es-btn-ghost" style={{ marginTop: 14, color: "var(--accent)", fontWeight: 600 }}>
          View in My eSIMs <TI name="arrow-right" size={17} />
        </button>
      </div>
    </AppFrameStatic>
  );
}

/* ── MY eSIMS ─────────────────────────────────────────── */
function MSims({ go }) {
  const header = <InnerHeader title="My eSIMs" right={<button style={iconBtn} onClick={() => go("search")}><TI name="plus" size={22} /></button>} />;
  return (
    <AppFrame tab="sims" onTab={(t) => go(t === "shop" ? "home" : t)} header={header}>
      <div style={{ padding: "16px 18px 26px", display: "flex", flexDirection: "column", gap: 12 }}>
        {[{ d: DESTINATIONS[0], data: "5 GB", used: 2.1, total: 5, st: "success", lbl: "Active", days: "12 days left" },
          { d: DESTINATIONS[3], data: "3 GB", used: 2.8, total: 3, st: "warning", lbl: "Expiring", days: "2 days left" }].map((s, i) => (
          <div key={i} className="es-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <DestChip code={s.d.code} size={40} hue={s.d.hue} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{s.d.name} · {s.data}</div>
                <div className="t-caption">{s.days}</div>
              </div>
              <span className={"es-status es-status-" + s.st}>{s.lbl}</span>
            </div>
            <div style={{ marginTop: 12 }}><DataBar used={s.used} total={s.total} color={s.st === "warning" ? "var(--warning)" : "var(--accent)"} /></div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              <span className="t-caption">{s.used} GB used</span>
              <span className="t-caption">{(s.total - s.used).toFixed(1)} GB left</span>
            </div>
            <div style={{ display: "flex", gap: 9, marginTop: 13 }}>
              <button className="es-btn es-btn-primary es-btn-sm" style={{ flex: 1 }}>Top up</button>
              <button className="es-btn es-btn-outline es-btn-sm" style={{ flex: 1 }}>Details</button>
            </div>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}

/* helpers */
const iconBtn = { width: 38, height: 38, borderRadius: 11, border: "none", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text)" };
const destCard = { background: "var(--surface)", border: ".5px solid var(--border)", borderRadius: 14, padding: 14, boxShadow: "var(--shadow-card)", cursor: "pointer" };
const regionRow = { display: "flex", alignItems: "center", gap: 12, background: "var(--surface)", border: ".5px solid var(--border)", borderRadius: 12, padding: "12px 14px", boxShadow: "var(--shadow-card)", cursor: "pointer" };
function SectionTitle({ title, action, onAction }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", margin: "24px 0 12px" }}>
      <div className="t-h3" style={{ fontWeight: 600 }}>{title}</div>
      {action && <button onClick={onAction} style={{ background: "none", border: "none", color: "var(--accent)", fontWeight: 600, fontSize: 13 }}>{action}</button>}
    </div>
  );
}
function Stat({ label, value }) {
  return <div style={{ textAlign: "center" }}><div style={{ fontSize: 14, fontWeight: 600 }}>{value}</div><div className="t-caption" style={{ fontSize: 10.5 }}>{label}</div></div>;
}
const Divider = () => <div style={{ width: 1, height: 26, background: "var(--border)" }} />;
function Row({ k, v, muted }) {
  return <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 14, color: muted ? "var(--text-2)" : "var(--text)" }}><span>{k}</span><span>{v}</span></div>;
}
/* AppFrame variant with no bottom tabs, custom header (for stacked inner screens) */
function AppFrameStatic({ header, children }) {
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      {header}
      <div className="es-scroll" style={{ flex: 1, overflow: "auto", overflowX: "hidden" }}>{children}</div>
    </div>
  );
}

/* ── Phone router ─────────────────────────────────────── */
function B2CMobile() {
  const [stack, setStack] = React.useState([{ s: "home" }]);
  const top = stack[stack.length - 1];
  const go = (s, ctx) => {
    if (s === "home") return setStack([{ s: "home" }]);
    if (s === "sims") return setStack([{ s: "home" }, { s: "sims" }]);
    setStack((st) => [...st, { s, ctx }]);
  };
  const back = () => setStack((st) => (st.length > 1 ? st.slice(0, -1) : st));
  let screen;
  const safeGo = (s, ctx) => { if (["home", "search", "plans", "detail", "qr", "sims"].includes(s)) go(s, ctx); };
  if (top.s === "home") screen = <MHome go={safeGo} />;
  else if (top.s === "sims") screen = <MSims go={safeGo} />;
  else if (top.s === "search") screen = <MSearch go={go} back={back} />;
  else if (top.s === "plans") screen = <MPlans dest={top.ctx} go={go} back={back} />;
  else if (top.s === "detail") screen = <MDetail ctx={top.ctx} go={go} back={back} />;
  else if (top.s === "qr") screen = <MQR ctx={top.ctx} go={go} />;
  return <IOSDevice dark={false}>{screen}</IOSDevice>;
}

Object.assign(window, { B2CMobile, QRCode });
