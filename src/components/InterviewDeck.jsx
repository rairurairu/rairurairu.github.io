import { useState } from "react";
import { Reveal, BlurWords } from "./motion.jsx";
import { PROJECTS, CV, CERT_PDF } from "../data.js";
import { INTERVIEW_LENSES, PROJECT_MEDIA } from "../project-media.js";

const QUICK_LAUNCH = [
  { label: "Microinsurance Demo (02:44)", href: "/work/microinsurance/#demo", tone: "acc" },
  { label: "Play Barricade AI Live ↗", href: "/demos/barricade/", ext: true, tone: "emerald" },
  { label: "9UPPER Online Live ↗", href: "https://9upper-online.com", ext: true, tone: "default" },
  { label: "HK AI Summit Certificate ↗", href: CERT_PDF, ext: true, tone: "amber" },
  { label: "ROCKWOOL Strategy Deck ↗", href: "/docs/rockwool-growth-strategy.pdf", ext: true, tone: "default" },
  { label: "Download CV (PDF) ↓", href: CV, ext: true, tone: "default" },
];

export function InterviewDeck() {
  const [lens, setLens] = useState("all");
  const visible = lens === "all"
    ? PROJECTS
    : PROJECTS.filter(p => (PROJECT_MEDIA[p.slug]?.lenses || []).includes(lens));

  return (
    <article className="wrap deck-page">
      <Reveal as="p" className="crumb" blur={false} y={6}><a href="/">← Portfolio home</a></Reveal>
      <Reveal as="p" className="kicker" y={8}>Live Demos · Videos · Interactive Proofs · Decks</Reveal>
      <BlurWords text="Interview Deck" as="h1" delay={0.05} />
      <Reveal as="p" className="lede" delay={0.2}>
        Every project organized for live screen-sharing on any device. Pick a role lens to focus the room, or jump directly into demos, videos, and artifacts.
      </Reveal>

      <div className="quick-strip" aria-label="Direct launch artifacts">
        {QUICK_LAUNCH.map(item => (
          <a
            key={item.label}
            href={item.href}
            target={item.ext ? "_blank" : undefined}
            rel={item.ext ? "noreferrer" : undefined}
            className={`ql-pill tone-${item.tone}`}
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="lens-bar" role="tablist" aria-label="Filter projects by interview role">
        {INTERVIEW_LENSES.map(l => (
          <button
            key={l.id}
            type="button"
            role="tab"
            aria-selected={lens === l.id}
            className={`lens-btn${lens === l.id ? " is-active" : ""}`}
            onClick={() => setLens(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="hub-grid">
        {visible.map(p => {
          const media = PROJECT_MEDIA[p.slug] || {};
          const thumb = media.video?.poster || media.gallery?.[0]?.src || null;
          const isLight = media.gallery?.[0]?.lightBg && !media.video?.poster;
          return (
            <a key={p.slug} href={`/work/${p.slug}/`} className="hub-card">
              {thumb && (
                <div className={`hub-thumb${isLight ? " is-light" : ""}`}>
                  <img src={thumb} alt={p.title} loading="lazy" />
                </div>
              )}
              <div className="hub-body">
                <span className="m">{p.meta}</span>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                {media.proofBadges && (
                  <div className="proof-pills">
                    {media.proofBadges.map(b => <span key={b}>{b}</span>)}
                  </div>
                )}
                <div className="hub-foot">
                  <span className="hub-stat">
                    {p.stat?.text || `${p.stat?.pre || ""}${p.stat?.n}${p.stat?.u || ""}`}
                  </span>
                  <span className="go">Present project →</span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </article>
  );
}
