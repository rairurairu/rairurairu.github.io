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

export function AtsAblationLab() {
  const [view, setView] = useState("compute");
  const isCompute = view === "compute";

  const computeBars = [
    {
      label: "Skill Agent (SKILL.md, Tools ON · 22.3 turns · 29.3 tool calls)",
      val: "5.04x / 23.9x",
      sub: "3,080M nano-AIU · 5.3 min · 5,808 tool-schema tok",
      pct: 100,
      tone: "amber",
    },
    {
      label: "Raw Agent (free-form, Tools ON · 9.0 turns · 9.3 tool calls)",
      val: "1.44x / 6.9x",
      sub: "882M nano-AIU · 2.0 min · 5,808 tool-schema tok",
      pct: 29,
      tone: "muted",
    },
    {
      label: "Scoped-Tool Harness (Ours, Mode A, Tools ON · 11.0 turns · 14.7 calls)",
      val: "1.00x Fair",
      sub: "611M nano-AIU · 96.7s · same 5,808 tool-schema tok",
      pct: 20,
      tone: "emerald",
    },
    {
      label: "2-Turn Contract (Ours, Mode B, 0-Tool · 2.0 turns · 0 calls)",
      val: "0.21x / 1.0x",
      sub: "129M nano-AIU · 64.9s · 0 tool tokens",
      pct: 5,
      tone: "emerald",
    },
    {
      label: "Deterministic Tick (Ours, 0-LLM scheduled baseline)",
      val: "0.0x",
      sub: "0 LLM compute · 0.00% drift",
      pct: 1,
      tone: "acc",
    },
  ];

  const auditRows = [
    {
      arm: "Raw Agent (Tools ON)",
      score: "2.67 / 8",
      ew: "+4.26% .. +41.39%",
      note: "3/3 leaked adjusted_close; skipped next-open lag & purged WF-CV",
      ok: false,
    },
    {
      arm: "Skill Agent (SKILL.md, Tools ON)",
      score: "7.67 / 8",
      ew: "+28.44% .. +70.68%",
      note: "Silent +43.2 pp split double-counting bug in Trial #3",
      ok: false,
    },
    {
      arm: "Scoped-Tool Harness (Ours, Tools ON)",
      score: "8.00 / 8",
      ew: "+27.49% (0.00% drift)",
      note: "Fair Tools-ON test: 5.04x less compute, 21.8x lower variance, 0 ad-hoc backtest scripts",
      ok: true,
    },
    {
      arm: "2-Turn Contract (Ours, 0-Tool)",
      score: "8.00 / 8",
      ew: "+27.49% (0.00% drift)",
      note: "Bounded JSON boundary: 23.9x less compute per run, 168x annual savings",
      ok: true,
    },
    {
      arm: "Deterministic Tick (0-LLM)",
      score: "8.00 / 8",
      ew: "+27.49% (0.00% drift)",
      note: "Bit-for-bit baseline for daily scheduled operations",
      ok: true,
    },
  ];

  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Controlled 15-trial, 5-arm fair ablation · Same model &amp; 9-ETF panel</span>
          <strong>{isCompute ? "Fair Tools-ON win (5.04x) & 2-turn savings (23.9x) vs. Skill Tax" : "8-invariant anti-leakage & benchmark integrity audit"}</strong>
        </div>
        <div className="lab-pills" role="tablist">
          <button type="button" role="tab" aria-selected={isCompute} className={`lab-pill${isCompute ? " is-active" : ""}`} onClick={() => setView("compute")}>Compute &amp; Efficiency</button>
          <button type="button" role="tab" aria-selected={!isCompute} className={`lab-pill${!isCompute ? " is-active" : ""}`} onClick={() => setView("audit")}>8-Invariant Audit</button>
        </div>
      </div>
      <p className="lab-sub">
        {isCompute
          ? "Fifteen controlled trials (3 per arm) on the exact same frozen 626-session 9-ETF panel and frontier model. Even with tool calling fully enabled (same 5,808-token schema overhead), our Scoped-Tool Harness cuts compute 5.04x vs. Skill Agent (35.4x annual hybrid savings) and beats Raw Agent by 1.44x; optional 2-turn zero-tool mode saves 23.9x per run (168x annually)."
          : "Every run was scored against 8 binary invariants (no adjusted_close, next-open lag, purged WF-CV, 2x cost stress, prefix causality <= 1e-12, DSR/PBO/SPA, SQLite ledger, equal-weight benchmark accuracy)."}
      </p>
      {isCompute ? (
        <div className="bench-list">
          {computeBars.map(b => (
            <div className="bench-row" key={b.label}>
              <div className="bench-top">
                <span className="bench-name">{b.label}</span>
                <span className="bench-nums"><strong>{b.val}</strong><small>{b.sub}</small></span>
              </div>
              <div className="bench-track">
                <div className={`bench-fill is-${b.tone}`} style={{ width: `${b.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="matrix-table">
          <div className="mx-row mx-head">
            <span>Architecture Arm</span><span>Invariants</span><span>Reported EW Return</span><span>Observed Behavior</span>
          </div>
          {auditRows.map(r => (
            <div className="mx-row" key={r.arm}>
              <strong>{r.arm}</strong>
              <span className={r.ok ? "mx-ok" : "mx-warn"}>{r.score}</span>
              <span className={r.ok ? "mx-ok" : "mx-warn"}>{r.ew}</span>
              <span>{r.note}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function IntentionWorkflowLab() {
  const [mode, setMode] = useState("intention");
  const isIntention = mode === "intention";

  const steps = isIntention
    ? [
        ["01", "Zero-token local Git capture", "Polls Codex, Claude Code, OpenCode, Pi, and Hermes Agent session stores verbatim into .intention/prompts/ without storing old assistant replies."],
        ["02", "Independent requirement recovery", "A stronger future model reads the user's exact prompts and corrections in order, labeling explicit vs. inferred requirements with cited prompt IDs."],
        ["03", "Observable acceptance checks first", "Derives concrete pass/fail checks from original user intent before inspecting legacy code or generated docs."],
        ["04", "Clean keep / repair / refactor / rebuild", "Tests current behavior against those checks and supports isolated rebuild checkouts when a stronger model justifies replacing legacy AI code."],
      ]
    : [
        ["01", "Earlier weaker model writes code & docs", "Initial coding agents ship workarounds, verbose PRDs, and stale repo instructions tailored to yesterday's model limits."],
        ["02", "Context pollution accumulates in Git", "Generated architecture docs and patch layers obscure what the user actually wanted versus what an older model patched around."],
        ["03", "Stronger future models get anchored", "When a newer agent reads polluted docs and legacy code first, it preserves outdated compromises instead of finding a simpler direct solution."],
        ["04", "Expensive manual re-explanation", "Without verbatim original prompts, the developer has to re-explain core intent from scratch to unlock newer model capability."],
      ];

  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Interactive workflow comparison · Context pollution vs. raw intent</span>
          <strong>{isIntention ? "How verbatim prompt journals future-proof a repo" : "Why legacy AI artifacts become context pollution"}</strong>
        </div>
        <div className="lab-pills" role="tablist">
          <button type="button" role="tab" aria-selected={isIntention} className={`lab-pill${isIntention ? " is-active" : ""}`} onClick={() => setMode("intention")}>With Intention Journal</button>
          <button type="button" role="tab" aria-selected={!isIntention} className={`lab-pill${!isIntention ? " is-active" : ""}`} onClick={() => setMode("polluted")}>Default AI Repo</button>
        </div>
      </div>
      <p className="lab-sub">
        {isIntention
          ? "Models keep getting better at understanding human intent. Preserving the exact user prompts lets stronger future agents verify or rebuild a project directly from uncorrupted requirements."
          : "Code and generated docs from earlier weaker agents can turn into global technical debt, seeding context pollution into every future agent session."}
      </p>
      <div className="arch-flow">
        {steps.map(([n, t, d]) => (
          <div className="arch-step" key={n}>
            <span className="taxon-idx">{n}</span>
            <div><strong>{t}</strong><small>{d}</small></div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GeminiEduBridgeLab() {
  const [view, setView] = useState("topology");
  const isTopology = view === "topology";

  const routingRows = [
    { task: "Deep Research & cited synthesis", owner: "Gemini EDU (browser)", why: "Offloads high-token web research to EDU quota", ok: true },
    { task: "Huge logs, specs, diffs & PDFs", owner: "Gemini Notebook", why: "Compresses multi-file context into compact JSON", ok: true },
    { task: "Repo edits & local test suites", owner: "Primary coding agent", why: "Keeps code mutations and verification local", ok: true },
    { task: "Secrets, .env, keys & credentials", owner: "Blocked fail-closed", why: "Rejected locally before browser submission", ok: false },
  ];

  return (
    <div className="lab-card">
      <div className="lab-head">
        <div>
          <span className="lab-kicker">Cross-subscription offloading · Browser-only EDU to local CLI</span>
          <strong>{isTopology ? "Single-JSON Playwright CDP offload pipeline" : "Delegation boundaries & fail-closed security guards"}</strong>
        </div>
        <div className="lab-pills" role="tablist">
          <button type="button" role="tab" aria-selected={isTopology} className={`lab-pill${isTopology ? " is-active" : ""}`} onClick={() => setView("topology")}>Offload Topology</button>
          <button type="button" role="tab" aria-selected={!isTopology} className={`lab-pill${!isTopology ? " is-active" : ""}`} onClick={() => setView("routing")}>Routing &amp; Guardrails</button>
        </div>
      </div>
      <p className="lab-sub">
        {isTopology
          ? "Turns a browser-only institutional Gemini Enterprise EDU subscription into a zero-DOM-bloat research co-processor for Codex, Claude Code, and Antigravity."
          : "Only explicitly selected context crosses the bridge. Manual authentication, host allowlisting, 128 KiB payload caps, and secret-pattern rejection stay enforced locally."}
      </p>
      {isTopology ? (
        <div className="arch-flow">
          {[
            ["01", "Primary Coding Agent (Codex / Claude Code / Antigravity)", "Invokes one Node.js CLI command (chat, research, or analyze) instead of burning its own context window on raw logs or web research."],
            ["02", "Local Guardrail & CLI Layer (bridge.mjs)", "Validates the 128 KiB limit, explicit file-only arguments, allowed hosts, and rejects .env, private keys, or API token patterns."],
            ["03", "Dedicated Local Chrome CDP (127.0.0.1:9222)", "Reuses a manually authenticated EDU browser session without exporting cookies, tokens, or automating MFA/CAPTCHA."],
            ["04", "Compact JSON Return Payload", "Waits for Deep Research or Notebook completion and emits one clean JSON object so zero browser DOM noise enters the calling agent."],
          ].map(([n, t, d]) => (
            <div className="arch-step" key={n}>
              <span className="taxon-idx">{n}</span>
              <div><strong>{t}</strong><small>{d}</small></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="matrix-table">
          <div className="mx-row mx-head">
            <span>Workload</span><span>Route</span><span>Policy</span><span>Outcome</span>
          </div>
          {routingRows.map(r => (
            <div className="mx-row" key={r.task}>
              <strong>{r.task}</strong>
              <span className={r.ok ? "mx-ok" : "mx-warn"}>{r.owner}</span>
              <span>{r.why}</span>
              <span className={r.ok ? "mx-ok" : "mx-warn"}>{r.ok ? "Allowed" : "Rejected"}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
