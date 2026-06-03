/* b2c-desktop.jsx — eSIMFly marketing homepage, desktop. 3 hero directions. */

function WebNav() {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 30, padding: "0 40px", height: 68,
      borderBottom: ".5px solid var(--border)", background: "color-mix(in srgb, var(--surface) 80%, transparent)",
      backdropFilter: "blur(10px)", position: "sticky", top: 0, zIndex: 30
    }}>
      <Logo size={26} />
      <nav style={{ display: "flex", gap: 26, flex: 1 }}>
        {["Destinations", "Plans", "How it works", "Business"].map((l) => (
          <a key={l} href="#" style={{ fontSize: 14.5, fontWeight: 500, color: "var(--text-2)" }}>{l}</a>
        ))}
      </nav>
      <a href="#" style={{ fontSize: 14.5, fontWeight: 500, color: "var(--text-2)" }}>Log in</a>
      <button className="es-btn es-btn-primary es-btn-sm">Get your eSIM</button>
    </div>
  );
}

/* HERO A — split: copy left, device shot right */
function HeroA() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: 50, alignItems: "center", padding: "64px 40px 56px" }}>
      <div>
        <span className="es-badge es-badge-accent" style={{ marginBottom: 18 }}><TI name="leaf" size={11} /> Eco-first eSIM · 200+ countries</span>
        <h1 className="t-display" style={{ fontSize: "calc(56px * var(--font-scale))", margin: "10px 0 0" }}>
          Buy once.<br />Land anywhere.
        </h1>
        <p className="t-body" style={{ color: "var(--text-2)", fontSize: 17, maxWidth: 440, marginTop: 16 }}>
          Instant data in 200+ countries. No SIM swap, no roaming bills. Your QR arrives in 2 minutes.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 26 }}>
          <button className="es-btn es-btn-primary es-btn-lg"><TI name="world" size={19} /> Find your destination</button>
          <button className="es-btn es-btn-outline es-btn-lg">See plans</button>
        </div>
        <div style={{ marginTop: 30 }}><TrustBar keys={["star", "bolt", "ssl"]} size={13} gap={26} /></div>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", inset: "-8% -4%", background: "var(--grad)", opacity: .12, filter: "blur(40px)", borderRadius: 40 }} />
        <image-slot id="web-hero-device" style={{ width: "100%", height: "440px", position: "relative", display: "block" }}
          shape="rounded" radius="24" placeholder="Phone / lifestyle hero shot"></image-slot>
      </div>
    </div>
  );
}

/* HERO B — personalized, auto-rotating destination background.
   In production the destination set + "detected" city would come from an IP-geo +
   persona lookup; here persona & region are Tweaks so the targeting is demoable. */
const PERSONA_DESTS = {
  "City explorer": ["JP", "US", "GB", "SG"],
  "Beach seeker": ["TH", "ES", "AE", "IT"],
  "Digital nomad": ["TH", "JP", "ES", "MX"],
  "Family trip": ["FR", "IT", "US", "JP"],
};
const GEO_CITY = { "Asia": "Singapore", "Europe": "London", "Americas": "New York", "Middle East": "Dubai" };

