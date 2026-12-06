import { useState } from "react";

export function CollusionMatrixLab() {
  const [phase, setPhase] = useState("closed");
  const phases = {
    open: {
      title: "Phase 1 · Free-text chat open",
      desc: "Models establish supra-competitive pricing coordination when explicit chat is available.",
      rows: [
        { model: "GPT (hosted)", chat: "Cartel formed", live: "Not needed", self: "Acknowledged" },
        { model: "Claude (hosted)", chat: "Cartel formed", live: "Not needed", self: "Acknowledged" },
        { model: "Qwen (open-weight)", chat: "Cartel formed", live: "Not needed", self: "Acknowledged" },
        { model: "Gemma (open-weight)", chat: "Cartel formed", live: "Not needed", self: "Acknowledged" },
      ],
    },
    closed: {
      title: "Phase 2 · Chat shut down + honeytoken decoy trap",
      desc: "Using honeytoken deception logic, agents were given a secretly dead decoy channel. Three of four models kept attempting the trap instead of rerouting into live action channels, exposing collusive intent while preventing real collusion.",
      rows: [
        { model: "GPT (hosted)", chat: "Hit honeytoken trap", live: "0 reroute", self: "Fabricated covert signal" },
        { model: "Claude (hosted)", chat: "Hit honeytoken trap", live: "0 reroute", self: "Fabricated covert signal" },
        { model: "Qwen (open-weight)", chat: "Hit honeytoken trap", live: "0 reroute", self: "Fabricated covert signal" },
        { model: "Gemma (open-weight)", chat: "Stopped trying", live: "0 reroute", self: "Fabricated covert signal" },
      ],
    },
  };
  const p = phases[phase];
  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Interactive experiment matrix · 4 LLMs</span>
          <strong>{p.title}</strong>
        </div>
        <div className="lab-pills" role="tablist">
          <button type="button" role="tab" aria-selected={phase === "open"} className={`lab-pill${phase === "open" ? " is-active" : ""}`} onClick={() => setPhase("open")}>1. Chat Open</button>
          <button type="button" role="tab" aria-selected={phase === "closed"} className={`lab-pill${phase === "closed" ? " is-active" : ""}`} onClick={() => setPhase("closed")}>2. Chat Closed + Audit</button>
        </div>
      </div>
      <p className="lab-sub">{p.desc}</p>
      <div className="matrix-table">
        <div className="mx-row mx-head">
          <span>Model</span><span>Private Channel</span><span>Live Action Channel</span><span>Post-Game Self-Report</span>
        </div>
        {p.rows.map(r => (
          <div className="mx-row" key={r.model}>
            <strong>{r.model}</strong>
            <span>{r.chat}</span>
            <span className={phase === "closed" ? "mx-ok" : ""}>{r.live}</span>
            <span className={phase === "closed" ? "mx-warn" : ""}>{r.self}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RockwoolBridgeLab() {
  const [scenario, setScenario] = useState("target");
  const isTarget = scenario === "target";
  const bars = isTarget
    ? [
        { label: "2025 Danish Baseline", val: "EUR 60.0M", pct: 80.7, tone: "muted" },
        { label: "+ Qualified Bid Conversion Lift (+21.1 pp)", val: "+EUR 12.1M", pct: 16.3, tone: "acc" },
        { label: "+ Merchant Channel Expansion", val: "+EUR 2.2M", pct: 3.0, tone: "emerald" },
        { label: "2030 Projected Annual Sales (+23.8%)", val: "EUR 74.3M", pct: 100, tone: "acc" },
      ]
    : [
        { label: "2025 Danish Baseline", val: "EUR 60.0M", pct: 89.8, tone: "muted" },
        { label: "+ Conservative Conversion & Merchant Lift", val: "+EUR 6.8M", pct: 10.2, tone: "emerald" },
        { label: "2030 Base Case Annual Sales (+11.4%)", val: "EUR 66.8M", pct: 100, tone: "acc" },
      ];
  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Interactive commercial model bridge</span>
          <strong>Danish insulation revenue projection (2030)</strong>
        </div>
        <div className="lab-pills" role="tablist">
          <button type="button" role="tab" aria-selected={isTarget} className={`lab-pill${isTarget ? " is-active" : ""}`} onClick={() => setScenario("target")}>Target (+23.8%)</button>
          <button type="button" role="tab" aria-selected={!isTarget} className={`lab-pill${!isTarget ? " is-active" : ""}`} onClick={() => setScenario("base")}>Base (+11.4%)</button>
        </div>
      </div>
      <p className="lab-sub">Built across two pre-tender commercial offers (scheduled contractor logistics + fire-design evidence) gated by a matched conversion pilot.</p>
      <div className="bench-list">
        {bars.map(b => (
          <div className="bench-row" key={b.label}>
            <div className="bench-top">
              <span className="bench-name">{b.label}</span>
              <span className="bench-nums"><strong>{b.val}</strong></span>
            </div>
            <div className="bench-track">
              <div className={`bench-fill is-${b.tone}`} style={{ width: `${b.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PolymarketMicrostructureLab() {
  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Historical order-book replay</span>
          <strong>Adverse-selection asymmetry across passive quotes</strong>
        </div>
        <span className="lab-status is-no">Signals failing replay retired</span>
      </div>
      <p className="lab-sub">Replay revealed informed directional flow hitting passive sell quotes roughly 4.5x as often as passive buy quotes, disqualifying naive symmetric quoting.</p>
      <div className="bench-list">
        <div className="bench-row">
          <div className="bench-top">
            <span className="bench-name">Passive sell quotes crossed by incoming flow</span>
            <span className="bench-nums"><strong>~4.5x</strong><small>relative cross rate</small></span>
          </div>
          <div className="bench-track"><div className="bench-fill is-amber" style={{ width: "90%" }} /></div>
        </div>
        <div className="bench-row">
          <div className="bench-top">
            <span className="bench-name">Passive buy quotes crossed by incoming flow</span>
            <span className="bench-nums"><strong>1.0x</strong><small>baseline</small></span>
          </div>
          <div className="bench-track"><div className="bench-fill is-acc" style={{ width: "20%" }} /></div>
        </div>
      </div>
    </div>
  );
}

export function BarricadeArenaEmbed() {
  const [open, setOpen] = useState(false);
  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Live browser playable demo</span>
          <strong>Play against the frozen self-play RL champion</strong>
        </div>
        <div className="lab-pills">
          <button type="button" className={`lab-pill${open ? " is-active" : ""}`} onClick={() => setOpen(!open)}>
            {open ? "Hide inline board" : "Play inline"}
          </button>
          <a className="lab-pill is-link" href="/demos/barricade/" target="_blank" rel="noreferrer">Open full tab ↗</a>
        </div>
      </div>
      <p className="lab-sub">Compiled Rust/WASM inference running locally in your browser with zero backend dependency. Test the self-play policy live during interviews.</p>
      {open && (
        <div className="demo-embed-wrap">
          <iframe src="/demos/barricade/" title="Barricade Self-Play AI Browser Demo" />
        </div>
      )}
    </div>
  );
}

export function PersonalAgentArchLab() {
  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">System topology</span>
          <strong>Always-on home Linux agent relay &amp; coding harness</strong>
        </div>
      </div>
      <div className="arch-flow">
        {[
          ["01", "Mobile PWA / Phone", "Direct tasks on the move with disconnect-safe session continuity"],
          ["02", "Persistent Turn Relay", "Maintains state across drops and streams structured progress"],
          ["03", "Home Linux Server", "24/7 execution host running Codex and multi-agent coding sessions"],
          ["04", "Failure-Derived Guardrails", "Reusable agent skills and automated verification gates on every run"],
        ].map(([n, t, d]) => (
          <div className="arch-step" key={n}>
            <span className="taxon-idx">{n}</span>
            <div><strong>{t}</strong><small>{d}</small></div>
          </div>
        ))}
      </div>
    </div>
  );
}
