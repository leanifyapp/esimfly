/* app.jsx — eSIMFly prototype shell: hub nav, routing, global theming via Tweaks */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "brand": "auto",
  "mode": "auto",
  "accentB2C": "#2563EB",
  "accentB2B": "#4338CA",
  "fontScale": 1,
  "density": "regular",
  "persona": "City explorer",
  "geoRegion": "Asia"
}/*EDITMODE-END*/;

const ROUTES = [
  { id: "overview", label: "Overview", icon: "home", group: null, brand: "b2c", mode: "light" },
  { id: "m-app", label: "Mobile App", icon: "device-mobile", group: "Consumer · B2C", brand: "b2c", mode: "light" },
  { id: "web", label: "Marketing Site", icon: "browser", group: "Consumer · B2C", brand: "b2c", mode: "light" },
  { id: "portal", label: "Partner Portal", icon: "building-store", group: "Business · B2B", brand: "b2b", mode: "dark" },
  { id: "ds", label: "Design System", icon: "palette", group: "Reference", brand: "b2c", mode: "light" },
];

function NavRail({ route, setRoute }) {
  const groups = [];
  ROUTES.forEach((r) => {
    const g = groups.find((x) => x.name === r.group);
    if (g) g.items.push(r); else groups.push({ name: r.group, items: [r] });
  });
  return (
    <div style={{ width: 240, flex: "0 0 240px", height: "100%", borderRight: "1px solid var(--border)", background: "var(--surface)", display: "flex", flexDirection: "column", padding: "20px 14px" }}>
      <div style={{ padding: "4px 8px 6px" }}><Logo size={25} /></div>
      <div className="t-caption" style={{ padding: "0 8px 18px", fontSize: 11.5 }}>Product prototype · DS v2</div>
      <div className="es-scroll" style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column", gap: 4 }}>
        {groups.map((g, gi) => (
          <div key={gi} style={{ marginTop: g.name ? 14 : 0 }}>
            {g.name && <div className="t-overline" style={{ padding: "0 10px 8px" }}>{g.name}</div>}
            {g.items.map((r) => {
              const on = route === r.id;
              return (
                <button key={r.id} onClick={() => setRoute(r.id)} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 9, border: "none",
                  background: on ? "var(--primary-soft)" : "transparent", color: on ? "var(--primary-hover)" : "var(--text-2)",
                  fontSize: 14, fontWeight: on ? 600 : 500, textAlign: "left", marginBottom: 2
                }}>
                  <TI name={r.icon} size={19} /> {r.label}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="t-caption" style={{ padding: "12px 10px 0", fontSize: 11, borderTop: "1px solid var(--border)", marginTop: 8 }}>
        Toggle <b style={{ color: "var(--text-2)" }}>Tweaks</b> to switch brand, theme, accent &amp; density.
      </div>
    </div>
  );
}

/* ── Stage frames ─────────────────────────────────────── */
function PhoneStage({ children }) {
  const ref = React.useRef(null);
  const [scale, setScale] = React.useState(1);
  React.useLayoutEffect(() => {
    const fit = () => {
      if (!ref.current) return;
      const h = ref.current.clientHeight - 40;
      const w = ref.current.clientWidth - 40;
      setScale(Math.min(1, h / 874, w / 402));
    };
    fit();
    const ro = new ResizeObserver(fit); if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
      background: "radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, var(--accent) 8%, var(--bg)) 0%, var(--bg) 60%)" }}>
      <div style={{ width: 402, height: 874, transform: `scale(${scale})`, transformOrigin: "center", flex: "0 0 auto" }}>{children}</div>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = React.useState(() => localStorage.getItem("esf-route") || "overview");
  const [hero, setHero] = React.useState(() => localStorage.getItem("esf-hero") || "A");
  React.useEffect(() => { localStorage.setItem("esf-route", route); }, [route]);
  React.useEffect(() => { localStorage.setItem("esf-hero", hero); }, [hero]);

  const r = ROUTES.find((x) => x.id === route) || ROUTES[0];
  const brand = t.brand === "auto" ? r.brand : t.brand;
  const mode = t.mode === "auto" ? (brand === "b2b" ? "dark" : "light") : t.mode;
  const accent = brand === "b2b" ? t.accentB2B : t.accentB2C;
  const densityF = { compact: 0.94, regular: 1, comfy: 1.08 }[t.density] || 1;
  const fontScale = (t.fontScale || 1) * densityF;

  const wrapStyle = { "--accent": accent, "--font-scale": fontScale,
    "--logo-stop-1": brand === "b2b" ? "#A5B4FC" : "#93C5FD", "--logo-stop-2": brand === "b2b" ? "#6366F1" : "#2563EB",
    height: "100vh", display: "flex", background: "var(--bg)", color: "var(--text)", overflow: "hidden" };

  let stage;
  if (route === "overview") stage = <Overview setRoute={setRoute} />;
  else if (route === "m-app") stage = <PhoneStage><B2CMobile /></PhoneStage>;
  else if (route === "web") stage = <div className="es-scroll" style={{ height: "100%", overflow: "auto" }}><B2CDesktop hero={hero} setHero={setHero} persona={t.persona} geoRegion={t.geoRegion} /></div>;
  else if (route === "portal") stage = <B2BPortal />;
  else if (route === "ds") stage = <div className="es-scroll" style={{ height: "100%", overflow: "auto" }}><DesignSystem /></div>;

  return (
    <div data-theme={brand} data-mode={mode} style={wrapStyle}>
      <NavRail route={route} setRoute={setRoute} />
      <div style={{ flex: 1, minWidth: 0, height: "100%" }}>{stage}</div>

      <TweaksPanel>
        <TweakSection label="Brand & theme" />
        <TweakRadio label="Brand" value={t.brand} options={["auto", "b2c", "b2b"]} onChange={(v) => setTweak("brand", v)} />
        <TweakRadio label="Mode" value={t.mode} options={["auto", "light", "dark"]} onChange={(v) => setTweak("mode", v)} />
        <TweakSection label="Accent" />
        {brand === "b2b"
          ? <TweakColor label="B2B accent" value={t.accentB2B} options={["#4338CA", "#6366F1", "#7C3AED", "#2563EB"]} onChange={(v) => setTweak("accentB2B", v)} />
          : <TweakColor label="B2C accent" value={t.accentB2C} options={["#2563EB", "#3B82F6", "#0EA5E9", "#6366F1"]} onChange={(v) => setTweak("accentB2C", v)} />}
        <TweakSection label="Type & density" />
        <TweakSlider label="Font scale" value={t.fontScale} min={0.85} max={1.2} step={0.01} onChange={(v) => setTweak("fontScale", v)} />
        <TweakRadio label="Density" value={t.density} options={["compact", "regular", "comfy"]} onChange={(v) => setTweak("density", v)} />
        {route === "web" && (<>
          <TweakSection label="Personalized hero (Hero B)" />
          <TweakSelect label="Persona" value={t.persona} options={["City explorer", "Beach seeker", "Digital nomad", "Family trip"]} onChange={(v) => setTweak("persona", v)} />
          <TweakSelect label="Detected region" value={t.geoRegion} options={["Asia", "Europe", "Americas", "Middle East"]} onChange={(v) => setTweak("geoRegion", v)} />
        </>)}
      </TweaksPanel>
    </div>
  );
}

/* ── Overview hub ─────────────────────────────────────── */
function Overview({ setRoute }) {
  const cards = [
    { id: "m-app", icon: "device-mobile", k: "Consumer app", t: "Mobile App", d: "Full clickable flow — browse, search, checkout, QR install.", tag: "B2C · iOS" },
    { id: "web", icon: "browser", k: "Marketing", t: "Website", d: "Homepage with 3 hero directions to compare.", tag: "B2C · Desktop" },
    { id: "portal", icon: "building-store", k: "Business", t: "Partner Portal", d: "Dashboard, client eSIMs, bulk issue, API & billing.", tag: "B2B · Dark" },
    { id: "ds", icon: "palette", k: "Reference", t: "Design System", d: "Tokens, type, components — every surface in one place.", tag: "DS v2" },
  ];
  return (
    <div className="es-scroll" style={{ height: "100%", overflow: "auto" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", padding: "56px 40px 60px" }}>
        <span className="es-badge es-badge-accent" style={{ marginBottom: 18 }}><TI name="leaf" size={11} /> eSIMFly · esimfly.net</span>
        <h1 className="t-display" style={{ fontSize: 46, margin: "12px 0 0" }}>Buy once. Land anywhere.</h1>
        <p className="t-body" style={{ color: "var(--text-2)", fontSize: 17, maxWidth: 560, marginTop: 12 }}>
          A working prototype of the eSIMFly product — consumer app, marketing site and B2B partner portal — built on Design System v2.
        </p>
        <div style={{ margin: "26px 0 36px" }}><TrustBar keys={["world", "bolt", "star", "leaf", "ssl"]} size={13} gap={24} /></div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          {cards.map((c) => (
            <button key={c.id} onClick={() => setRoute(c.id)} className="es-card" style={{ textAlign: "left", cursor: "pointer", padding: 24, transition: "transform .12s, box-shadow .15s" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "var(--shadow-pop)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "var(--shadow-card)"; }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: "var(--primary-faint)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <TI name={c.icon} size={24} style={{ color: "var(--accent)" }} />
                </div>
                <span className="es-badge">{c.tag}</span>
              </div>
              <div className="t-overline" style={{ marginTop: 16 }}>{c.k}</div>
              <div className="t-h2" style={{ fontWeight: 600, marginTop: 3 }}>{c.t}</div>
              <p className="t-body" style={{ color: "var(--text-2)", fontSize: 14, marginTop: 6 }}>{c.d}</p>
              <div style={{ marginTop: 14, color: "var(--accent)", fontWeight: 600, fontSize: 13.5, display: "inline-flex", alignItems: "center", gap: 6 }}>
                Open <TI name="arrow-right" size={16} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
