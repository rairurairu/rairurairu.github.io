// Rich visual galleries, video demos, interactive labs, and interview-lens metadata per project slug.

export const INTERVIEW_LENSES = [
  { id: "all", label: "All projects (12)" },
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
    proofBadges: ["Demo Video (02:44)", "7 Interface Screens", "Winner Certificate PDF"],
    video: {
      src: "/media/microinsurance-demo.mp4",
      poster: "/assets/img/micro/video-poster.jpg",
      title: "Budget-Based Microinsurance · Full Platform Walkthrough",
      duration: "02:44",
      caption: "End-to-end walkthrough of the fixed-budget customer app, automatic parametric payouts, photo-verified prevention rewards, and operations fairness console.",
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
    proofBadges: ["6 Live Terminal Views", "AWS Paper Execution"],
    galleryMode: "tabbed",
    galleryLabel: "ATS Control & Research Terminal · Live AWS Snapshots",
    gallery: [
      {
        title: "Command",
        src: "/assets/img/ats/command.png",
        caption: "Top-level command posture showing Alpaca Paper equity, cash, gross exposure, token allowance, and session logs.",
      },
      {
        title: "Portfolio",
        src: "/assets/img/ats/portfolio.png",
        caption: "Reconciled US equities paper portfolio, positions, and scheduled order/fill tracking.",
      },
      {
        title: "Research",
        src: "/assets/img/ats/research.png",
        caption: "Strategy research pipeline comparing frozen candidate policies against the active incumbent.",
      },
      {
        title: "Intelligence",
        src: "/assets/img/ats/intelligence.png",
        caption: "Dated market evidence ingestion and structured hypothesis brief generation.",
      },
      {
        title: "Agents",
        src: "/assets/img/ats/agents.png",
        caption: "Multi-agent supervisor telemetry, provider quota tracking, and checkpoint recovery.",
      },
      {
        title: "System",
        src: "/assets/img/ats/system.png",
        caption: "Deterministic risk limits, schedule governance, and AWS runtime health controls.",
      },
    ],
  },

  "9upper-online": {
    lenses: ["product", "fullstack"],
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
    proofBadges: ["Live Rule Simulator", "4 Dark-Mode Screens", "Open Source + Devpost"],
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
    proofBadges: ["Interactive 4-LLM Matrix", "Published Report + GitHub"],
  },

  "barricade-rl": {
    lenses: ["ml-opt", "fullstack"],
    lab: "barricade",
    proofBadges: ["Playable Browser AI", "6 Evaluation Figures", "Deck PDF"],
    galleryMode: "grid",
    galleryLabel: "Self-play evaluation & architecture figures",
    gallery: [
      {
        title: "Playable Web Board",
        src: "/assets/img/barricade/gameplay-desktop.png",
        lightBg: true,
        caption: "Browser build running the frozen self-play RL incumbent locally via Rust/WASM.",
      },
      {
        title: "Deep RL Architecture",
        src: "/assets/img/barricade/architecture.png",
        lightBg: true,
        caption: "Policy-value neural architecture and search integration for two-player Barricade.",
      },
      {
        title: "Elo Leaderboard by Depth",
        src: "/assets/img/barricade/elo-leaderboard.png",
        lightBg: true,
        caption: "Controlled head-to-head rating comparison separating network weights from search depth.",
      },
      {
        title: "Round-Robin Heatmap",
        src: "/assets/img/barricade/round-robin.png",
        lightBg: true,
        caption: "Seat-swapped head-to-head win rates across candidate generations.",
      },
      {
        title: "Generational Trajectory",
        src: "/assets/img/barricade/generational-trajectory.png",
        lightBg: true,
        caption: "Iterative self-play progression and fresh-opening promotion gating.",
      },
      {
        title: "Value Calibration",
        src: "/assets/img/barricade/value-calibration.png",
        lightBg: true,
        caption: "Phase-level value calibration illustrating why outcome accuracy diverges from match strength.",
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
    proofBadges: ["Interactive Revenue Bridge", "Strategy Deck PDF"],
  },

  "review-triage": {
    lenses: ["ml-opt", "product", "ai-agents"],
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
