/* b2b-portal.jsx — eSIMFly Pro partner portal (dark). Internal nav + bulk-issue flow. */

function PortalShell({ nav, setNav, children, onBulk }) {
  const items = [
    ["dashboard", "layout-dashboard", "Dashboard"],
    ["clients", "users", "Clients"],
    ["api", "code", "API & Docs"],
    ["billing", "receipt", "Billing"],
  ];
  return (
    <div style={{ display: "flex", height: "100%", background: "var(--bg)", color: "var(--text)" }}>
      {/* sidebar */}
      <div style={{ width: 232, flex: "0 0 232px", borderRight: "1px solid var(--border)", background: "var(--surface)", display: "flex", flexDirection: "column", padding: "20px 14px" }}>
        <div style={{ padding: "4px 8px 18px" }}><LogoPro size={24} /></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {items.map((it) => {
            const on = nav === it[0];
            return (
              <button key={it[0]} onClick={() => setNav(it[0])} style={{
                display: "flex", alignItems: "center", gap: 11, padding: "10px 12px", borderRadius: 9, border: "none",
                background: on ? "var(--primary-soft)" : "transparent", color: on ? "var(--primary-hover)" : "var(--text-2)",
                fontSize: 14, fontWeight: on ? 600 : 500, textAlign: "left"
              }}>
                <TI name={it[1]} size={20} /> {it[2]}
              </button>
            );
          })}
        </div>
        <button onClick={onBulk} className="es-btn es-btn-primary" style={{ marginTop: 16 }}>
          <TI name="upload" size={18} /> Bulk issue
        </button>
        <div style={{ flex: 1 }} />
        <div style={{ padding: 12, borderRadius: 12, background: "var(--surface-2)", border: "1px solid var(--border)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="t-caption" style={{ fontSize: 11 }}>Plan</span>
            <span className="es-badge es-badge-accent">Scale</span>
          </div>
          <div style={{ fontWeight: 600, fontSize: 13, marginTop: 6 }}>1,284 / 2,000 eSIMs</div>
          <div style={{ marginTop: 8 }}><DataBar used={1284} total={2000} /></div>
        </div>
      </div>
      {/* main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ height: 60, flex: "0 0 60px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 16, padding: "0 24px", background: "var(--surface)" }}>
          <div style={{ position: "relative", display: "flex", alignItems: "center", width: 300 }}>
            <TI name="search" size={18} style={{ position: "absolute", left: 12, color: "var(--text-3)" }} />
            <input className="es-input" placeholder="Search clients, eSIMs, invoices…" style={{ paddingLeft: 38, height: 38, background: "var(--surface-2)" }} />
          </div>
          <div style={{ flex: 1 }} />
          <button style={portalIcon}><TI name="bell" size={20} /></button>
          <button style={portalIcon}><TI name="help" size={20} /></button>
          <div style={{ display: "flex", alignItems: "center", gap: 9, paddingLeft: 8, borderLeft: "1px solid var(--border)" }}>
            <div style={{ width: 34, height: 34, borderRadius: "50%", background: "var(--grad-cta-b2b)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 600, fontSize: 13 }}>NT</div>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Nomad Travel Co.</div>
              <div className="t-caption" style={{ fontSize: 11 }}>Partner · Admin</div>
            </div>
            <TI name="chevron-down" size={16} style={{ color: "var(--text-3)" }} />
          </div>
        </div>
        <div className="es-scroll" style={{ flex: 1, overflow: "auto" }}>{children}</div>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }}>
        <div>
          <h1 className="t-h1">Welcome back, Nomad Travel</h1>
          <p className="t-caption">Here's your eSIM activity for May 2026.</p>
        </div>
        <div style={{ display: "flex", gap: 9 }}>
          <button className="es-btn es-btn-outline es-btn-sm"><TI name="calendar" size={16} /> May 2026</button>
          <button className="es-btn es-btn-outline es-btn-sm"><TI name="download" size={16} /> Export</button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        {STAT_CARDS.map((s) => (
          <div key={s.label} className="es-card" style={{ padding: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: "var(--primary-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TI name={s.icon} size={20} style={{ color: "var(--primary-hover)" }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--success)", display: "inline-flex", alignItems: "center", gap: 2 }}>
                <TI name="trending-up" size={14} /> {s.delta}
              </span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-.6px", marginTop: 14 }}>{s.value}</div>
            <div className="t-caption">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16, marginTop: 16 }}>
        <div className="es-card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <div className="t-h3" style={{ fontWeight: 600 }}>Data delivered</div>
              <div className="t-caption">Last 14 days · TB/day</div>
            </div>
            <span className="es-status es-status-info">Live</span>
          </div>
          <AreaChart />
        </div>
        <div className="es-card" style={{ padding: 20 }}>
          <div className="t-h3" style={{ fontWeight: 600, marginBottom: 14 }}>Top destinations</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            {DESTINATIONS.slice(0, 5).map((d, i) => {
              const pct = [82, 64, 51, 38, 27][i];
              return (
                <div key={d.code} style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <DestChip code={d.code} size={30} hue={d.hue} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4, gap: 8 }}>
                      <span style={{ fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{d.name}</span><span className="t-caption">{pct}%</span>
                    </div>
                    <div style={{ height: 5, borderRadius: 5, background: "var(--surface-2)" }}>
                      <div style={{ width: pct + "%", height: "100%", borderRadius: 5, background: "var(--grad-cta-b2b)" }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="es-card" style={{ padding: 20, marginTop: 16 }}>
        <div className="t-h3" style={{ fontWeight: 600, marginBottom: 12 }}>Recent activity</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {[["device-sim", "Issued 5 GB · Japan", "to Mara Devlin", "2m ago", "success"],
            ["alert-triangle", "Plan expiring · France", "Theo Park · 2 days left", "1h ago", "warning"],
            ["receipt", "Invoice #INV-2061 paid", "$4,820.00", "3h ago", "info"],
            ["refresh", "Top-up 10 GB · USA", "by Aria Nakamura", "5h ago", "success"]].map((a, i, arr) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none" }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <TI name={a[0]} size={18} style={{ color: a[4] === "warning" ? "var(--warning)" : "var(--primary-hover)" }} />
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{a[1]}</span>
                <span style={{ fontSize: 13, color: "var(--text-3)" }}> · {a[2]}</span>
              </div>
              <span className="t-caption">{a[3]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AreaChart() {
  const data = [3.1, 3.6, 3.3, 4.2, 4.0, 5.1, 4.8, 5.6, 5.2, 6.0, 5.7, 6.4, 6.1, 7.0];
  const w = 560, h = 180, pad = 8;
  const max = 8;
  const pts = data.map((v, i) => [pad + (i / (data.length - 1)) * (w - pad * 2), h - pad - (v / max) * (h - pad * 2)]);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = line + ` L${w - pad} ${h - pad} L${pad} ${h - pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", display: "block" }}>
      <defs>
        <linearGradient id="ac" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--primary-hover)" stopOpacity=".28" />
          <stop offset="1" stopColor="var(--primary-hover)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={pad} x2={w - pad} y1={h * g} y2={h * g} stroke="var(--border)" strokeWidth="1" />)}
      <path d={area} fill="url(#ac)" />
      <path d={line} fill="none" stroke="var(--primary-hover)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((p, i) => i === pts.length - 1 && <circle key={i} cx={p[0]} cy={p[1]} r="4" fill="var(--primary-hover)" stroke="var(--surface)" strokeWidth="2" />)}
    </svg>
  );
}

function ClientsTable() {
  const [sel, setSel] = React.useState([]);
  const toggle = (id) => setSel((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
  const allOn = sel.length === CLIENTS.length;
  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <h1 className="t-h1">Client eSIMs</h1>
          <p className="t-caption">{CLIENTS.length} eSIMs · {sel.length} selected</p>
        </div>
        <div style={{ display: "flex", gap: 9 }}>
          <button className="es-btn es-btn-outline es-btn-sm"><TI name="filter" size={16} /> Filter</button>
          <button className="es-btn es-btn-outline es-btn-sm" disabled={!sel.length} style={{ opacity: sel.length ? 1 : .5 }}><TI name="refresh" size={16} /> Top up</button>
          <button className="es-btn es-btn-outline es-btn-sm" disabled={!sel.length} style={{ opacity: sel.length ? 1 : .5 }}><TI name="mail" size={16} /> Resend QR</button>
        </div>
      </div>
      <div className="es-card" style={{ padding: 0, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
          <thead>
            <tr style={{ background: "var(--surface-2)", textAlign: "left" }}>
              <th style={{ ...th, width: 40 }}><input type="checkbox" checked={allOn} onChange={() => setSel(allOn ? [] : CLIENTS.map((c) => c.id))} /></th>
              <th style={th}>Client</th><th style={th}>eSIM ID</th><th style={th}>Destination</th>
              <th style={th}>Data used</th><th style={th}>Status</th><th style={th}>Expires</th><th style={{ ...th, width: 40 }}></th>
            </tr>
          </thead>
          <tbody>
            {CLIENTS.map((c) => {
              const dest = DESTINATIONS.find((d) => d.code === c.dest) || { hue: 200, name: c.dest };
              const on = sel.includes(c.id);
              return (
                <tr key={c.id} style={{ borderTop: "1px solid var(--border)", background: on ? "var(--primary-faint)" : "transparent" }}>
                  <td style={td}><input type="checkbox" checked={on} onChange={() => toggle(c.id)} /></td>
                  <td style={td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <div style={{ width: 30, height: 30, borderRadius: "50%", background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: "var(--text-2)" }}>{c.name.split(" ").map((n) => n[0]).join("")}</div>
                      <span style={{ fontWeight: 500 }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ ...td, fontFamily: "ui-monospace, monospace", color: "var(--text-3)", fontSize: 12 }}>{c.id}</td>
                  <td style={td}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><DestChip code={c.dest} size={24} hue={dest.hue} /> {dest.name}</div></td>
                  <td style={{ ...td, minWidth: 130 }}>
                    <div style={{ fontSize: 12, marginBottom: 4 }}>{c.used} / {c.total === 30 ? "∞" : c.total} GB</div>
                    <DataBar used={c.used} total={c.total} color={c.status === "warning" ? "var(--warning)" : c.status === "danger" ? "var(--danger)" : "var(--accent)"} />
                  </td>
                  <td style={td}><span className={"es-status es-status-" + (c.status === "active" ? "success" : c.status === "warning" ? "warning" : "danger")}>{c.status === "active" ? "Active" : c.status === "warning" ? "Expiring" : "Expired"}</span></td>
                  <td style={{ ...td, color: "var(--text-2)" }}>{c.days === 0 ? "—" : c.days + "d"}</td>
                  <td style={td}><button style={{ ...portalIcon, width: 30, height: 30 }}><TI name="dots" size={18} /></button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ApiDocs() {
  const code = `curl https://api.esimfly.net/v1/esims \\
  -H "Authorization: Bearer sk_live_••••" \\
  -d destination=JP \\
  -d plan=5gb-30d \\
  -d client_email=mara@nomad.co`;
  const resp = `{
  "id": "esim_48201",
  "status": "issued",
  "qr_url": "https://cdn.esimfly.net/qr/48201.png",
  "iccid": "8910390000048201",
  "data_mb": 5120,
  "expires_at": "2026-06-12T00:00:00Z"
}`;
  const endpoints = [
    ["POST", "/v1/esims", "Issue a new eSIM"],
    ["GET", "/v1/esims/:id", "Retrieve eSIM + usage"],
    ["POST", "/v1/esims/:id/topup", "Add data to an eSIM"],
    ["GET", "/v1/plans", "List available plans"],
    ["POST", "/v1/webhooks", "Subscribe to events"],
  ];
  return (
    <div style={{ padding: 24, display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 20 }}>
      <div>
        <h1 className="t-h1">API & Docs</h1>
        <p className="t-body" style={{ color: "var(--text-2)", fontSize: 14.5 }}>Provision eSIMs programmatically. REST, JSON, idempotent. SLA 99.95%.</p>
        <div className="t-overline" style={{ margin: "22px 0 10px" }}>Endpoints</div>
        <div className="es-card" style={{ padding: "4px 16px" }}>
          {endpoints.map((e, i, a) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 11, padding: "12px 0", borderBottom: i < a.length - 1 ? "1px solid var(--border)" : "none" }}>
              <span style={{ fontFamily: "ui-monospace, monospace", fontSize: 11, fontWeight: 700, padding: "3px 7px", borderRadius: 5, background: e[0] === "POST" ? "color-mix(in srgb, var(--success) 16%, transparent)" : "var(--primary-soft)", color: e[0] === "POST" ? "var(--success)" : "var(--accent)" }}>{e[0]}</span>
              <span style={{ fontFamily: "ui-monospace, monospace", fontSize: 13, flex: 1 }}>{e[1]}</span>
              <span className="t-caption" style={{ fontSize: 12 }}>{e[2]}</span>
            </div>
          ))}
        </div>
        <div className="t-overline" style={{ margin: "22px 0 10px" }}>Your keys</div>
        <div className="es-card" style={{ padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
          <TI name="key" size={20} style={{ color: "var(--accent)" }} />
          <code style={{ flex: 1, fontFamily: "ui-monospace, monospace", fontSize: 13 }}>sk_live_••••••••••••8f2a</code>
          <button className="es-btn es-btn-outline es-btn-sm"><TI name="copy" size={15} /> Copy</button>
        </div>
      </div>
      <div>
        <CodeBlock title="Request · issue eSIM" lang="bash" code={code} />
        <div style={{ height: 16 }} />
        <CodeBlock title="200 · Response" lang="json" code={resp} />
      </div>
    </div>
  );
}

function CodeBlock({ title, lang, code }) {
  return (
    <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid var(--border)", background: "var(--surface-2)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text-2)" }}>{title}</span>
        <span className="es-badge">{lang}</span>
      </div>
      <pre style={{ margin: 0, padding: 16, fontFamily: "ui-monospace, 'SF Mono', monospace", fontSize: 12.5, lineHeight: 1.65, color: "var(--text)", overflowX: "auto", whiteSpace: "pre" }}>{code}</pre>
    </div>
  );
}

function Billing() {
  const invoices = [
    ["INV-2061", "May 1 – 31, 2026", "$4,820.00", "paid"],
    ["INV-2042", "Apr 1 – 30, 2026", "$4,210.00", "paid"],
    ["INV-2018", "Mar 1 – 31, 2026", "$3,905.00", "paid"],
    ["INV-1994", "Feb 1 – 28, 2026", "$3,640.00", "paid"],
  ];
  return (
    <div style={{ padding: 24 }}>
      <h1 className="t-h1">Billing</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, margin: "16px 0" }}>
        {[["Current period", "$4,820.00", "Net-30 · due Jun 30"], ["Eco savings", "−$1,640.00", "vs retail this month"], ["Credit balance", "$320.00", "auto-applied next invoice"]].map((c) => (
          <div key={c[0]} className="es-card" style={{ padding: 18 }}>
            <div className="t-caption">{c[0]}</div>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: "-.5px", margin: "6px 0 2px", color: c[1].startsWith("−") ? "var(--success)" : "var(--text)" }}>{c[1]}</div>
            <div className="t-caption">{c[2]}</div>
          </div>
        ))}
      </div>
      <div className="es-card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
          <span className="t-h3" style={{ fontWeight: 600 }}>Invoices</span>
          <button className="es-btn es-btn-outline es-btn-sm"><TI name="download" size={15} /> Download all</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
          <thead><tr style={{ background: "var(--surface-2)", textAlign: "left" }}><th style={th}>Invoice</th><th style={th}>Period</th><th style={th}>Amount</th><th style={th}>Status</th><th style={{ ...th, width: 60 }}></th></tr></thead>
          <tbody>
            {invoices.map((v, i) => (
              <tr key={i} style={{ borderTop: "1px solid var(--border)" }}>
                <td style={{ ...td, fontFamily: "ui-monospace, monospace", fontWeight: 600 }}>{v[0]}</td>
                <td style={{ ...td, color: "var(--text-2)" }}>{v[1]}</td>
                <td style={{ ...td, fontWeight: 600 }}>{v[2]}</td>
                <td style={td}><span className="es-status es-status-success">Paid</span></td>
                <td style={td}><button className="es-btn es-btn-ghost es-btn-sm" style={{ color: "var(--accent)" }}>PDF</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* Bulk-issue modal flow */
function BulkModal({ onClose }) {
  const [step, setStep] = React.useState(0);
  const steps = ["Upload", "Choose plan", "Review", "Done"];
  return (
    <div onClick={onClose} style={{ position: "absolute", inset: 0, zIndex: 80, background: "rgba(3,8,20,.6)", display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(3px)" }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: 560, maxWidth: "92%", background: "var(--surface)", borderRadius: 16, border: "1px solid var(--border)", boxShadow: "var(--shadow-pop)", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 22px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}><TI name="upload" size={20} style={{ color: "var(--accent)" }} /><span className="t-h3" style={{ fontWeight: 600 }}>Bulk issue eSIMs</span></div>
          <button onClick={onClose} style={portalIcon}><TI name="x" size={20} /></button>
        </div>
        {/* stepper */}
        <div style={{ display: "flex", gap: 6, padding: "16px 22px 0" }}>
          {steps.map((s, i) => (
            <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ height: 4, borderRadius: 4, background: i <= step ? "var(--accent)" : "var(--surface-2)" }} />
              <span style={{ fontSize: 11, fontWeight: i === step ? 600 : 500, color: i <= step ? "var(--accent)" : "var(--text-3)" }}>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: 22, minHeight: 230 }}>
          {step === 0 && (
            <div>
              <div className="es-imgph" style={{ height: 130, borderRadius: 12, flexDirection: "column", gap: 8, border: "1.5px dashed var(--border-strong)", background: "var(--surface-2)" }}>
                <TI name="file-upload" size={30} style={{ color: "var(--accent)" }} />
                <span>Drop clients.csv — name, email, destination</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14, padding: "12px 14px", borderRadius: 10, background: "var(--primary-faint)" }}>
                <TI name="file-check" size={20} style={{ color: "var(--success)" }} />
                <span style={{ fontSize: 13.5, flex: 1 }}><b>clients_may.csv</b> · 248 rows detected</span>
                <span className="es-status es-status-success">Valid</span>
              </div>
            </div>
          )}
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {PLANS.slice(1, 4).map((p, i) => (
                <label key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 15px", borderRadius: 10, border: "1px solid " + (i === 1 ? "var(--accent)" : "var(--border)"), background: i === 1 ? "var(--primary-faint)" : "var(--surface)" }}>
                  <input type="radio" name="bp" defaultChecked={i === 1} />
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: 14 }}>{p.data} · {p.days} days</div><div className="t-caption">Multi-country · 5G</div></div>
                  <div style={{ textAlign: "right" }}><div style={{ fontWeight: 600, color: "var(--accent)" }}>${(p.price * 0.7).toFixed(2)}</div><div className="t-caption" style={{ textDecoration: "line-through" }}>${p.price.toFixed(2)}</div></div>
                </label>
              ))}
            </div>
          )}
          {step === 2 && (
            <div className="es-card" style={{ padding: 18 }}>
              {[["Clients", "248 recipients"], ["Plan", "10 GB · 30 days · 5G"], ["Unit price", "$13.65 (30% partner)"], ["Delivery", "Email QR · instant"]].map((r, i, a) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < a.length - 1 ? "1px solid var(--border)" : "none", fontSize: 14 }}>
                  <span style={{ color: "var(--text-2)" }}>{r[0]}</span><span style={{ fontWeight: 500 }}>{r[1]}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, paddingTop: 12, borderTop: "2px solid var(--border)" }}>
                <b>Total</b><b style={{ fontSize: 18, color: "var(--accent)" }}>$3,385.20</b>
              </div>
            </div>
          )}
          {step === 3 && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ width: 60, height: 60, borderRadius: "50%", background: "color-mix(in srgb, var(--success) 16%, transparent)", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <TI name="check" size={30} style={{ color: "var(--success)" }} />
              </div>
              <div className="t-h2" style={{ fontWeight: 600 }}>248 eSIMs issued</div>
              <p className="t-body" style={{ color: "var(--text-2)", fontSize: 14 }}>QR codes are landing in inboxes now. Track them in Clients.</p>
            </div>
          )}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 22px", borderTop: "1px solid var(--border)" }}>
          <button onClick={onClose} className="es-btn es-btn-ghost">Cancel</button>
          {step < 3
            ? <button onClick={() => setStep(step + 1)} className="es-btn es-btn-primary">{step === 2 ? "Issue 248 eSIMs" : "Continue"} <TI name="arrow-right" size={17} /></button>
            : <button onClick={onClose} className="es-btn es-btn-primary">Done</button>}
        </div>
      </div>
    </div>
  );
}

const portalIcon = { width: 36, height: 36, borderRadius: 9, border: "none", background: "transparent", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-2)", cursor: "pointer" };
const th = { padding: "12px 14px", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: ".04em", color: "var(--text-3)" };
const td = { padding: "12px 14px", verticalAlign: "middle" };

function B2BPortal() {
  const [nav, setNav] = React.useState("dashboard");
  const [bulk, setBulk] = React.useState(false);
  return (
    <div style={{ height: "100%", position: "relative" }}>
      <PortalShell nav={nav} setNav={setNav} onBulk={() => setBulk(true)}>
        {nav === "dashboard" && <Dashboard />}
        {nav === "clients" && <ClientsTable />}
        {nav === "api" && <ApiDocs />}
        {nav === "billing" && <Billing />}
      </PortalShell>
      {bulk && <BulkModal onClose={() => setBulk(false)} />}
    </div>
  );
}

Object.assign(window, { B2BPortal });