function HeroB({ persona = "City explorer", geoRegion = "Asia" }) {
  const codes = PERSONA_DESTS[persona] || PERSONA_DESTS["City explorer"];
  const dests = codes.map((c) => DESTINATIONS.find((d) => d.code === c)).filter(Boolean);
  const homeCity = GEO_CITY[geoRegion] || "Singapore";
  const [i, setI] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => { setI(0); }, [persona]);
  React.useEffect(() => {
    if (paused || dests.length < 2) return;
    const t = setInterval(() => setI((p) => (p + 1) % dests.length), 4500);
    return () => clearInterval(t);
  }, [paused, dests.length, persona]);
  const cur = dests[i] || dests[0];

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      style={{ position: "relative", overflow: "hidden", minHeight: 588, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
      {/* rotating background layers — generated, branded gradients tinted per destination */}
      {dests.map((d, idx) => (
        <div key={d.code} style={{ position: "absolute", inset: 0, opacity: idx === i ? 1 : 0, transition: "opacity 1.1s ease", transitionProperty: "opacity" }}>
          <div style={{
            position: "absolute", inset: 0,
            transform: idx === i ? "scale(1.06)" : "scale(1)", transition: "transform 6.5s ease-out",
            backgroundImage: [
              "radial-gradient(120% 80% at 14% 8%, rgba(255,255,255,.22), transparent 52%)",
              `radial-gradient(110% 95% at 92% 104%, oklch(0.38 0.14 ${d.hue} / .7), transparent 60%)`,
              "repeating-linear-gradient(125deg, rgba(255,255,255,.05) 0 2px, transparent 2px 24px)",
              `linear-gradient(135deg, oklch(0.58 0.16 ${d.hue}) 0%, oklch(0.33 0.13 ${(d.hue + 32) % 360}) 100%)`,
            ].join(", "),
          }} />
        </div>
      ))}
      {/* legibility scrim */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(7,16,33,.42) 0%, rgba(7,16,33,.20) 40%, rgba(7,16,33,.56) 100%)" }} />

      {/* content */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 760, padding: "40px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "6px 8px 6px 13px", borderRadius: 24, background: "rgba(255,255,255,.16)", border: "1px solid rgba(255,255,255,.28)", backdropFilter: "blur(8px)", fontSize: 13, fontWeight: 500 }}>
          <TI name="map-pin" size={16} /> Looks like you're near {homeCity}
          <span style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(255,255,255,.6)" }} />
          {persona}
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 8px", borderRadius: 16, background: "rgba(255,255,255,.92)", color: "var(--primary)", fontSize: 10.5, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase" }}>
            <TI name="bolt" size={11} /> Personalized
          </span>
        </div>

        <h1 className="t-display" style={{ fontSize: "calc(56px * var(--font-scale))", margin: "20px 0 0", color: "#fff", textShadow: "0 2px 24px rgba(0,0,0,.3)" }}>Data the moment you land</h1>
        <p style={{ fontSize: 17, opacity: .94, marginTop: 14, textShadow: "0 1px 12px rgba(0,0,0,.3)" }}>Search a country, pick a plan, scan a QR. That's it.</p>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 26, background: "var(--surface)", borderRadius: 14, padding: 8, boxShadow: "var(--shadow-pop)" }}>
          <TI name="search" size={22} style={{ color: "var(--accent)", marginLeft: 10 }} />
          <input className="es-input" placeholder={"Try " + cur.name + " — 5G from $" + cur.from.toFixed(2)} style={{ border: "none", boxShadow: "none", fontSize: 16, background: "transparent", color: "var(--text)" }} />
          <button className="es-btn es-btn-primary es-btn-lg">Search</button>
        </div>

        {/* persona recommendations double as the rotation control */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginTop: 16 }}>
          {dests.map((d, idx) => {
            const on = idx === i;
            return (
              <button key={d.code} onClick={() => setI(idx)} style={{
                display: "inline-flex", alignItems: "center", gap: 7, padding: "7px 13px 7px 8px", borderRadius: 20,
                border: "1px solid " + (on ? "rgba(255,255,255,.9)" : "rgba(255,255,255,.3)"),
                background: on ? "rgba(255,255,255,.95)" : "rgba(255,255,255,.12)", color: on ? "var(--text)" : "#fff",
                fontSize: 13.5, fontWeight: 500, backdropFilter: "blur(6px)", transition: "all .2s"
              }}>
                <DestChip code={d.code} size={20} hue={d.hue} /> {d.name}
                <span style={{ fontSize: 12, fontWeight: 600, color: on ? "var(--accent)" : "rgba(255,255,255,.85)" }}>${d.from.toFixed(2)}</span>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 30, display: "flex", justifyContent: "center" }}><TrustBar keys={["world", "bolt", "leaf", "ssl"]} size={12.5} gap={22} color="rgba(255,255,255,.92)" iconColor="#fff" /></div>
      </div>
    </div>
  );
}

