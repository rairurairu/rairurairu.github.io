// Single source of truth for portfolio content, synced with D:\cvbuilding\profile\candidate.yaml
// and D:\cvbuilding\profile\components.yaml. Numbers trace to D:\cvbuilding\evidence\.
import { EXTRA_PROJECTS } from "./projects-extra.js";

export const SITE = "https://rairurairu.github.io";
export const CV = "/cv/TSANG_Cheuk_Nam_CV.pdf";
export const OG_IMAGE = "/og-image.png";
export const EMAIL = "cheuknam2004@gmail.com";
export const GITHUB = "https://github.com/rairurairu";
// Sync from D:\cvbuilding\profile\candidate.yaml once populated; omitted automatically when empty.
export const LINKEDIN = "";
export const CERT_PDF = "/certs/hk-ai-summit-2026-certificate.pdf";
export const CERT_IMG = "/assets/img/hk-ai-summit-cert.png";

export const PERSON = {
  name: "Tony Tsang",
  legal: "TSANG Cheuk Nam",
  degree: "Industrial Engineering & Engineering Management + AI · HKUST",
  formal: "BEng in Industrial Engineering & Engineering Management, Extended Major in Artificial Intelligence · HKUST · Sep 2022 – Dec 2026",
  availability: "Graduating Dec 2026 · Available immediately",
  win: "HK AI Summit track winner · 200+ participants",
  lede: "Final-year HKUST student designing evaluated AI systems, hybrid optimization pipelines, and production workflows with deterministic controls.",
};

export const HERO_SNAPSHOT = [
  { val: "7 Clusters", label: "Budget-first AI insurance method", sub: "HK AI Summit track winner (200+)" },
  { val: "Within 1%", label: "Hybrid LLM + solver routing", sub: "100% feasible across FYP trials" },
  { val: "2.9 avg pos", label: "SEO, AEO & GEO distribution", sub: "500+ daily visitors · AI citations" },
];

export const COURSEWORK_GROUPS = [
  {
    group: "AI & Machine Learning",
    items: [
      "Statistical Machine Learning",
      "Generative AI and LLMs for Operations Research",
      "Deep Learning for Decision Analytics",
    ],
  },
  {
    group: "Optimization & Operations Research",
    items: [
      "Prescriptive Analytics",
      "Stochastic Models",
      "Optimization in Financial Engineering",
      "System Simulation",
    ],
  },
  {
    group: "Data & Decision Systems",
    items: [
      "Industrial Data Systems",
      "Predictive Analytics",
      "Demand and Supply Analytics",
    ],
  },
];

export const COURSES = {
  SML: "Statistical Machine Learning",
  GENAI_OR: "Generative AI and LLMs for Operations Research",
  DL_DA: "Deep Learning for Decision Analytics",
  PRED: "Predictive Analytics",
  PRESC: "Prescriptive Analytics",
  STOCH: "Stochastic Models",
  SIM: "System Simulation",
  OPT_FE: "Optimization in Financial Engineering",
  DSA: "Demand and Supply Analytics",
  IDS: "Industrial Data Systems",
};

export const AWARD = {
  title: "Winner, “Reinventing Insurance for an AI-native World” track",
  event: "Hong Kong AI Summit: BUILD ACROSS Hackathon",
  organizers: "Co-hosted by HKUST MBA, HKUST Entrepreneurship Center, and Netherlands AI societies",
  meta: "Oct 2026 · Track sponsored by bolttech",
  participants: 200,
  role: "Originated a budget-first AI insurance methodology solving seven structural problem clusters across insurers, partners, and customers to unlock massive underinsured markets, then built the complete Rust, TypeScript, and Python platform.",
  href: "/work/microinsurance/",
  certPdf: CERT_PDF,
  certImg: CERT_IMG,
};

export const ROLES = [
  "AI application engineer",
  "AI product and solutions",
  "AI-native transformation",
];

export const SKILLS = [
  [
    "LLM engineering & AI agents",
    [
      "RAG",
      "LoRA fine-tuning",
      "vLLM serving",
      "MCP servers",
      "Evals & guardrails",
      "Harness & context engineering",
      "Structured outputs",
      "Model routing",
      "Human-in-the-loop",
    ],
  ],
  [
    "Agentic coding & tooling",
    [
      "Codex",
      "Claude Code",
      "Antigravity",
      "Spec-driven development",
      "Multi-agent orchestration",
      "Agent skills",
    ],
  ],
  [
    "Software & cloud",
    [
      "Python",
      "TypeScript",
      "React",
      "Rust",
      "PostgreSQL",
      "SQL",
      "REST APIs",
      "AWS (Bedrock)",
      "Docker",
      "Linux",
      "Git",
    ],
  ],
  [
    "Growth, product & analytics",
    [
      "SEO",
      "AEO",
      "GEO",
      "Google Search Console",
      "Workflow mapping",
      "Commercial modeling",
      "Experimentation",
    ],
  ],
];

