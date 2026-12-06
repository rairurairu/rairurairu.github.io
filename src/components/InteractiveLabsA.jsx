import { useState } from "react";

export function MicroinsuranceBenchmarks() {
  const rows = [
    {
      label: "Automatic parametric payouts (1M policies)",
      measured: "1.6s",
      target: "5.0s target",
      pct: 32,
      note: "3.1x faster than target · deterministic Rust engine",
    },
    {
      label: "Monthly personalized cover recompute (1M customers)",
      measured: "33s",
      target: "60s target",
      pct: 55,
      note: "1.8x faster than target · compiler-isolated pricing rules",
    },
    {
      label: "Double-entry ledger throughput (PostgreSQL)",
      measured: "8,400 / s",
      target: "5,000 / s target",
      pct: 100,
      isHigherBetter: true,
      note: "1.68x target throughput · idempotent postings",
    },
  ];
  return (
    <div className="lab-card">
      <div className="lab-head">
        <span className="lab-kicker">Measured system benchmarks</span>
        <strong>Deterministic core latency &amp; throughput</strong>
      </div>
      <div className="bench-list">
        {rows.map(r => (
          <div className="bench-row" key={r.label}>
            <div className="bench-top">
              <span className="bench-name">{r.label}</span>
              <span className="bench-nums">
                <strong>{r.measured}</strong>
                <small>{r.target}</small>
              </span>
            </div>
            <div className="bench-track">
              <div className={`bench-fill${r.isHigherBetter ? " is-emerald" : ""}`} style={{ width: `${r.pct}%` }} />
            </div>
            <span className="bench-note">{r.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FypBenchmarkLab() {
  const [metric, setMetric] = useState("speed");
  const views = {
    speed: {
      title: "Average total solve time (seconds · lower is better)",
      sub: "Hybrid scoping cuts end-to-end runtime nearly in half while keeping 100% feasibility.",
      bars: [
        { name: "Few-shot full code generation", val: "56.4s", pct: 100, tone: "muted" },
        { name: "Hybrid LLM-planner + exact solver", val: "30.7s", pct: 54, tone: "acc" },
      ],
    },
    tokens: {
      title: "Average token consumption per instance (lower is better)",
      sub: "Hybrid uses ~29% of the tokens of full code generation at a fraction of the API cost.",
      bars: [
        { name: "Few-shot full code generation", val: "3,224 tok", pct: 100, tone: "muted" },
        { name: "Hybrid LLM-planner + exact solver", val: "948 tok", pct: 29, tone: "emerald" },
      ],
    },
    quality: {
      title: "Feasibility & external Solomon validation",
      sub: "100% feasible across trials, averaging within 1% of a dedicated solver and matching it on external benchmarks.",
      bars: [
        { name: "DeepSeek Hybrid · Frozen Suite Feasibility", val: "100.0%", pct: 100, tone: "emerald" },
        { name: "DeepSeek Few-Shot · Frozen Suite Feasibility", val: "100.0%", pct: 100, tone: "acc" },
        { name: "MiniMax-M2.5 Few-Shot · Frozen Suite Feasibility", val: "83.3%", pct: 83, tone: "amber" },
      ],
    },
  };
  const v = views[metric];
  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Interactive benchmark explorer</span>
          <strong>Hybrid LLM-planner vs. full code generation</strong>
        </div>
        <div className="lab-pills" role="tablist">
          {[["speed", "Speed (~2x)"], ["tokens", "Tokens (~29%)"], ["quality", "Feasibility"]].map(([k, lbl]) => (
            <button key={k} type="button" role="tab" aria-selected={metric === k} className={`lab-pill${metric === k ? " is-active" : ""}`} onClick={() => setMetric(k)}>
              {lbl}
            </button>
          ))}
        </div>
      </div>
      <p className="lab-sub">{v.title}. {v.sub}</p>
      <div className="bench-list">
        {v.bars.map(b => (
          <div className="bench-row" key={b.name}>
            <div className="bench-top">
              <span className="bench-name">{b.name}</span>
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

export function PairingCoreLab() {
  const [buyerMax, setBuyerMax] = useState(24);
  const [sellerMin, setSellerMin] = useState(14);
  const clears = buyerMax >= sellerMin;
  const price = clears ? Math.round(((buyerMax + sellerMin) / 2) * 100) / 100 : null;
  const surplus = clears ? Math.round((buyerMax - sellerMin) * 100) / 100 : 0;

  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Interactive rule simulator · pairing-core</span>
          <strong>Zero-haggle deterministic settlement</strong>
        </div>
        <span className={`lab-status ${clears ? "is-ok" : "is-no"}`}>
          {clears ? "Deal settled · 0 LLM calls" : "No overlap · bounds stay private"}
        </span>
      </div>
      <p className="lab-sub">Adjust private buyer and seller limits to test how the open-source Rust rule settles trades without leaking reservation prices or burning bargaining tokens.</p>
      <div className="sim-grid">
        <label className="sim-ctrl">
          <span>Buyer private max <strong>${buyerMax}</strong></span>
          <input type="range" min="5" max="50" value={buyerMax} onChange={e => setBuyerMax(Number(e.target.value))} />
        </label>
        <label className="sim-ctrl">
          <span>Seller private min <strong>${sellerMin}</strong></span>
          <input type="range" min="5" max="50" value={sellerMin} onChange={e => setSellerMin(Number(e.target.value))} />
        </label>
      </div>
      <div className="sim-out">
        <div>
          <small>Settlement price</small>
          <strong>{clears ? `$${price.toFixed(2)}` : "Rejected"}</strong>
        </div>
        <div>
          <small>Combined surplus</small>
          <strong>{clears ? `$${surplus.toFixed(2)}` : "$0.00"}</strong>
        </div>
        <div>
          <small>Private limits leaked</small>
          <strong>None</strong>
        </div>
        <div>
          <small>Extra model calls</small>
          <strong>0</strong>
        </div>
      </div>
    </div>
  );
}

export function BrandBenchmarkLab() {
  const [view, setView] = useState("audit");
  const levels = [
    ["L1 · Sector", "Consumer Goods"],
    ["L2 · Department", "Personal Electronics"],
    ["L3 · Sub-Department", "Audio & Wearables"],
    ["L4 · Shopper Category", "Wireless Earbuds"],
    ["L5 · Verified Brand Pool", "Canonical IDs + Independent Evidence"],
  ];
  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Interactive audit &amp; taxonomy explorer</span>
          <strong>Why auditing the reference list cut re-test cost by two-thirds</strong>
        </div>
        <div className="lab-pills" role="tablist">
          <button type="button" role="tab" aria-selected={view === "audit"} className={`lab-pill${view === "audit" ? " is-active" : ""}`} onClick={() => setView("audit")}>Error Audit (~75%)</button>
          <button type="button" role="tab" aria-selected={view === "taxonomy"} className={`lab-pill${view === "taxonomy" ? " is-active" : ""}`} onClick={() => setView("taxonomy")}>5-Level Taxonomy</button>
        </div>
      </div>
      {view === "audit" ? (
        <div className="bench-list">
          <div className="bench-row">
            <div className="bench-top">
              <span className="bench-name">Verified-brand match across 51 canonical shopper categories</span>
              <span className="bench-nums"><strong>92.5%</strong></span>
            </div>
            <div className="bench-track"><div className="bench-fill is-emerald" style={{ width: "92.5%" }} /></div>
          </div>
          <div className="bench-row">
            <div className="bench-top">
              <span className="bench-name">Apparent errors traced to incomplete reference lists (real brands verified externally)</span>
              <span className="bench-nums"><strong>~75%</strong></span>
            </div>
            <div className="bench-track"><div className="bench-fill is-acc" style={{ width: "75%" }} /></div>
          </div>
          <div className="bench-row">
            <div className="bench-top">
              <span className="bench-name">Re-test API spend after targeted category verification</span>
              <span className="bench-nums"><strong>1/3 of full rerun</strong></span>
            </div>
            <div className="bench-track"><div className="bench-fill is-amber" style={{ width: "33%" }} /></div>
          </div>
        </div>
      ) : (
        <div className="taxon-chain">
          {levels.map(([lvl, ex], idx) => (
            <div className="taxon-node" key={lvl}>
              <span className="taxon-idx">{String(idx + 1).padStart(2, "0")}</span>
              <div><strong>{lvl}</strong><small>{ex}</small></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
