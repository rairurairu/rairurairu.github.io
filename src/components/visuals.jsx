// Visual artifact previews for homepage project cards:
// real screenshots/slides where available, bespoke studio-dark data cards otherwise.
import { PROJECT_MEDIA } from "../project-media.js";

function StudioCardSvg({ slug }) {
  switch (slug) {
    case "brand-benchmark":
      return (
        <svg viewBox="0 0 420 200" fill="none" aria-hidden="true">
          <rect x="16" y="18" width="388" height="164" rx="14" className="pv-box" />
          <text x="34" y="46" className="pv-sub">5-LEVEL CANONICAL TAXONOMY · 51 CATEGORIES</text>
          <text x="34" y="84" className="pv-t">Verified-brand match</text>
          <text x="384" y="84" textAnchor="end" className="pv-t pv-val">92.5%</text>
          <rect x="34" y="94" width="350" height="10" rx="5" className="pv-track" />
          <rect x="34" y="94" width="324" height="10" rx="5" fill="#34d399" />
          <text x="34" y="132" className="pv-t">Apparent errors from incomplete reference lists</text>
          <text x="384" y="132" textAnchor="end" className="pv-t pv-val">~75%</text>
          <rect x="34" y="142" width="350" height="10" rx="5" className="pv-track" />
          <rect x="34" y="142" width="262" height="10" rx="5" fill="#6d8bff" />
        </svg>
      );
    case "agent-collusion":
      return (
        <svg viewBox="0 0 420 200" fill="none" aria-hidden="true">
          <rect x="16" y="18" width="388" height="164" rx="14" className="pv-box" />
          <text x="34" y="46" className="pv-sub">4-LLM AUCTION EXPERIMENT · CHAT SHUTDOWN</text>
          <rect x="34" y="64" width="108" height="96" rx="10" className="pv-box pv-hi" />
          <text x="88" y="106" textAnchor="middle" className="pv-big">0</text>
          <text x="88" y="128" textAnchor="middle" className="pv-sub">LIVE REROUTES</text>
          <rect x="156" y="64" width="108" height="96" rx="10" className="pv-box" />
          <text x="210" y="106" textAnchor="middle" className="pv-big">3 / 4</text>
          <text x="210" y="128" textAnchor="middle" className="pv-sub">DECOY ATTEMPTS</text>
          <rect x="278" y="64" width="108" height="96" rx="10" className="pv-box" />
          <text x="332" y="106" textAnchor="middle" className="pv-big pv-amber">4 / 4</text>
          <text x="332" y="128" textAnchor="middle" className="pv-sub">FALSE SELF-REPORT</text>
        </svg>
      );
    case "polymarket-quant":
      return (
        <svg viewBox="0 0 420 200" fill="none" aria-hidden="true">
          <rect x="16" y="18" width="388" height="164" rx="14" className="pv-box" />
          <text x="34" y="46" className="pv-sub">ORDER-BOOK REPLAY · ADVERSE SELECTION</text>
          <text x="34" y="88" className="pv-t">Passive sell quotes crossed</text>
          <text x="384" y="88" textAnchor="end" className="pv-t pv-amber">~4.5x</text>
          <rect x="34" y="98" width="350" height="12" rx="6" className="pv-track" />
          <rect x="34" y="98" width="315" height="12" rx="6" fill="#f59e0b" />
          <text x="34" y="136" className="pv-t">Passive buy quotes crossed</text>
          <text x="384" y="136" textAnchor="end" className="pv-t pv-val">1.0x</text>
          <rect x="34" y="146" width="350" height="12" rx="6" className="pv-track" />
          <rect x="34" y="146" width="70" height="12" rx="6" fill="#6d8bff" />
        </svg>
      );
    case "personal-agent":
      return (
        <svg viewBox="0 0 420 200" fill="none" aria-hidden="true">
          <rect x="16" y="18" width="388" height="164" rx="14" className="pv-box" />
          <text x="34" y="46" className="pv-sub">ALWAYS-ON HOME LINUX TOPOLOGY</text>
          <rect x="34" y="72" width="96" height="74" rx="10" className="pv-box" />
          <text x="82" y="106" textAnchor="middle" className="pv-t">Mobile PWA</text>
          <text x="82" y="124" textAnchor="middle" className="pv-sub">Phone control</text>
          <path d="M134 109H158" className="pv-line pv-acc" />
          <rect x="162" y="72" width="96" height="74" rx="10" className="pv-box pv-hi" />
          <text x="210" y="106" textAnchor="middle" className="pv-t pv-val">Turn Relay</text>
          <text x="210" y="124" textAnchor="middle" className="pv-sub">Disconnect-safe</text>
          <path d="M262 109H286" className="pv-line pv-acc" />
          <rect x="290" y="72" width="96" height="74" rx="10" className="pv-box" />
          <text x="338" y="106" textAnchor="middle" className="pv-t">Linux Host</text>
          <text x="338" y="124" textAnchor="middle" className="pv-sub">Codex + Skills</text>
        </svg>
      );
    default:
      return null;
  }
}

export function ProjectVisual({ slug, title }) {
  const preview = PROJECT_MEDIA[slug]?.cardPreview;
  if (preview) {
    return (
      <div className={`card-preview${preview.lightBg ? " is-light" : ""}`}>
        <img src={preview.src} alt={preview.alt || title || slug} loading="lazy" />
      </div>
    );
  }
  const svg = StudioCardSvg({ slug });
  if (!svg) return null;
  return <div className="card-preview is-svg">{svg}</div>;
}