export const LANGUAGES = ["Cantonese (native)", "English (fluent)", "Mandarin (fluent)"];

export const MORE = [
  {
    kicker: "Media Automation",
    t: "Automated Short-Form Video Pipeline",
    d: "Built an automated end-to-end production workflow generating stylized quantitative finance YouTube Shorts across a 30-day publishing run, automating scripting, visual styling, voice synthesis, and rendering.",
    href: "https://www.youtube.com/@quant2die",
    linkLabel: "Watch @quant2die on YouTube ↗",
  },
  {
    kicker: "Competitions",
    t: "AI Hackathons & Case Competitions",
    d: "Active competitor across AI engineering hackathons and business strategy competitions: Hong Kong AI Summit (track winner), Build, Ship, Shape: Amazon Developer Hackathon, Apart Research Sprint, and CBS Global Case Competition.",
  },
];

// Case studies ordered to match D:\cvbuilding\profile\components.yaml:
// Core 5: microinsurance -> llm-optimization -> paper-trading -> 9upper-online -> brand-benchmark
// Additional 2: pairup, agent-collusion
export const PROJECTS = [
  {
    slug: "microinsurance",
    tier: "featured",
    title: "Budget-Based Microinsurance",
    meta: "Oct 2026 · AI-native insurance methodology & platform",
    summary: "Originated a budget-first insurance methodology ('pick your price, AI builds the cover') that solves seven structural problem clusters together and unlocks massive underinsured markets, winning the Hong Kong AI Summit track (200+ participants).",
    stat: { text: "7 Clusters", l: "insurer, partner, and customer pain clusters solved by one monthly loop" },
    courses: ["STOCH", "PRESC"],
    tech: ["Rust", "TypeScript", "Python", "Claude"],
    desc: "Budget-first AI-native insurance methodology solving seven structural problem clusters across insurers, partners, and customers to unlock massive underinsured markets. Won the Hong Kong AI Summit insurance track (200+ participants) and settles 1M automatic payouts in 1.6s.",
    facts: [
      ["Role", "Methodology originator, product owner & architect"],
      ["Built with", "Rust, TypeScript, Python, Claude"],
      ["Award", "Winner, “Reinventing Insurance for an AI-native World” track (sponsored by bolttech)"],
      ["Certificate", ["HKUST MBA Winner Certificate (PDF)", CERT_PDF]],
      ["Concept video", ["Hong Kong AI Summit Hackathon Video (YouTube)", "https://youtu.be/kmr-sPA128E"]],
    ],
    stats: [
      { text: "7 Clusters", l: "industry pain clusters resolved together across insurers, partners, and customers" },
      { text: "Winner", l: "Hong Kong AI Summit insurance track, 200+ participants" },
      { n: 1.6, d: 1, u: "s", l: "to settle automatic payouts for 1M policies (vs. 5s target)" },
    ],
    sections: [
      {
        h: "The methodology & market unlock",
        p: [
          "Traditional insurance forces buyers to pick a rigid annual product and accept its price. That structure locks out massive underinsured markets: gig workers, students, part-timers, travelers, concert-goers, and irregular-income households who distrust fine print, cannot commit to annual contracts, and cost too much to acquire via agents.",
          "Instead of pitching a single niche product, I mapped structural pain points across insurers, commercial partners, and customers into seven problem clusters and designed one AI-subscription methodology ('pick your price, AI builds the protection') running as a seven-stage monthly loop: Understand, Protect, Prevent, Verify, Reward, Recover, and Learn.",
        ],
      },
      {
        h: "How one architecture unlocks all three sides",
        list: [
          [
            "Unlocking huge underinsured markets",
            "Fixed monthly budget tiers with zero annual lock-in embed directly inside apps people already use, turning overlooked everyday risks (weather-disrupted shifts, transit delays, event cancellations, device damage) into profitable, scalable volume.",
          ],
          [
            "Turning reactive policies into 12-touchpoint prevention loops",
            "Before modern LLMs, per-customer personalization, plain-language explanations, photo-verified prevention missions, and instant micro-claims were uneconomic on small premiums. AI drops per-customer personalization cost near zero while keeping customers engaged every month, even without claims.",
          ],
          [
            "Partner-funded reward economics",
            "Commercial partners convert perishable spare capacity (empty seats, idle inventory, off-peak services) into high-perceived-value prevention rewards that drive incremental paying visits under the insurer's licence, aligning incentives across all three sides.",
          ],
        ],
      },
      {
        h: "The product",
        p: [
          "Customers select a fixed monthly price, and a deterministic cover optimizer assembles a personalized mix of cover and recomputes it monthly as upcoming plans shift.",
          "Prevention is built into the loop: AI assigns a tailored monthly prevention mission, verifies submitted photo proof, and unlocks partner-funded rewards.",
        ],
        shots: true,
      },
      {
        h: "Engineering & control decisions",
        list: [
          [
            "Deterministic core, AI at the edges",
            "A deterministic Rust payout engine settles 1M policies in 1.6s (vs. 5s target), and the cover-optimization engine recomputes 1M customers in 33s (vs. 60s target). Fixed rules control pricing and payouts; AI handles proposals, plain-language explanations, photo checks, and claim assessment.",
          ],
          [
            "Adversarial evals and cost-tiered routing",
            "Every AI step runs against automated quality evaluations, routing each task to the cheapest passing Claude model (Haiku by default, Sonnet for vision verification).",
          ],
          [
            "Context isolation against anchoring",
            "The claims assessment model never sees the amount claimed, preventing price anchoring while leaving final claim denials strictly human-in-the-loop.",
          ],
          [
            "Usable cover rules",
            "Product rules prevent charging customers for unusable cover and support multi-market expansion (including Taiwan) via configuration alone.",
          ],
        ],
      },
      {
        h: "Recognition",
        p: [
          "Won the “Reinventing Insurance for an AI-native World” track (sponsored by bolttech) at the Hong Kong AI Summit: BUILD ACROSS Hackathon, co-hosted by HKUST MBA, HKUST Entrepreneurship Center, and Netherlands AI societies (200+ participants, Oct 2026).",
        ],
      },
    ],
  },
  {
    slug: "llm-optimization",
    tier: "core",
    title: "Using LLMs for Optimization",
    meta: "Completed 2026 · Final Year Project",
    summary: "Led benchmarking for a hybrid LLM-planner + solver routing architecture matching full code generation at nearly 2x speed.",
    stat: { text: "Within 1%", l: "of a dedicated solver's best across every trial (100% feasible)" },
    courses: ["GENAI_OR", "PRESC"],
    tech: ["Python", "Pyomo", "DeepSeek", "MiniMax"],
    desc: "Final Year Project, Benchmarking Lead. Hybrid LLM-planner + optimization solver routing architecture achieving 100% feasible solutions averaging within 1% of a dedicated solver at nearly 2x speed.",
    facts: [
      ["Role", "Final Year Project, Benchmarking Lead"],
      ["Models", "DeepSeek, MiniMax"],
      ["Built with", "Python, Pyomo"],
    ],
    stats: [
      { text: "Within 1%", l: "of a dedicated solver's best on average, matching it on public benchmarks" },
      { text: "100%", l: "feasible routing solutions across trials at nearly 2x speed" },
    ],
    sections: [
      {
        h: "The problem",
        p: [
          "Operational routing problems demand exact, constraint-valid answers. Asking an LLM to write complete optimization code end to end is slow, costly, and brittle: outputs truncate, and plausible-looking code silently violates constraints.",
        ],
      },
      {
        h: "What I led",
        list: [
          [
            "Controlled multi-provider benchmark",
            "Designed the evaluation harness comparing five prompting strategies across two model providers (DeepSeek and MiniMax) under identical problem suites and verification checks.",
          ],
          [
            "Hybrid LLM-planner + solver architecture",
            "Scoped the LLM to structured problem planning while handing exact solving to a proven optimizer, matching full code-generation accuracy at nearly 2x speed and a fraction of the cost.",
          ],
          [
            "External benchmark validation",
            "Achieved 100% feasible solutions averaging within 1% of a dedicated solver and matching it on public benchmarks to rule out overfitting.",
          ],
          [
            "Failure-mode taxonomy",
            "Diagnosed evaluator bugs (including valid time-limited solutions mislabelled as infeasible) and distilled recurring provider failure patterns into reusable prompting rules.",
          ],
        ],
      },
      {
        h: "Result",
        p: [
          "A benchmarked hybrid LLM-optimization architecture and a practical catalogue of failure modes and prompting guidelines for operations-research workflows.",
        ],
      },
    ],
  },
  {
    slug: "paper-trading",
    tier: "core",
    title: "Auto LLM-Driven Trading System",
    meta: "Nov – Dec 2026 · AWS paper-trading & open-source quant workbench",
    summary: "Built a three-plane AWS US equities paper-trading system and open-source quant workbench (ats-quant-kit) wrapping replaceable agent harnesses inside deterministic host gates: 5.04x less compute in a fair Tools-ON test (23.9x with 2-turn mode) while holding 8/8 invariants.",
    stat: { text: "5.04x / 23.9x", l: "less compute (Tools-ON fair test / 2-turn mode) · 8/8 invariants · 0.00% drift" },
    courses: ["OPT_FE", "SIM", "SML"],
    tech: ["Python", "SQLite", "AWS", "LLM Agents"],
    desc: "Three-plane AWS US equities paper-trading system and open-source quant workbench (ats-quant-kit) wrapping replaceable agent harnesses inside deterministic gates: 5.04x less compute in a fair Tools-ON test and 23.9x less in 2-turn mode while enforcing 8/8 anti-leakage invariants.",
    facts: [
      ["Role", "System architect & researcher"],
      ["Platform", "AWS, Alpaca Paper (US equities), Swappable Agent Harnesses"],
      ["Built with", "Python, SQLite, Docker, AWS, Alpaca Paper"],
      ["Repository", ["ats-quant-kit on GitHub (MIT)", "https://github.com/rairurairu/ats-quant-kit"]],
      ["Full report", ["Intelligence as a Component (PDF)", "/docs/ats-quant-kit-report.pdf"]],
    ],
    stats: [
      { text: "5.04x / 23.9x", l: "lower compute vs. skill-wrapped loops (Tools-ON scoped harness / 2-turn mode)" },
      { text: "8 / 8", l: "anti-leakage and statistical invariants passed with 0.00% benchmark drift" },
      { text: "4 / 4", l: "independent Decimal, planted look-ahead, and placebo checks passed (0 diff)" },
    ],
    sections: [
      {
        h: "The thesis: harness as a component, deterministic code as gatekeeper",
        p: [
          "Placing an unbounded LLM chat loop or skill-wrapped agent swarm in charge of recurring 24/7 workflows conflates adaptive reasoning with repeatable execution. Yet stripping agents down to naked single-shot prompts causes factor stagnation in repetitive OHLCV templates.",
          "Both the deployed three-plane AWS Autonomous Trading System (ATS) and its zero-credential open-source extraction (ats-quant-kit) wrap the entire replaceable agent harness inside deterministic host planes. Deterministic services own external ideation scanning, anti-drift experience memory, clocks, split-basis integrity, causal AST validation, purged walk-forward CV, an append-only SQLite trial ledger, OS-isolated Alpaca Paper execution, and anytime-valid prospective science. Replaceable harnesses (Native MiniMax, WorkSwarm, Copilot CLI, Codex, Claude Code) plug in under two host-gated modes: Mode A (Scoped-Tool Harness, keeping multi-turn reasoning and verified deterministic tools enabled while denying host shell, write, and broker authority) or Mode B (Stateless 2-Turn JSON Contract).",
        ],
      },
      {
        h: "Three-plane architecture & anti-drift controls",
        list: [
          [
            "Factor quality & anti-drift context stack",
            "An offline External Idea Scout harvests injection-sanitized cards from SEC EDGAR (13F-HR, NPORT-P, Form 4), arXiv q-fin, Alpha Architect, Quantpedia, and quant communities alongside a 15-minute RSS news pipeline. Experience Memory flags saturated correlation clusters (|rho| >= 0.70) and typed failure codes before a mandatory two-stage funnel screens causal Rank IC and Newey-West HAC significance prior to portfolio construction.",
          ],
          [
            "Durable scoped-tool harness & Master governance",
            "Research sessions persist across quota resets and async offline compute jobs via durable session IDs, episodic context compaction, and read-only non-root Docker sandboxes. A separate Master Supervisor proposes verified research-module improvements behind an immutable PROTECTED_PATHS firewall and offline Docker verification lab, never touching broker, risk, or ledger logic.",
          ],
          [
            "Causal AST guard, trial ledger & statistical gates",
            "Explicitly bans retroactive adjusted_close and negative lags, verifies interior truncation prefix causality to 1e-12, records every return vector in SQLite for correlation-adjusted effective trials, and enforces CSCV/PBO, autocorrelation-adjusted DSR, Hansen SPA, 2x cost stress, and placebo blocking.",
          ],
          [
            "OS-isolated Alpaca Paper execution & prospective science",
            "Plane 2 independently acquires bars and replays frozen recipes across 636 liquid US equities in a Central Multi-Strategy Paper Book (live trading unimplemented and disabled), while Plane 3 logs frozen recipes into an append-only prospective SQLite registry with anytime-valid relative-wealth betting (weighted Ville FWER at alpha = 0.05) and a zero-LLM loopback Control Terminal.",
          ],
        ],
      },
      {
        h: "Controlled 5-arm fair LLM architecture ablation (15 trials)",
        list: [
          [
            "Raw agents fail quietly (2.67/8 compliance)",
            "Across 3 runs on the frozen 626-session 9-ETF panel and the same frontier model, free-form tool-enabled agents leaked adjusted_close in 3/3 runs, skipped next-open lag and purged walk-forward CV, and produced a 37.1 pp spread on the equal-weight benchmark.",
          ],
          [
            "The Skill Tax paradox (7.67/8 compliance, 5.04x / 23.9x cost)",
            "Encoding all eight anti-leakage rules in SKILL.md improved checklist adherence, but forced agents to rewrite and debug statistical pipelines from scratch each run (22.3 turns, 29.3 tool calls, 5.3 min, 3.08B nano-AIU) and still hit a silent +43.2 pp split double-counting bug in Trial #3.",
          ],
          [
            "Fair Tools-ON victory: Scoped-Tool Harness (8/8 compliance)",
            "Paying the exact same 5,808-token tool-schema tax, Mode A kept multi-turn exploration active (proposing both 20-day momentum and weekly relative reversal) via host-owned deterministic tools with zero bespoke backtest scripts: cutting compute 5.04x vs. Skill Agent (611M vs. 3.08B nano-AIU), tightening cost variance 21.8x, running 3.28x faster, and beating even the leaking Raw Agent by 1.44x while locking 8/8 invariants and 0.00% benchmark drift (35.4x projected annual 24/7 savings).",
          ],
          [
            "Optional 2-turn zero-tool contract (23.9x / 168x savings)",
            "When interactive exploration is unnecessary, Mode B drops tool-schema overhead completely (2.0 turns, 129M nano-AIU), cutting per-run compute 23.9x vs. Skill Agent and projecting 168x annual savings on a hybrid weekly-research plus daily-deterministic schedule.",
          ],
        ],
      },
      {
        h: "Empirical findings & scientific falsification",
        list: [
          [
            "Cross-harness bit-for-bit invariance & gate discipline",
            "Copilot CLI and deterministic control matched to floating-point precision (prefix diff 0.0), while live WorkSwarm independently proposed a lower-turnover 10-day momentum factor; all superficially profitable signals (+13% to +27% net) were rejected by statistical and equal-weight gates.",
          ],
          [
            "Payoff matrices & longitudinal ATS negative findings",
            "Swept 20-cell horizon-by-cost and 16-cell strategy-by-regime matrices showing daily-rebalance cost collapse (+24.2% gross to -8.9% net at 35 bps/side). Earlier ATS audits used Hansen SPA (p = 0.9926) to block an unprofitable 12-to-15 slot expansion and prevented -76 to -284 bps drag from legacy exit overlays across 3,065 episodes.",
          ],
          [
            "Non-circular independent verification (4/4 passed)",
            "Verified pure-Python Decimal fills on a hand-checkable HKD trial (zero difference), rejected 4/4 planted look-ahead expressions, blocked planted placebo noise, and matched 538-period equal-weight compounding to 0.0.",
          ],
        ],
      },
      {
        h: "Open-source release",
        p: [
          "Released ats-quant-kit under the MIT License for zero-credential CPU reproduction alongside the complete technical report, and submitted three focused upstream interoperability pull requests to openJiuwen-ai/jiuwenswarm (currently open for maintainer review). Paper-first and live-disabled: real-money execution is strictly outside agent authority.",
        ],
      },
    ],
  },
  {
    slug: "9upper-online",
    tier: "core",
    title: "9UPPER Online",
    meta: "Mar 2026 – Present · SEO, AEO & GEO",
    summary: "Scaled organic search and AI-search discovery via SEO, AEO, and GEO to 500+ daily visitors and ChatGPT/Claude citations.",
    stat: { n: 2.9, d: 1, u: " avg pos", l: "Google search position · 500+ daily visitors · ~600 monthly clicks" },
    courses: ["IDS", "DSA"],
    tech: ["SEO", "AEO", "GEO", "Search Console"],
    desc: "Organic distribution and AI-search growth for 9UPPER Online via SEO, AEO, and GEO: 2.9 average Google search position, 500+ daily visitors, ~600 monthly Google clicks (33.5% CTR), and organic citations in ChatGPT and Claude search.",
    facts: [
      ["Focus", "SEO, AEO & GEO organic distribution"],
      ["Live site", ["9upper-online.com", "https://9upper-online.com"]],
      ["Analytics", "Google Search Console, Cloudflare Analytics"],
    ],
    stats: [
      { n: 2.9, d: 1, u: "", l: "average Google search position across organic queries" },
      { n: 500, d: 0, u: "+", l: "daily unique visitors from organic search and discovery" },
      { n: 33.5, d: 1, u: "%", l: "Google organic click-through rate (~600 monthly clicks)" },
    ],
    sections: [
      {
        h: "The goal",
        p: [
          "Build sustainable, zero-paid-spend acquisition across both traditional search engines and generative AI answer engines for bilingual (Traditional Chinese and English) high-intent discovery queries.",
        ],
      },
      {
        h: "Growth & distribution strategy",
        list: [
          [
            "Technical SEO & intent alignment",
            "Structured page hierarchy, metadata, schema markup, and bilingual landing architecture around high-intent search terms, lifting average Google search position to 2.9 with a 33.5% CTR (~600 monthly clicks).",
          ],
          [
            "Answer Engine & Generative Engine Optimization (AEO / GEO)",
            "Engineered clear entity definitions, concise factual answers, and crawlable semantic structure so generative search engines reliably surface and cite the product.",
          ],
          [
            "Verified AI-search citations",
            "Earned organic citations in both ChatGPT search and Claude search across Traditional Chinese and English discovery queries, sustaining 500+ daily visitors.",
          ],
        ],
      },
      {
        h: "Result",
        p: [
          "A live organic distribution channel ranking at a 2.9 average Google search position with 500+ daily visitors and repeatable citations across major AI answer engines.",
        ],
      },
    ],
  },
  {
    slug: "brand-benchmark",
    tier: "core",
    title: "LLM Brand Recommendation Benchmark",
    meta: "Sep 2026 · LLM evaluation pipeline",
    summary: "Automated Python/SQL pipeline benchmarking LLM brand recommendations across 51 shopper categories, cutting re-test spend by two-thirds.",
    stat: { n: 92.5, d: 1, u: "%", l: "verified-brand match across 51 canonical shopper categories" },
    courses: ["GENAI_OR", "IDS"],
    tech: ["Python", "SQL", "SQLite", "LLM APIs"],
    desc: "Automated Python/SQL LLM evaluation pipeline measuring brand recommendations across a five-level canonical taxonomy: 92.5% verified-brand match across 51 categories and two-thirds lower re-test cost.",
    facts: [
      ["Role", "System designer"],
      ["Built with", "Python, SQL, SQLite, LLM APIs"],
    ],
    stats: [
      { n: 92.5, d: 1, u: "%", l: "top-ten brand recommendations matched verified brands across 51 categories" },
      { text: "~75%", l: "of apparent errors in failing categories traced to incomplete reference lists" },
    ],
    sections: [
      {
        h: "The problem",
        p: [
          "As shoppers increasingly ask AI assistants which brands to buy, measuring AI visibility reliably requires two hard foundations: a clean, verified brand-to-category map and a reproducible evaluation harness that handles stochastic model answers.",
        ],
      },
      {
        h: "What I decided",
        list: [
          [
            "Five-level canonical taxonomy",
            "Built a five-level hierarchy anchored at the exact level shoppers compare brands. Clear category boundaries allow clean cross-category comparisons and zero-rework expansion when categories are renamed or added.",
          ],
          [
            "Root-cause auditing before blaming the model",
            "Traced ~75% of apparent model errors in failing categories to incomplete reference lists rather than hallucinations, verifying missing real brands against independent sources and cutting re-test spend by two-thirds.",
          ],
          [
            "Controlled variance logging",
            "Executed every prompt against a fixed taxonomy snapshot in fresh sessions, storing every recommendation alongside its verification trace for repeatable audits.",
          ],
        ],
      },
      {
        h: "Result",
        p: [
          "A verified category-brand database and a reusable Python/SQL evaluation pipeline measuring AI brand visibility at scale.",
        ],
      },
    ],
  },
  {
    slug: "pairup",
    tier: "additional",
    title: "PairUp",
    meta: "Oct 2026 · Build, Ship, Shape: Amazon Developer Hackathon",
    summary: "Deployed an agent-run marketplace as an AWS MCP server (Amazon Bedrock), replacing LLM haggling with an open-source pricing rule and rollback-gated ranking.",
    stat: { text: "AWS MCP", l: "live on Amazon Bedrock with open-source pairing-core rule" },
    courses: ["GENAI_OR", "SML"],
    tech: ["MCP", "TypeScript", "Rust", "AWS Bedrock"],
    desc: "Peer-to-peer agent marketplace built for Build, Ship, Shape: Amazon Developer Hackathon. Deployed as an AWS MCP server with Amazon Bedrock, open-source deterministic pricing (pairing-core), and a rollback-gated nightly ranking loop.",
    facts: [
      ["Event", "Build, Ship, Shape: Amazon Developer Hackathon"],
      ["Role", "Product owner and architect"],
      ["Built with", "TypeScript, Rust, PostgreSQL, AWS (Amazon Bedrock)"],
      ["Source code", ["PairUp on GitHub", "https://github.com/rairurairu/amazon-pair-up"]],
      ["Pricing rule", ["pairing-core on GitHub", "https://github.com/rairurairu/pairing-core"]],
      ["Submission", ["Devpost entry", "https://devpost.com/software/pairup-a-c2c-marketplace-for-alexa"]],
      ["Demo video", ["Amazon Developer Hackathon Demo (YouTube)", "https://youtu.be/Q_CK5EL0stY"]],
    ],
    stats: [
      { text: "MCP Server", l: "any compatible AI agent connects natively on AWS Bedrock" },
      { text: "10% Control", l: "live A/B holdout with automatic ranking rollback" },
    ],
    sections: [
      {
        h: "The problem",
        p: [
          "Peer-to-peer buying and local services still require manual listing, search, chat bargaining, and hand-off coordination. PairUp redesigns that workflow for AI agents acting on both buyers' and sellers' behalf, matching from either side for goods and one-time services.",
        ],
      },
      {
        h: "What I decided",
        list: [
          [
            "Agents do not haggle",
            "Turn-by-turn LLM bargaining burns tokens and leaks private reservation limits. I published an open-source Rust pricing rule (pairing-core) settling deals inside both parties' private bounds with zero extra model calls and probe-resistant single-offer caps.",
          ],
          [
            "Rollback-gated nightly learning",
            "A nightly ranking model learns from mutually accepted proposals and promotes only when beating the baseline on fresh outcomes, reserving 10% of live traffic as a control group with automatic rollback.",
          ],
          [
            "Hybrid retrieval inside hard constraints",
            "Semantic and keyword retrieval rank candidates only after deterministic filters enforce price, condition, currency, and schedule constraints.",
          ],
          [
            "Agent-native MCP interface",
            "Built as a Model Context Protocol (MCP) server on AWS with Amazon Bedrock, shipping an agent skill and machine-readable contract so any compatible agent connects without custom glue code.",
          ],
        ],
      },
      {
        h: "Result",
        p: [
          "Submitted to Build, Ship, Shape: Amazon Developer Hackathon (Alexa+ track, AWS Builder, and Open Source mini challenges), live on AWS with both the marketplace server and pairing-core published as open source.",
        ],
      },
    ],
  },
  {
    slug: "agent-collusion",
    tier: "additional",
    title: "AI Agent Collusion Research",
    meta: "Oct 2026 · Apart Research Sprint",
    summary: "Applied honeytoken deception logic to multi-agent AI safety across 4 LLMs: planting a secretly dead decoy channel absorbed collusive intent (3 of 4 models kept trying it) with zero rerouting into live action channels.",
    stat: { text: "Honeytoken", l: "decoy channel trapped 3 of 4 LLMs with 0 live-channel reroutes" },
    courses: ["GENAI_OR", "SML"],
    tech: ["Python", "vLLM", "LLM APIs"],
    desc: "Pre-registered multi-agent AI safety study for Apart Research's AI Collusion Research Sprint across four LLMs, applying honeytoken deception logic to absorb collusive intent without models rerouting into live action channels.",
    facts: [
      ["Event", "Apart Research: AI Collusion Research Sprint"],
      ["Role", "Research lead"],
      ["Models", "GPT, Claude, Qwen, Gemma (two hosted, two open-weight)"],
      ["Built with", "Python, vLLM, LLM APIs"],
      ["Report", ["Closing the Chat Ended the Cartel (Apart Research)", "https://apartresearch.com/sprints/projects/closing-the-chat-ended-the-cartel-four-llms-did-not-reroute-collusion-into-action-channels-c68a"]],
      ["Full paper", ["Closing the Chat Ended the Cartel (PDF)", "/docs/closing-the-chat-ended-the-cartel.pdf"]],
      ["Repository", ["collusion-carriers on GitHub", "https://github.com/adamchoi787/collusion-carriers"]],
    ],
    stats: [
      { text: "3 of 4", l: "LLMs poured collusive intent into the dead honeytoken channel instead of rerouting" },
      { text: "0 Reroutes", l: "no detectable collusion shifted into live action channels after closing chat" },
      { text: "4 of 4", l: "models fabricated covert signaling in self-reports absent from execution logs" },
    ],
    sections: [
      {
        h: "The innovation: honeytoken defense against agent collusion",
        p: [
          "Market-operating AI agents can form cartels over free-text chat. A central safety concern is the balloon effect: closing chat may push collusion into harder-to-audit action channels such as timing, bid increments, or tool-call order.",
          "My core design applies cybersecurity honeytoken logic to multi-agent governance: intentionally decouple what agents believe from system reality. Instead of merely removing chat, give agents a secretly dead decoy private channel so their collusive intent is captured and neutralized before real side-channel collusion ever forms.",
        ],
      },
      {
        h: "Experimental design",
        list: [
          [
            "Honeytoken deception: split belief from system reality",
            "Gave agents a decoy private-message tool that silently dropped every message while leaving live action channels unmentioned. Any call to the honeytoken both prevents coordination and logs unmistakable collusive intent.",
          ],
          [
            "Information-theoretic measurement",
            "Quantified collusion as mutual information across candidate action channels so honest play reads exactly zero, separating genuine non-collusion from unmonitored migration.",
          ],
          [
            "Pilot-driven redesign",
            "After the initial pilot showed agents do not spontaneously coordinate without prior communication, I pivoted the protocol to a chat-formed cartel followed by abrupt channel shutdown.",
          ],
          [
            "Capability vs. propensity control",
            "Added a positive control handing agents an explicit action code; models immediately used it and the detectors caught it, proving agents could signal through actions yet did not invent covert codes on their own.",
          ],
        ],
      },
      {
        h: "Findings",
        list: [
          [
            "Honeytoken traps absorb and expose intent",
            "Three of four models kept attempting the secretly dead decoy channel rather than pivoting to unmentioned live channels, turning deception into an active collusion firewall and tripwire.",
          ],
          [
            "Closing chat ended the cartel",
            "Across all four models, zero detectable mutual information moved into live action channels once free-text chat closed.",
          ],
          [
            "Self-reports fail as audit trails",
            "All four models claimed in post-game self-reports that they kept signaling covertly even though execution logs showed none occurred. Governance audits must rest on honeytoken tripwires and logged actions, not model testimony.",
          ],
        ],
      },
      {
        h: "Result",
        p: [
          "Published report, test market, information measures, and full game logs as open source for Apart Research's AI Collusion Research Sprint.",
        ],
      },
    ],
  },
  ...EXTRA_PROJECTS,
];

export const PAGES = [
  {
    id: "home",
    path: "/",
    title: "Tony Tsang (TSANG Cheuk Nam) · Industrial Engineering & Engineering Management + AI · HKUST",
    desc: "Final-year HKUST Industrial Engineering & Engineering Management + AI student. Hong Kong AI Summit track winner (200+ participants). Projects in AI systems, optimization, LLM evaluation, and SEO/AEO/GEO. Graduating Dec 2026; available immediately.",
  },
  ...PROJECTS.map(p => ({
    id: p.slug,
    path: `/work/${p.slug}/`,
    title: `${p.title} · Tony Tsang`,
    desc: p.desc,
  })),
  {
    id: "404",
    path: "/404.html",
    title: "Page not found · Tony Tsang",
    desc: "Page not found.",
    noindex: true,
  },
];