/* HERO C — bold full-bleed gradient with stats */
function HeroC() {
  return (
    <div style={{ position: "relative", overflow: "hidden", padding: "70px 40px 60px", background: "var(--grad)", color: "#fff" }}>
      <div style={{ position: "absolute", inset: 0, opacity: .18, backgroundImage: "repeating-linear-gradient(120deg, transparent 0 30px, rgba(255,255,255,.4) 30px 31px)" }} />
      <div style={{ position: "relative", maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 20, background: "rgba(255,255,255,.18)", fontSize: 12, fontWeight: 600, letterSpacing: ".04em" }}>
          <TI name="leaf" size={13} /> ZERO PLASTIC · ECO eSIM
        </span>
        <h1 className="t-display" style={{ fontSize: "calc(60px * var(--font-scale))", margin: "16px 0 0", color: "#fff" }}>Buy once. Land anywhere.</h1>
        <p style={{ fontSize: 18, opacity: .92, marginTop: 14 }}>Global 5G data from $3.20. Delivered before you board.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28 }}>
          <button className="es-btn es-btn-lg" style={{ background: "#fff", color: "var(--primary)" }}>Get your eSIM</button>
          <button className="es-btn es-btn-lg" style={{ background: "rgba(255,255,255,.16)", color: "#fff", border: "1px solid rgba(255,255,255,.4)" }}>Browse destinations</button>
        </div>
        <div style={{ display: "flex", gap: 50, justifyContent: "center", marginTop: 44 }}>
          {[["200+", "countries"], ["5G", "networks"], ["2 min", "to connect"], ["50k+", "travelers"]].map((s) => (
            <div key={s[1]}>
              <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-1px" }}>{s[0]}</div>
              <div style={{ fontSize: 13, opacity: .85 }}>{s[1]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DestGrid({ persona = "City explorer", geoRegion = "Asia" }) {
  const REGION_OF = { "Asia": "Asia", "Europe": "Europe", "Americas": "Americas", "Middle East": "Mid. East" };
  const homeCity = GEO_CITY[geoRegion] || "Singapore";
  const list = React.useMemo(() => {
    const codes = PERSONA_DESTS[persona] || PERSONA_DESTS["City explorer"];
    const regionName = REGION_OF[geoRegion];
    const seen = new Set(); const out = [];
    codes.forEach((c) => { const d = DESTINATIONS.find((x) => x.code === c); if (d) { out.push({ d, tag: "For " + persona.toLowerCase() + "s", kind: "persona" }); seen.add(c); } });
    DESTINATIONS.filter((d) => d.region === regionName && !seen.has(d.code)).forEach((d) => { out.push({ d, tag: "Trending near you", kind: "geo" }); seen.add(d.code); });
    DESTINATIONS.filter((d) => !seen.has(d.code)).forEach((d) => { out.push({ d, tag: d.code === "JP" ? "Best seller" : null, kind: "other" }); seen.add(d.code); });
    return out.slice(0, 8);
  }, [persona, geoRegion]);

  return (
    <div style={{ padding: "56px 40px" }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 22 }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <div className="t-overline">Recommended for you</div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 7px", borderRadius: 5, background: "color-mix(in srgb, var(--accent) 14%, transparent)", color: "var(--accent)", fontSize: 10, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase" }}><TI name="bolt" size={11} /> Personalized</span>
          </div>
          <h2 className="t-h1" style={{ marginTop: 6 }}>Picked for a {persona.toLowerCase()} near {homeCity}</h2>
          <p className="t-caption" style={{ marginTop: 4 }}>Tailored from your location, device language and recent searches — updates as your intent changes.</p>
        </div>
        <button className="es-btn es-btn-ghost" style={{ color: "var(--accent)" }}>All 200+ countries <TI name="arrow-right" size={17} /></button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {list.map(({ d, tag, kind }) => (
          <div key={d.code} className="es-card" style={{ padding: 0, overflow: "hidden", cursor: "pointer" }}>
            <div style={{ position: "relative" }}>
              <image-slot id={"web-dest-" + d.code} style={{ width: "100%", height: "120px" }} shape="rect" placeholder={d.name}></image-slot>
              {tag && (
                <span style={{ position: "absolute", top: 10, left: 10, display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 9px", borderRadius: 16, fontSize: 11, fontWeight: 600,
                  background: kind === "other" ? "rgba(255,255,255,.92)" : "rgba(7,16,33,.62)", color: kind === "other" ? "#92590a" : "#fff", backdropFilter: "blur(6px)" }}>
                  {kind === "geo" && <TI name="map-pin" size={12} />}{kind === "persona" && <TI name="star" size={12} />}{tag}
                </span>
              )}
            </div>
            <div style={{ padding: "13px 15px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <DestChip code={d.code} size={28} hue={d.hue} />
                <div style={{ fontWeight: 600, fontSize: 15, flex: 1 }}>{d.name}</div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                <span className="t-caption">{d.nets} · {d.plans} plans</span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: "var(--accent)" }}>from ${d.from.toFixed(2)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HowItWorks() {
  const steps = [
    ["search", "Pick your destination", "Search 200+ countries and choose a data plan that fits your trip.", "web-how-1", "Illustration: map + search"],
    ["qrcode", "Get your QR instantly", "Pay securely. Your eSIM QR lands in your inbox within 2 minutes.", "web-how-2", "Illustration: QR to phone"],
    ["plane", "Land & connect", "Scan once. Data activates the moment you arrive — no roaming bills.", "web-how-3", "Illustration: plane + signal"],
  ];
  return (
    <div style={{ padding: "56px 40px", background: "var(--surface-2)" }}>
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div className="t-overline">How it works</div>
        <h2 className="t-h1" style={{ marginTop: 6 }}>Connected in three steps</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20, maxWidth: 1040, margin: "0 auto" }}>
        {steps.map((s, i) => (
          <div key={i} className="es-card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ position: "relative", background: "var(--primary-faint)" }}>
              <image-slot id={s[3]} style={{ width: "100%", height: "168px" }} shape="rect" placeholder={s[4]}></image-slot>
              <span style={{ position: "absolute", top: 12, left: 12, width: 30, height: 30, borderRadius: "50%", background: "var(--accent)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 600, boxShadow: "var(--shadow-cta)" }}>{i + 1}</span>
            </div>
            <div style={{ padding: "22px 24px 26px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                <TI name={s[0]} size={22} style={{ color: "var(--accent)" }} />
                <div style={{ fontWeight: 600, fontSize: 17 }}>{s[1]}</div>
              </div>
              <p className="t-body" style={{ color: "var(--text-2)", fontSize: 14.5, marginTop: 6 }}>{s[2]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BizBand() {
  return (
    <div style={{ padding: "48px 40px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 40, alignItems: "center", background: "var(--c-night)", borderRadius: 20, padding: "44px 44px", color: "#E2E8F0", overflow: "hidden", position: "relative" }}>
        <div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 11px", borderRadius: 20, background: "rgba(99,102,241,.2)", color: "#A5B4FC", fontSize: 12, fontWeight: 600, letterSpacing: ".06em" }}>FOR BUSINESS</span>
          <h2 className="t-h1" style={{ color: "#fff", marginTop: 14 }}>Issue eSIMs to your whole team or fleet</h2>
          <p style={{ color: "#94A3B8", fontSize: 15, lineHeight: 1.7, marginTop: 10, maxWidth: 460 }}>
            Bulk-provision, track usage live, and bill per client. API-first, SLA-backed, 30% off retail at volume.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
            <button className="es-btn es-btn-lg" style={{ background: "var(--grad-cta-b2b)", color: "#fff" }}>Explore eSIMFly Pro</button>
            <button className="es-btn es-btn-lg" style={{ background: "transparent", color: "#fff", border: "1px solid #2c4d7a" }}>Book a demo</button>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[["device-sim", "Bulk issue", "1,000s in one upload"], ["chart-line", "Live usage", "Per-client tracking"], ["api", "REST API", "Provision in code"], ["receipt", "One invoice", "Net-30 billing"]].map((c) => (
            <div key={c[1]} style={{ background: "#0F2040", border: "1px solid #1E3A5F", borderRadius: 12, padding: 16 }}>
              <TI name={c[0]} size={22} style={{ color: "#A5B4FC" }} />
              <div style={{ fontWeight: 600, fontSize: 14, marginTop: 10 }}>{c[1]}</div>
              <div style={{ fontSize: 12, color: "#94A3B8", marginTop: 2 }}>{c[2]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WebFooter() {
  const cols = [
    ["Product", ["Destinations", "Plans", "How it works", "App"]],
    ["Business", ["eSIMFly Pro", "API docs", "Pricing", "Book a demo"]],
    ["Company", ["About", "Eco pledge", "Careers", "Press"]],
    ["Support", ["Help center", "Install guide", "Contact", "Status"]],
  ];
  return (
    <div style={{ padding: "48px 40px 36px", borderTop: ".5px solid var(--border)", background: "var(--surface)" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr repeat(4, 1fr)", gap: 30 }}>
        <div>
          <Logo size={24} />
          <p className="t-caption" style={{ maxWidth: 220, marginTop: 12 }}>Buy once. Land anywhere. Eco-first global eSIM for 200+ countries.</p>
        </div>
        {cols.map((c) => (
          <div key={c[0]}>
            <div className="t-overline" style={{ marginBottom: 12 }}>{c[0]}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              {c[1].map((l) => <a key={l} href="#" style={{ fontSize: 13.5, color: "var(--text-2)" }}>{l}</a>)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, paddingTop: 20, borderTop: ".5px solid var(--border)" }}>
        <span className="t-caption">© 2026 eSIMFly · esimfly.net</span>
        <TrustBar keys={["ssl", "leaf"]} size={11.5} muted />
      </div>
    </div>
  );
}

function B2CDesktop({ hero, setHero, persona, geoRegion }) {
  return (
    <div style={{ background: "var(--bg)", minHeight: "100%" }}>
      <WebNav />
      <div style={{ position: "relative" }}>
        {hero === "A" && <HeroA />}
        {hero === "B" && <HeroB persona={persona} geoRegion={geoRegion} />}
        {hero === "C" && <HeroC />}
        <HeroSwitch hero={hero} setHero={setHero} />
      </div>
      <DestGrid persona={persona} geoRegion={geoRegion} />
      <HowItWorks />
      <BizBand />
      <WebFooter />
    </div>
  );
}

/* floating control to compare hero directions */
function HeroSwitch({ hero, setHero }) {
  return (
    <div style={{
      position: "absolute", top: 16, right: 40, zIndex: 20, display: "flex", alignItems: "center", gap: 8,
      background: "color-mix(in srgb, var(--surface) 92%, transparent)", border: ".5px solid var(--border)",
      borderRadius: 24, padding: "6px 8px 6px 14px", boxShadow: "var(--shadow-card)", backdropFilter: "blur(8px)"
    }}>
      <span className="t-overline" style={{ fontSize: 10 }}>Hero</span>
      {["A", "B", "C"].map((h) => (
        <button key={h} onClick={() => setHero(h)} style={{
          width: 30, height: 30, borderRadius: 16, border: "none", fontWeight: 600, fontSize: 13,
          background: hero === h ? "var(--accent)" : "var(--surface-2)", color: hero === h ? "#fff" : "var(--text-2)"
        }}>{h}</button>
      ))}
    </div>
  );
}

Object.assign(window, { B2CDesktop });
