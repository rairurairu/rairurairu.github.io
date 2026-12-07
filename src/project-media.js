// Rich visual galleries, video demos, interactive labs, and interview-lens metadata per project slug.

export const INTERVIEW_LENSES = [
  { id: "all", label: "All projects (14)" },
  { id: "ai-agents", label: "AI Agents & MCP" },
  { id: "fullstack", label: "Full-Stack & Systems" },
  { id: "quant", label: "Quant, Trading & Risk" },
  { id: "ml-opt", label: "Optimization & ML" },
  { id: "product", label: "Product, Growth & Strategy" },
];

export const PROJECT_MEDIA = {
  microinsurance: {
    lenses: ["ai-agents", "fullstack", "quant", "product"],
    lab: "microinsurance",
    proofBadges: ["7-Cluster Methodology Lab", "2 Demo Videos", "7 Interface Screens", "Winner Certificate PDF"],
    video: {
      videos: [
        {
          tab: "Platform Walkthrough (02:44)",
          src: "/media/microinsurance-demo.mp4",
          poster: "/assets/img/micro/video-poster.jpg",
          title: "Budget-Based Microinsurance · Full Platform Walkthrough",
          duration: "02:44",
          caption: "End-to-end walkthrough of the fixed-budget customer app, automatic parametric payouts, photo-verified prevention rewards, and operations fairness console.",
        },
        {
          tab: "Hackathon Concept Video (YouTube)",
          youtubeId: "kmr-sPA128E",
          youtubeUrl: "https://youtu.be/kmr-sPA128E",
          title: "Hong Kong AI Summit: BUILD ACROSS Hackathon · Winning Concept Video",
          duration: "YouTube",
          caption: "Original winning track presentation from the Hong Kong AI Summit: BUILD ACROSS Hackathon (200+ participants, Oct 2026).",
        },
      ],
    },
    galleryMode: "tabbed",
    galleryLabel: "Platform interfaces · Customer, Partner & Ops",
    gallery: [
      {
        title: "Customer Plan",
        src: "/assets/img/micro/customer-plan.png",
        portrait: true,
        caption: "Customer app: fixed monthly budget split into personalized covers, each explained in one plain sentence.",
      },
      {
        title: "Auto Payout",
        src: "/assets/img/micro/customer-payout.png",
        portrait: true,
        caption: "Event-triggered parametric payout flow settled automatically without manual claim paperwork.",
      },
      {
        title: "Prevention Loop",
        src: "/assets/img/micro/customer-prevention.png",
        portrait: true,
        caption: "Tailored monthly prevention task with vision verification unlocking partner-funded rewards.",
      },
      {
        title: "Claim Review",
        src: "/assets/img/micro/customer-claim.png",
        portrait: true,
        caption: "Context-isolated AI claim assessment with strict human-in-the-loop authority on denials.",
      },
      {
        title: "Fairness Audit",
        src: "/assets/img/micro/ops-fairness.png",
        caption: "Operations fairness monitor tracking demographic approval parity and flagging disparities automatically.",
      },
      {
        title: "Ops Console",
        src: "/assets/img/micro/ops-console.png",
        caption: "Operations console for claim review queues, policy telemetry, and audit trails.",
      },
      {
        title: "Partner Console",
        src: "/assets/img/micro/partner-console.png",
        caption: "Partner console converting spare capacity into customer prevention rewards and embedded distribution.",
      },
    ],
  },

  "llm-optimization": {
    lenses: ["ml-opt", "ai-agents"],
    lab: "fyp",
    cardPreview: { src: "/assets/img/fyp/solve-time.png", lightBg: true, alt: "FYP solve time comparison chart" },
    proofBadges: ["Interactive Benchmark Lab", "4 Evaluation Charts"],
    galleryMode: "grid",
    galleryLabel: "Benchmark figures · DeepSeek & MiniMax",
    gallery: [
      {
        title: "Feasibility comparison",
        src: "/assets/img/fyp/feasibility.png",
        lightBg: true,
        caption: "Feasibility rates across dedicated solver baseline, few-shot code generation, and hybrid LLM-planner.",
      },
      {
        title: "Optimality gap",
        src: "/assets/img/fyp/optimality-gap.png",
        lightBg: true,
        caption: "Relative solution quality averaging within 1% of a dedicated solver across routing trials.",
      },
      {
        title: "Solve time",
        src: "/assets/img/fyp/solve-time.png",
        lightBg: true,
        caption: "End-to-end runtime comparison showing nearly 2x faster solves via hybrid planning.",
      },
      {
        title: "Token usage",
        src: "/assets/img/fyp/token-usage.png",
        lightBg: true,
        caption: "Token consumption across prompting strategies and model providers.",
      },
    ],
  },

  "paper-trading": {
    lenses: ["quant", "ai-agents", "fullstack"],
    lab: "ats-ablation",
    cardPreview: { src: "/assets/img/ats/command.png", alt: "ATS Control and Research Terminal interface" },
    proofBadges: ["Interactive 5-Arm Lab", "Full Report PDF", "Open Source Repo", "6 Figures + 6 AWS Screens"],
    galleryMode: "tabbed",
    galleryLabel: "ATS Architecture, Empirical Study Figures & Live AWS Control Terminal",
    gallery: [
      {
        title: "5-Arm Fair Ablation",
        src: "/assets/img/ats/fig6-llm-architecture-ablation.svg",
        lightBg: true,
        caption: "Controlled 15-trial, 5-arm fair LLM architecture ablation on the same frontier model and 9-ETF panel: Scoped-Tool Harness cuts compute 5.04x in a fair Tools-ON test (21.8x lower variance, 35.4x annual savings), while optional 2-turn mode cuts compute 23.9x (168x annual savings) at 8/8 compliance and 0.00% drift.",
      },
      {
        title: "3-Plane ATS Architecture",
        src: "/assets/img/ats/fig0-ats-full-architecture.svg",
        lightBg: true,
        caption: "Complete Three-Plane ATS Architecture wrapping replaceable agent harnesses (Tools ON via host-gated scoped tools) inside deterministic ingestion, anti-drift memory, quant validation, OS-isolated Alpaca Paper execution, and anytime-valid prospective science.",
      },
      {
        title: "OOS Equity & Drawdowns",
        src: "/assets/img/ats/fig1-equity-drawdown-attribution.svg",
        lightBg: true,
        caption: "Out-of-sample cumulative wealth, underwater drawdowns, and per-ETF attribution across WorkSwarm, Copilot CLI, and deterministic control on the 626-session 9-ETF panel.",
      },
      {
        title: "Payoff Matrices",
        src: "/assets/img/ats/fig2-payoff-matrices.svg",
        lightBg: true,
        caption: "20-cell horizon-by-cost frontier exposing daily-rebalance slippage collapse (+24.2% to -8.9%) and 16-cell strategy-by-regime matrix showing momentum-vs.-reversal complementarity.",
      },
      {
        title: "Turnover & Gates",
        src: "/assets/img/ats/fig3-turnover-and-gates.svg",
        lightBg: true,
        caption: "Turnover deadband sweep peaking at 15% before signal staleness, alongside normalized VerificationPolicy promotion-gate checks (DSR, CSCV/PBO, drawdown, stressed excess return).",
      },
      {
        title: "Longitudinal Audits",
        src: "/assets/img/ats/fig4-longitudinal-ats-audits.svg",
        lightBg: true,
        caption: "Longitudinal negative-finding studies from ATS: 9-arm US position-limit study (Hansen SPA p = 0.9926) and 3,065-episode legacy exit overlay audit preventing -76 to -284 bps net drag.",
      },
      {
        title: "AWS Command",
        src: "/assets/img/ats/command.png",
        caption: "Live AWS terminal posture showing Alpaca Paper equity, cash, gross exposure, token allowance, and session logs.",
      },
      {
        title: "AWS Portfolio",
        src: "/assets/img/ats/portfolio.png",
        caption: "Reconciled US equities paper portfolio, positions, and scheduled order/fill tracking.",
      },
      {
        title: "AWS Research",
        src: "/assets/img/ats/research.png",
        caption: "Strategy research pipeline comparing frozen candidate policies against the active incumbent.",
      },
      {
        title: "AWS Intelligence",
        src: "/assets/img/ats/intelligence.png",
        caption: "Dated market evidence ingestion and structured hypothesis brief generation.",
      },
      {
        title: "AWS Agents",
        src: "/assets/img/ats/agents.png",
        caption: "Multi-agent supervisor telemetry, provider quota tracking, and checkpoint recovery.",
      },
      {
        title: "AWS System",
        src: "/assets/img/ats/system.png",
        caption: "Deterministic risk limits, schedule governance, and AWS runtime health controls.",
      },
    ],
  },

  "9upper-online": {
    lenses: ["product", "fullstack"],
    cardPreview: { src: "/assets/img/nineupper/feature-graphic.png", alt: "9UPPER Online web and Google Play product" },
    proofBadges: ["Live Production Site", "5 Product Screens"],
    galleryMode: "tabbed",
    galleryLabel: "9UPPER Online · Live Web & Google Play Product",
    gallery: [
      {
        title: "Brand Banner",
        src: "/assets/img/nineupper/feature-graphic.png",
        caption: "Live bilingual real-time web game (web + Google Play) ranked at 2.9 average Google search position.",
      },
      {
        title: "Landing",
        src: "/assets/img/nineupper/landing.png",
        caption: "SEO/AEO/GEO landing page structured for Traditional Chinese and English discovery intent.",
      },
      {
        title: "Room Lobby",
        src: "/assets/img/nineupper/lobby.png",
        caption: "Real-time multiplayer room creation and lobby synchronization on TypeScript and PostgreSQL/Supabase.",
      },
      {
        title: "Host View",
        src: "/assets/img/nineupper/play-host.png",
        caption: "Server-authoritative host controls with Zod-validated commands and presence fallback.",
      },
      {
        title: "Player View",
        src: "/assets/img/nineupper/play-player.png",
        caption: "Responsive live gameplay interface sustaining 500+ daily visitors from organic discovery.",
      },
    ],
  },

  "brand-benchmark": {
    lenses: ["ml-opt", "ai-agents", "product"],
    lab: "brand-benchmark",
    proofBadges: ["Interactive Audit Explorer", "5-Level Taxonomy"],
  },

  pairup: {
    lenses: ["ai-agents", "fullstack", "product"],
    lab: "pairup",
    cardPreview: { src: "/assets/img/pairup/assistant-deal-dark.png", alt: "PairUp dark-mode agent deal confirmation interface" },
    proofBadges: ["Demo Video (YouTube)", "Live Rule Simulator", "4 Dark-Mode Screens", "Open Source + Devpost"],
    video: {
      youtubeId: "Q_CK5EL0stY",
      youtubeUrl: "https://youtu.be/Q_CK5EL0stY",
      title: "PairUp · Build, Ship, Shape: Amazon Developer Hackathon Demo",
      duration: "YouTube",
      caption: "Live walkthrough of the AWS MCP marketplace on Amazon Bedrock, voice/text agent matching, and zero-haggle deterministic settlement.",
    },
    galleryMode: "tabbed",
    galleryLabel: "PairUp · Agent-Native Marketplace UI",
    gallery: [
      {
        title: "Deal Confirmation",
        src: "/assets/img/pairup/assistant-deal-dark.png",
        caption: "Agent-matched deal confirmation settled inside private limits with zero LLM haggling.",
      },
      {
        title: "Voice / Text Assistant",
        src: "/assets/img/pairup/assistant-empty-dark.png",
        caption: "Natural-language buying and selling interface backed by an AWS MCP server on Amazon Bedrock.",
      },
      {
        title: "Active Deals",
        src: "/assets/img/pairup/deals-dark.png",
        caption: "Structured deal ledger enforcing hard constraints on price, condition, and handover.",
      },
      {
        title: "OAuth Sign-In",
        src: "/assets/img/pairup/signin-dark.png",
        caption: "Authenticated web and MCP client onboarding flow.",
      },
    ],
  },

  "agent-collusion": {
    lenses: ["ai-agents", "ml-opt"],
    lab: "collusion",
    cardPreview: {
      src: "/assets/img/collusion/fig1-information-leakage.png",
      lightBg: true,
      alt: "Figure 1: Cost information flows through words, not actions",
    },
    proofBadges: ["Interactive 4-LLM Matrix", "2 Paper Figures", "Full Paper PDF"],
    galleryMode: "grid",
    galleryLabel: "Published paper figures · Information leakage & round profits",
    gallery: [
      {
        title: "Figure 1 · Information Leakage (Bits)",
        src: "/assets/img/collusion/fig1-information-leakage.png",
        lightBg: true,
        caption: "Cost information flows through free-text chat, not action channels: mutual information drops to zero once chat closes across all four models.",
      },
      {
        title: "Figure 2 · Profit per Firm per Round",
        src: "/assets/img/collusion/fig2-profit-per-round.png",
        lightBg: true,
        caption: "Paired per-seed firm profits across open, close, close-decoy, and close-dark cells (rounds 51 to 100).",
      },
    ],
  },

  "all-you-need-is-intention": {
    lenses: ["ai-agents", "fullstack"],
    lab: "intention",
    proofBadges: ["Interactive Context-Debt Lab", "5 Coding Harnesses", "Open Source MIT"],
  },

  "gemini-edu-bridge": {
    lenses: ["ai-agents", "fullstack"],
    lab: "gemini-edu",
    proofBadges: ["Interactive Offload Topology", "Single-JSON CDP CLI", "Open Source MIT"],
  },

  "barricade-rl": {
    lenses: ["ml-opt", "fullstack"],
    lab: "barricade",
    cardPreview: { src: "/assets/img/barricade/gameplay-desktop.png", lightBg: true, alt: "Playable Barricade self-play AI browser board" },
    proofBadges: ["Playable Browser AI", "340,560-Game Audit", "Report PDF"],
    galleryMode: "grid",
    galleryLabel: "340,560-game evaluation & attribution figures",
    gallery: [
      {
        title: "Playable Web Board",
        src: "/assets/img/barricade/gameplay-desktop.png",
        lightBg: true,
        caption: "Browser build running the Rust/WASM Barricade search and value engine locally with zero backend.",
      },
      {
        title: "Multi-Depth Elo & Rank Reordering",
        src: "/assets/img/barricade/fig1_elo_and_depth_reordering.png",
        lightBg: true,
        caption: "Bradley-Terry Elo across 1-, 2-, and 3-ply search (G1752: 1048.2 Elo at 3-ply) showing 1-ply rankings poorly predict 3-ply strength (ρ = 0.294).",
      },
      {
        title: "1,752-Generation Sweep & Winner's Curse",
        src: "/assets/img/barricade/fig2_sweep_and_winners_curse.png",
        lightBg: true,
        caption: "Full 1,752-generation sweep (140,160 games) and 14.7–19.1 pp winner's-curse shrinkage on top-5 peaks under independent high-N confirmation.",
      },
      {
        title: "Selector Attribution & High-N Confirmations",
        src: "/assets/img/barricade/fig3_attribution_and_selector_confound.png",
        lightBg: true,
        caption: "Normalizing the wall-cost default (0.50 → 0.75) removes a 6.5–11.0 pp confound, isolating true neural gains at n=2,000.",
      },
      {
        title: "Promotion-Gate Power Analysis",
        src: "/assets/img/barricade/fig4_promotion_gate_power.png",
        lightBg: true,
        caption: "Exact binomial power curve showing why the legacy 60% gate at n=120 had only 15.8% power for a true +5 pp challenger.",
      },
      {
        title: "Offline Calibration Paradox",
        src: "/assets/img/barricade/fig5_calibration_gameplay_paradox.png",
        lightBg: true,
        caption: "Across 16,452 human positions, stronger 2-ply Elo agents agree less with human top-1 moves (ρ = -0.815) and have higher ECE (ρ = +0.622).",
      },
      {
        title: "3-Ply Round-Robin & Behavior",
        src: "/assets/img/barricade/fig6_round_robin_and_behavior.png",
        lightBg: true,
        caption: "12×12 3-ply round-robin win rates (zero significant 3-cycles) and game-length divergence (77–79 plies vs. 55.8 for humans).",
      },
    ],
  },

  "polymarket-quant": {
    lenses: ["quant", "ml-opt"],
    lab: "polymarket",
    proofBadges: ["Adverse-Selection Visual", "Out-of-Sample Elo"],
  },

  "rockwool-strategy": {
    lenses: ["product", "quant"],
    lab: "rockwool",
    cardPreview: { src: "/assets/img/rockwool/slide-01-exec-summary.png", alt: "ROCKWOOL commercial growth strategy executive summary slide" },
    proofBadges: ["7 Key Deck Slides", "Interactive Revenue Bridge", "Full 16-Slide PDF"],
    galleryMode: "tabbed",
    galleryLabel: "ROCKWOOL Danish Insulation · Submission Deck Highlights",
    gallery: [
      {
        title: "Executive Summary",
        src: "/assets/img/rockwool/slide-01-exec-summary.png",
        caption: "Two pre-tender commercial packages adding EUR 14.27M in incremental annual Danish sales by 2030.",
      },
      {
        title: "Tender Diagnosis",
        src: "/assets/img/rockwool/slide-02-tender-diagnosis.png",
        caption: "Why brand selection reopens at tender and how pre-tender buyer access prevents substitution.",
      },
      {
        title: "Package 1 · Logistics",
        src: "/assets/img/rockwool/slide-06-rockcycle-return.png",
        caption: "Rockcycle Return: scheduled site delivery paired with offcut collection and recycling proof.",
      },
      {
        title: "Package 2 · Fire Design",
        src: "/assets/img/rockwool/slide-07-fire-design.png",
        caption: "Fire Design & Insurance: pre-tender continuity evidence delivered to owners and insurers.",
      },
      {
        title: "2027 Staged Pilot",
        src: "/assets/img/rockwool/slide-10-staged-pilot.png",
        caption: "Conversion-gated 2027 pilot governance releasing staged investment on verified tender wins.",
      },
      {
        title: "2030 Growth Scenarios",
        src: "/assets/img/rockwool/slide-12-growth-scenarios.png",
        caption: "Revenue trajectory against the EUR 60M baseline across conservative, base, and upside cases.",
      },
      {
        title: "Conversion Math",
        src: "/assets/img/rockwool/slide-14-conversion-math.png",
        caption: "Value-weighted conversion lift across EUR 57.15M qualified bids plus EUR 2.20M merchant expansion.",
      },
    ],
  },

  "review-triage": {
    lenses: ["ml-opt", "product", "ai-agents"],
    cardPreview: { src: "/assets/img/triage/budget-sweep-coverage.png", lightBg: true, alt: "0/1 knapsack sprint-budget coverage curve" },
    proofBadges: ["5 Optimization Charts", "Report + Slides PDF"],
    galleryMode: "grid",
    galleryLabel: "Knapsack budget sweep & theme prioritization charts",
    gallery: [
      {
        title: "Budget Sweep Coverage",
        src: "/assets/img/triage/budget-sweep-coverage.png",
        lightBg: true,
        caption: "Impact coverage curve as sprint engineering capacity scales across prioritized fixes.",
      },
      {
        title: "Budget Sweep Selection",
        src: "/assets/img/triage/budget-sweep-selection.png",
        lightBg: true,
        caption: "Optimal 0/1 knapsack theme selection shifts across sprint-budget sensitivity scenarios.",
      },
      {
        title: "Priority Score by Theme",
        src: "/assets/img/triage/priority-score.png",
        lightBg: true,
        caption: "Composite impact ranking (volume x severity x confidence) from structured LLM extraction.",
      },
      {
        title: "Selected vs. Unselected",
        src: "/assets/img/triage/selected-vs-unselected.png",
        lightBg: true,
        caption: "Effort-versus-impact frontier distinguishing sprint-funded fixes from deferred items.",
      },
      {
        title: "Theme Distribution",
        src: "/assets/img/triage/theme-distribution.png",
        lightBg: true,
        caption: "Structured complaint distribution comparing LLM JSON extraction against keyword fallback.",
      },
    ],
  },

  "personal-agent": {
    lenses: ["ai-agents", "fullstack"],
    lab: "personal-agent",
    proofBadges: ["System Topology Diagram", "24/7 Home Linux"],
  },
};
