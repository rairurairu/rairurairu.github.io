// Clean architectural micro-diagrams for project cards to replace text-only visual monotony.
// Pure inline SVG with hairline studio-dark geometry; zero heavy images or clutter.

export function ProjectVisual({ slug }) {
  switch (slug) {
    case "llm-optimization":
      return (
        <div className="pviz" aria-hidden="true">
          <svg viewBox="0 0 360 76" fill="none">
            <rect x="2" y="16" width="88" height="44" rx="10" className="pv-box" />
            <text x="46" y="36" textAnchor="middle" className="pv-t">LLM Planner</text>
            <text x="46" y="50" textAnchor="middle" className="pv-sub">DeepSeek / MiniMax</text>
            <path d="M94 38H126" className="pv-line pv-acc" />
            <path d="M122 33L128 38L122 43" className="pv-line pv-acc" />
            <rect x="132" y="16" width="96" height="44" rx="10" className="pv-box pv-hi" />
            <text x="180" y="36" textAnchor="middle" className="pv-t">Exact Solver</text>
            <text x="180" y="50" textAnchor="middle" className="pv-sub">Pyomo · 100% valid</text>
            <path d="M232 38H262" className="pv-line pv-acc" />
            <path d="M258 33L264 38L258 43" className="pv-line pv-acc" />
            <rect x="268" y="16" width="90" height="44" rx="10" className="pv-box" />
            <text x="313" y="36" textAnchor="middle" className="pv-t pv-val">&lt;1% gap</text>
            <text x="313" y="50" textAnchor="middle" className="pv-sub">~2x faster</text>
          </svg>
        </div>
      );
    case "paper-trading":
      return (
        <div className="pviz" aria-hidden="true">
          <svg viewBox="0 0 360 76" fill="none">
            <rect x="2" y="16" width="96" height="44" rx="10" className="pv-box" />
            <text x="50" y="36" textAnchor="middle" className="pv-t">LLM Research</text>
            <text x="50" y="50" textAnchor="middle" className="pv-sub">Strategy proposals</text>
            <path d="M102 38H128" className="pv-line pv-acc" />
            <path d="M124 33L130 38L124 43" className="pv-line pv-acc" />
            <rect x="134" y="16" width="102" height="44" rx="10" className="pv-box pv-hi" />
            <text x="185" y="36" textAnchor="middle" className="pv-t">Fixed Rules</text>
            <text x="185" y="50" textAnchor="middle" className="pv-sub">Sizing &amp; risk limits</text>
            <path d="M240 38H264" className="pv-line pv-acc" />
            <path d="M260 33L266 38L260 43" className="pv-line pv-acc" />
            <rect x="270" y="16" width="88" height="44" rx="10" className="pv-box" />
            <text x="314" y="36" textAnchor="middle" className="pv-t pv-val">AWS Paper</text>
            <text x="314" y="50" textAnchor="middle" className="pv-sub">Matched fills</text>
          </svg>
        </div>
      );
    case "9upper-online":
      return (
        <div className="pviz" aria-hidden="true">
          <svg viewBox="0 0 360 76" fill="none">
            <rect x="2" y="16" width="96" height="44" rx="10" className="pv-box" />
            <text x="50" y="36" textAnchor="middle" className="pv-t">SEO · AEO · GEO</text>
            <text x="50" y="50" textAnchor="middle" className="pv-sub">Bilingual entities</text>
            <path d="M102 38H128" className="pv-line pv-acc" />
            <path d="M124 33L130 38L124 43" className="pv-line pv-acc" />
            <rect x="134" y="16" width="102" height="44" rx="10" className="pv-box pv-hi" />
            <text x="185" y="36" textAnchor="middle" className="pv-t pv-val">Google Search</text>
            <text x="185" y="50" textAnchor="middle" className="pv-sub">33.5% CTR · ~600/mo</text>
            <path d="M240 38H264" className="pv-line pv-acc" />
            <path d="M260 33L266 38L260 43" className="pv-line pv-acc" />
            <rect x="270" y="16" width="88" height="44" rx="10" className="pv-box" />
            <text x="314" y="36" textAnchor="middle" className="pv-t">AI Citations</text>
            <text x="314" y="50" textAnchor="middle" className="pv-sub">ChatGPT &amp; Claude</text>
          </svg>
        </div>
      );
    case "brand-benchmark":
      return (
        <div className="pviz" aria-hidden="true">
          <svg viewBox="0 0 360 76" fill="none">
            <rect x="2" y="16" width="96" height="44" rx="10" className="pv-box" />
            <text x="50" y="36" textAnchor="middle" className="pv-t">5-Level Taxon.</text>
            <text x="50" y="50" textAnchor="middle" className="pv-sub">51 shopper nodes</text>
            <path d="M102 38H128" className="pv-line pv-acc" />
            <path d="M124 33L130 38L124 43" className="pv-line pv-acc" />
            <rect x="134" y="16" width="102" height="44" rx="10" className="pv-box pv-hi" />
            <text x="185" y="36" textAnchor="middle" className="pv-t pv-val">SQL Verifier</text>
            <text x="185" y="50" textAnchor="middle" className="pv-sub">~75% ref-gap audit</text>
            <path d="M240 38H264" className="pv-line pv-acc" />
            <path d="M260 33L266 38L260 43" className="pv-line pv-acc" />
            <rect x="270" y="16" width="88" height="44" rx="10" className="pv-box" />
            <text x="314" y="36" textAnchor="middle" className="pv-t">2/3 Lower</text>
            <text x="314" y="50" textAnchor="middle" className="pv-sub">Re-test cost</text>
          </svg>
        </div>
      );
    default:
      return null;
  }
}
