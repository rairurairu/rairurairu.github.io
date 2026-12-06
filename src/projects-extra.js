// Additional deep case studies synced with D:\cvbuilding\profile\components.yaml.

export const EXTRA_PROJECTS = [
  {
    slug: "barricade-rl",
    tier: "additional",
    title: "Barricade Self-Play AI",
    meta: "Nov 2026 · Self-play reinforcement learning & evaluation",
    summary: "Built a self-play RL system and playable browser demo showing a stronger outcome predictor lost 57% of head-to-head matches to the self-play policy.",
    stat: { text: "Playable AI", l: "stronger outcome predictor lost 57% head-to-head · live browser demo" },
    courses: ["DL_DA", "SML"],
    tech: ["Python", "PyTorch", "Rust", "WASM"],
    desc: "Self-play reinforcement learning system and live Rust/WASM browser demo for Barricade, demonstrating why predictive accuracy diverges from decision quality under seat-swapped rematch gates.",
    facts: [
      ["Role", "ML engineer & evaluation lead"],
      ["Built with", "Python, PyTorch, Rust, WebAssembly"],
      ["Live demo", ["Play against the AI in browser", "/demos/barricade/"]],
      ["Deck", ["Evaluation presentation (PDF)", "/docs/barricade-presentation.pdf"]],
    ],
    stats: [
      { text: "57% Loss", l: "stronger outcome predictor (62.2% vs 55.9%) lost head-to-head to self-play" },
      { text: "Seat-Swapped", l: "fresh-opening rematch gates prevented premature model promotion" },
    ],
    sections: [
      {
        h: "The question",
        p: [
          "Does higher outcome-prediction accuracy automatically produce a stronger decision policy? In sequential games and operational control, optimizing supervised prediction metrics can diverge sharply from actual head-to-head decision strength.",
        ],
      },
      {
        h: "What I built & proved",
        list: [
          [
            "Prediction accuracy vs. decision quality",
            "Trained a supervised outcome predictor scoring 62.2% versus 55.9% on the same prediction test, yet it lost 57% of head-to-head matches (129–171) to the self-play policy under identical search rules and seat-swapped openings.",
          ],
          [
            "Fresh-opening promotion gates",
            "Enforced seat-swapped rematches on fresh openings before promoting any challenger. After a screening winner reversed on fresh openings, the frozen incumbent was retained rather than shipping an overfit checkpoint.",
          ],
          [
            "Playable Rust/WASM browser build",
            "Compiled the frozen incumbent into a self-contained browser demo so anyone can test its wall-placement and path-blocking tactics directly with zero server dependency.",
          ],
        ],
      },
    ],
  },
  {
    slug: "polymarket-quant",
    tier: "additional",
    title: "Polymarket Market-Making & Forecasting Models",
    meta: "Aug 2026 – Present · Quantitative forecasting & microstructure",
    summary: "Built out-of-sample sports forecasting models beating standard Elo ratings and quantified ~4.5x sell-side adverse selection via historical order replay.",
    stat: { text: "~4.5x", l: "sell quotes crossed vs. buy quotes in historical order replay" },
    courses: ["OPT_FE", "STOCH", "SML"],
    tech: ["Python", "SQL", "Order Replay", "Forecasting"],
    desc: "Out-of-sample football forecasting models beating standard Elo ratings paired with prediction-market order-book microstructure replay quantifying ~4.5x adverse-selection asymmetry.",
    facts: [
      ["Role", "Quantitative researcher"],
      ["Built with", "Python, SQL, historical order replay"],
      ["Validation", "Point-in-time out-of-sample testing"],
    ],
    stats: [
      { text: "Beats Elo", l: "out-of-sample football forecasting on unseen matches" },
      { text: "~4.5x", l: "sell-quote vs. buy-quote cross asymmetry in historical replay" },
    ],
    sections: [
      {
        h: "The problem",
        p: [
          "Backtested forecasting edge routinely evaporates in live order books because of look-ahead leakage and asymmetric adverse selection. Market-making requires validating both probability calibration and execution microstructure before risking capital.",
        ],
      },
      {
        h: "Research & validation discipline",
        list: [
          [
            "Point-in-time sports forecasting",
            "Built football forecasting models evaluated strictly on unseen matches with point-in-time feature cutoffs, outperforming standard Elo baselines.",
          ],
          [
            "Historical order-book replay",
            "Replayed passive quotes against historical prediction-market order flow and measured stark adverse selection: passive sell quotes were crossed roughly 4.5x as often as buy quotes.",
          ],
          [
            "Disciplined signal retirement",
            "Retired candidate signals whenever simulated execution or data-integrity audits failed to hold up out of sample, treating negative results as risk protection rather than tuning past them.",
          ],
        ],
      },
    ],
  },
  {
    slug: "rockwool-strategy",
    tier: "additional",
    title: "ROCKWOOL Commercial Growth Strategy",
    meta: "Nov 2026 · Commercial strategy & revenue modeling",
    summary: "Directed a B2B growth proposal modeling EUR 14.3M in incremental annual Danish insulation sales by 2030 (+24% vs. EUR 60M baseline) with a conversion-gated pilot.",
    stat: { text: "EUR 14.3M", l: "projected incremental annual revenue by 2030 (+24% vs. baseline)" },
    courses: ["DSA", "PRESC"],
    tech: ["Commercial Modeling", "B2B Strategy", "Pilot Design"],
    desc: "B2B commercial growth strategy and revenue model for ROCKWOOL Denmark projecting EUR 14.3M in additional annual sales by 2030 (+23.8% over EUR 60M baseline) via pre-tender offers and a matched pilot.",
    facts: [
      ["Event", "CBS Global Case Competition"],
      ["Role", "Strategy & commercial modeling lead"],
      ["Deck", ["ROCKWOOL Growth Strategy (PDF)", "/docs/rockwool-growth-strategy.pdf"]],
    ],
    stats: [
      { text: "+EUR 14.3M", l: "projected incremental annual Danish sales by 2030 (+23.8%)" },
      { text: "+21.1 pp", l: "value-weighted bid conversion target across EUR 57.15M qualified bids" },
    ],
    sections: [
      {
        h: "The commercial challenge",
        p: [
          "Even when stone-wool insulation is specified early, manufacturers frequently lose volume at tender when contractors substitute cheaper alternatives. Growing Danish sales requires engaging buyers before tender lock-in and giving contractors operational reasons not to switch.",
        ],
      },
      {
        h: "Strategy & financial model",
        list: [
          [
            "Two pre-tender commercial offers",
            "Structured one package around scheduled site delivery plus offcut collection and recycling proof for contractors, and a second around pre-tender fire-design evidence delivered directly to asset owners and insurers.",
          ],
          [
            "Driver-based 2030 revenue model",
            "Modeled eligible projects, bid conversion lift, and merchant channel expansion from a EUR 60M baseline, yielding +11.4% under conservative assumptions and +23.8% (+EUR 14.3M) in the target scenario.",
          ],
          [
            "Conversion-gated pilot rollout",
            "Tied capital expansion to matched tender conversion evidence from an initial cohort before scaling across merchant channels.",
          ],
        ],
      },
    ],
  },
  {
    slug: "review-triage",
    tier: "additional",
    title: "LLM Customer Feedback Prioritization",
    meta: "Apr 2026 · Structured LLM extraction & 0/1 knapsack",
    summary: "Built a DeepSeek JSON-contract extraction pipeline (with keyword fallback) and 0/1 knapsack optimizer turning raw user reviews into sprint-constrained fix roadmaps.",
    stat: { text: "0/1 Knapsack", l: "structured LLM triage + sprint-budget sensitivity stress tests" },
    courses: ["GENAI_OR", "PRESC"],
    tech: ["Python", "DeepSeek API", "Integer Optimization"],
    desc: "Structured LLM review extraction with deterministic keyword fallback paired with a 0/1 knapsack sprint-budget optimizer and effort-overrun sensitivity analysis.",
    facts: [
      ["Role", "LLM pipeline & optimization owner"],
      ["Built with", "Python, DeepSeek API, Integer Optimization"],
      ["Report", ["Technical report (PDF)", "/docs/review-triage-report.pdf"]],
      ["Slides", ["Presentation deck (PDF)", "/docs/review-triage-slides.pdf"]],
    ],
    stats: [
      { text: "JSON Contract", l: "strict schema with automatic keyword fallback on malformed replies" },
      { text: "Sensitivity", l: "effort-overrun stress tests identifying exact re-planning thresholds" },
    ],
    sections: [
      {
        h: "The workflow problem",
        p: [
          "Product teams either read user reviews manually or rely on brittle keyword counts, then debate roadmap priorities without tying complaint severity to engineering sprint capacity.",
        ],
      },
      {
        h: "Pipeline & robustness findings",
        list: [
          [
            "Contract-driven LLM extraction with fallback",
            "Extracted complaint themes and tone-based severity via a strict DeepSeek JSON schema, falling back automatically to a deterministic keyword extractor on the identical output schema whenever a reply failed validation.",
          ],
          [
            "0/1 knapsack sprint prioritization",
            "Converted theme volume, severity, and confidence into composite impact scores solved under fixed sprint capacity constraints.",
          ],
          [
            "Effort-overrun stress testing",
            "Swept engineering cost estimates to measure roadmap stability, showing moderate drift preserved selections while a uniform 50% overrun priced out crash fixes, defining clear re-planning triggers.",
          ],
        ],
      },
    ],
  },
  {
    slug: "personal-agent",
    tier: "additional",
    title: "Self-Hosted Personal AI Agent",
    meta: "Aug 2026 – Present · Always-on Linux agent & coding harness",
    summary: "Operates an always-on personal AI agent and multi-agent coding workflow on a home Linux server reachable by phone, with disconnect-safe turn relays and failure-derived guardrails.",
    stat: { text: "24/7 Linux", l: "phone-directed agent relay with persistent turn continuity" },
    courses: ["IDS", "GENAI_OR"],
    tech: ["Python", "Linux", "Codex", "Agent Skills"],
    desc: "Always-on personal AI agent and coding-agent orchestration running on home Linux hardware with mobile reachability, persistent turn continuity, and failure-derived guardrails.",
    facts: [
      ["Role", "System builder & operator"],
      ["Built with", "Python, Linux, Codex, Claude Code"],
      ["Focus", "Mobile-directed execution & reusable agent skills"],
    ],
    stats: [
      { text: "Always-On", l: "self-hosted home Linux execution reachable from mobile" },
      { text: "Guardrails", l: "reusable agent skills codified from real operational failures" },
    ],
    sections: [
      {
        h: "Why I built it",
        p: [
          "Running long-horizon coding, research, and automation workflows from a laptop ties execution to a single open terminal. I wanted a persistent personal execution environment I could direct from my phone and trust to finish verified tasks safely.",
        ],
      },
      {
        h: "Architecture & operational lessons",
        list: [
          [
            "Disconnect-safe turn relay",
            "Built a lightweight mobile web interface and persistent relay on a home Linux server so long-running agent sessions survive network drops without losing turn state.",
          ],
          [
            "Spec-driven multi-agent orchestration",
            "Coordinates Codex and specialized coding-agent sessions with explicit acceptance checks rather than open-ended prompting.",
          ],
          [
            "Failure-derived guardrails",
            "Every recurring operational error is distilled into reusable agent skills and verification hooks so the system compounds reliability over time.",
          ],
        ],
      },
    ],
  },
];
