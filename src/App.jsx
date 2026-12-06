import { useState } from "react";
import { motion } from "motion/react";
import { Reveal, BlurWords, Count, Bars, Magnetic, TiltCard, Spotlight, ScrollProgress, useHideOnScroll } from "./components/motion.jsx";
import { ProjectVisual } from "./components/visuals.jsx";
import { MediaGallery, VideoDeck } from "./components/MediaDeck.jsx";
import { LabRenderer } from "./components/LabRenderer.jsx";
import { INTERVIEW_LENSES, PROJECT_MEDIA } from "./project-media.js";
import {
  PERSON, HERO_SNAPSHOT, PROJECTS, MORE, AWARD, ROLES,
  SKILLS, LANGUAGES, COURSES, COURSEWORK_GROUPS,
  CV, EMAIL, GITHUB, LINKEDIN,
} from "./data.js";

function Nav() {
  const hidden = useHideOnScroll();
  return (
    <motion.header className="nav" animate={{ y: hidden ? "-110%" : "0%" }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
      <div className="nav-in">
        <a href="/" className="brand">Tony Tsang</a>
        <nav aria-label="Main">
          <a className="hide-sm" href="/#projects">Projects</a>
          <a className="hide-sm" href="/#awards">Awards</a>
          <a className="hide-sm" href="/#about">About</a>
          <a className="hide-sm" href="/#skills">Skills</a>
          <a className="hide-sm" href="/#contact">Contact</a>
          <a className="nav-cv" href={CV}>CV</a>
        </nav>
      </div>
    </motion.header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <span>© 2026 {PERSON.legal} · Hong Kong</span>
        <span className="foot-links">
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          {LINKEDIN && <> · <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></>}
          {" · "}<a href={`mailto:${EMAIL}`}>Email</a>
          {" · "}<a href={CV}>CV</a>
        </span>
      </div>
    </footer>
  );
}

function Shell({ children }) {
  return (
    <>
      <ScrollProgress />
      <div className="gridbg" aria-hidden="true" />
      <Spotlight />
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}

function Tags({ items }) {
  return <span className="tags">{items.map(t => <i key={t}>{t}</i>)}</span>;
}

function Home() {
  const [lens, setLens] = useState("all");
  const featured = PROJECTS.find(p => p.tier === "featured");
  const core = PROJECTS.filter(p => p.tier === "core");
  const additional = PROJECTS.filter(p => p.tier === "additional");
  const filtered = lens === "all"
    ? null
    : PROJECTS.filter(p => (PROJECT_MEDIA[p.slug]?.lenses || []).includes(lens));

  return (
    <>
      <section className="hero wrap">
        <div className="hero-grid">
          <div className="hero-main">
            <div className="badges">
              <Reveal className="badge" y={10} blur={false}><i aria-hidden="true" />{PERSON.availability}</Reveal>
              <Reveal className="badge win" y={10} blur={false} delay={0.08}><i aria-hidden="true" />{PERSON.win}</Reveal>
            </div>
            <BlurWords text={PERSON.name} as="h1" delay={0.08} />
            <Reveal className="legal-tag" delay={0.2} y={8} blur={false}>{PERSON.legal} · Hong Kong</Reveal>
            <Reveal className="deg" delay={0.28} y={10}>{PERSON.degree}</Reveal>
            <Reveal as="p" className="lede" delay={0.38} y={10}>{PERSON.lede}</Reveal>
            <Reveal className="acts" delay={0.48} y={10} blur={false}>
              <Magnetic href={CV} className="btn-solid">Download CV <span aria-hidden="true">↓</span></Magnetic>
              <a className="btn-ghost" href="#projects">Selected projects</a>
              <a className="btn-ghost hide-xs" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            </Reveal>
          </div>

          <Reveal className="hero-rail" delay={0.32} y={14}>
            <div className="rail-head">
              <span className="rail-dot" aria-hidden="true" />
              <span>Measured highlights</span>
            </div>
            <ul className="rail-list">
              {HERO_SNAPSHOT.map(item => (
                <li key={item.val}>
                  <span className="rail-val">{item.val}</span>
                  <span className="rail-meta">
                    <strong>{item.label}</strong>
                    <small>{item.sub}</small>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="projects" className="wrap sec">
        <div className="sec-head">
          <Reveal as="h2">Selected projects</Reveal>
          <Reveal as="p" className="sec-sub">Filter by domain or open any case study for live demos, product videos, interactive labs, and decks.</Reveal>
        </div>

        <div className="lens-bar home-lens" role="tablist" aria-label="Filter projects by domain">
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

        {filtered ? (
          <div className="hub-grid">
            {filtered.map(p => {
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
                    <h3>{p.title}</h3>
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
                      <span className="go">Case study →</span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          <>
            {featured && (
              <Reveal className="featured-wrap">
                <TiltCard href={`/work/${featured.slug}/`} className="featured-card">
                  <div className="featured-copy">
                    <span className="m">{featured.meta}</span>
                    <span className="t">{featured.title}</span>
                    <span className="s">{featured.summary}</span>
                    {PROJECT_MEDIA[featured.slug]?.proofBadges && (
                      <div className="proof-pills">
                        {PROJECT_MEDIA[featured.slug].proofBadges.map(b => <span key={b}>{b}</span>)}
                      </div>
                    )}
                    <div className="featured-metrics">
                      <div className="fm-item">
                        <span className="n">
                          {featured.stat.text ? featured.stat.text : <><Count n={featured.stat.n} d={featured.stat.d} pre={featured.stat.pre} /><small>{featured.stat.u}</small></>}
                        </span>
                        <span className="l">{featured.stat.l}</span>
                      </div>
                      <div className="fm-item">
                        <span className="n">200<small>+</small></span>
                        <span className="l">participants · Hong Kong AI Summit track winner</span>
                      </div>
                    </div>
                    <span className="foot-row">
                      <Tags items={featured.tech} />
                      <span className="go">Case study <span aria-hidden="true">→</span></span>
                    </span>
                  </div>
                  <div className="featured-media">
                    <div className="media-frame">
                      <img
                        src="/assets/img/micro-cover.png"
                        alt="Budget-Based Microinsurance customer cover allocation interface"
                        width="440"
                        height="480"
                        loading="eager"
                      />
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            )}

            <div className="cards core-cards">
              {core.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 2) * 0.08} className="card-wrap">
                  <TiltCard href={`/work/${p.slug}/`}>
                    <ProjectVisual slug={p.slug} title={p.title} />
                    <span className="m">{p.meta}</span>
                    <span className="t">{p.title}</span>
                    <span className="s">{p.summary}</span>
                    {PROJECT_MEDIA[p.slug]?.proofBadges && (
                      <div className="proof-pills">
                        {PROJECT_MEDIA[p.slug].proofBadges.map(b => <span key={b}>{b}</span>)}
                      </div>
                    )}
                    {p.stat && (
                      <div className="stat-inline">
                        <span className="n">
                          {p.stat.text ? p.stat.text : <Count n={p.stat.n} d={p.stat.d || 0} pre={p.stat.pre || ""} />}
                          <small>{p.stat.u}</small>
                        </span>
                        <span className="l">{p.stat.l}</span>
                      </div>
                    )}
                    <span className="foot-row">
                      <Tags items={p.tech} />
                      <span className="go">Case study <span aria-hidden="true">→</span></span>
                    </span>
                  </TiltCard>
                </Reveal>
              ))}
            </div>

            <Reveal as="h3" className="sub-heading">Engineering, quant, strategy &amp; safety research</Reveal>
            <div className="cards add-cards">
              {additional.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 2) * 0.08} className="card-wrap">
                  <TiltCard href={`/work/${p.slug}/`} className="card-compact">
                    <ProjectVisual slug={p.slug} title={p.title} />
                    <span className="m">{p.meta}</span>
                    <span className="t">{p.title}</span>
                    <span className="s">{p.summary}</span>
                    {PROJECT_MEDIA[p.slug]?.proofBadges && (
                      <div className="proof-pills">
                        {PROJECT_MEDIA[p.slug].proofBadges.map(b => <span key={b}>{b}</span>)}
                      </div>
                    )}
                    {p.stat && (
                      <div className="compact-metric">
                        <strong>{p.stat.text}</strong>
                        <span>{p.stat.l}</span>
                      </div>
                    )}
                    <span className="foot-row">
                      <Tags items={p.tech} />
                      <span className="go">Case study <span aria-hidden="true">→</span></span>
                    </span>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </>
        )}

        <div className="more">
          {MORE.map((m, i) => (
            <Reveal key={m.t} delay={i * 0.08} className="more-card">
              <span className="m">{m.kicker}</span>
              <h3>{m.t}</h3>
              <p>{m.d}</p>
              {m.href && (
                <a className="award-link" href={m.href} target="_blank" rel="noreferrer">{m.linkLabel}</a>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section id="awards" className="wrap sec">
        <Reveal as="h2">Awards &amp; recognition</Reveal>
        <Reveal className="award">
          <div className="award-body">
            <div className="award-top">
              <span className="trophy" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z" />
                  <path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
                </svg>
              </span>
              <div>
                <span className="m">{AWARD.meta}</span>
                <h3>{AWARD.title}</h3>
              </div>
            </div>
            <p className="ev">{AWARD.event}</p>
            <p className="org">{AWARD.organizers} · {AWARD.participants}+ participants</p>
            <p className="award-desc">{AWARD.role}</p>
            <div className="award-actions">
              <a className="award-link" href={AWARD.href}>Read case study →</a>
              <a className="award-link secondary" href={AWARD.certPdf} target="_blank" rel="noreferrer">View certificate (PDF) ↗</a>
            </div>
          </div>

          <a className="cert-card" href={AWARD.certPdf} target="_blank" rel="noreferrer" aria-label="Open Hong Kong AI Summit 2026 Winner Certificate PDF">
            <img
              src={AWARD.certImg}
              alt="HKUST MBA certificate recognizing Tsang Cheuk Nam as Winner of the Entrepreneurship: Reinventing Insurance Track at The Hong Kong AI Summit 2026"
              width="420"
              height="297"
              loading="lazy"
            />
            <span className="cert-cap">HKUST MBA Certificate · Open PDF ↗</span>
          </a>
        </Reveal>
      </section>

      <section id="about" className="wrap sec about">
        <div>
          <Reveal as="h2">About</Reveal>
          <Reveal as="p">Final-year BEng student in Industrial Engineering &amp; Engineering Management with an Extended Major in AI at HKUST, finishing coursework in December 2026 and available to start immediately.</Reveal>
          <Reveal as="p">Industrial engineering trains you to see where workflows break and where unit economics leak. Across every project, I separate what AI should infer, what deterministic rules must enforce, and where humans stay in control, then verify the system against measurable benchmarks.</Reveal>
        </div>
        <Reveal className="roles" delay={0.1}>
          <h3>Target roles</h3>
          <ul>{ROLES.map(r => <li key={r}>{r}</li>)}</ul>
        </Reveal>
      </section>

      <section id="coursework" className="wrap sec">
        <Reveal as="h2">Education &amp; coursework</Reveal>
        <Reveal as="p" className="formal">{PERSON.formal}</Reveal>
        <div className="course-grid">
          {COURSEWORK_GROUPS.map((grp, i) => (
            <Reveal key={grp.group} className="course-col" delay={i * 0.06}>
              <h3>{grp.group}</h3>
              <ul>
                {grp.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="skills" className="wrap sec">
        <Reveal as="h2">Skills &amp; toolkit</Reveal>
        <div className="skills">
          {SKILLS.map(([g, list], i) => (
            <Reveal key={g} className="skill" delay={(i % 2) * 0.08}>
              <h3>{g}</h3>
              <span className="chips">{list.map(s => <i key={s}>{s}</i>)}</span>
            </Reveal>
          ))}
        </div>
        <Reveal className="lang-bar" delay={0.1}>
          <h3>Languages</h3>
          <span className="chips">{LANGUAGES.map(l => <i key={l}>{l}</i>)}</span>
        </Reveal>
      </section>

      <section id="contact" className="wrap sec contact">
        <Reveal as="h2">Contact</Reveal>
        <Reveal><a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a></Reveal>
        <Reveal as="p" className="lede">{PERSON.availability} · Hong Kong</Reveal>
        <Reveal className="acts" blur={false}>
          <Magnetic href={CV} className="btn-solid">Download CV <span aria-hidden="true">↓</span></Magnetic>
          <a className="btn-ghost" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          {LINKEDIN && <a className="btn-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>}
        </Reveal>
      </section>
    </>
  );
}

function Case({ slug }) {
  const i = PROJECTS.findIndex(p => p.slug === slug);
  const p = PROJECTS[i];
  const prev = PROJECTS[i - 1], next = PROJECTS[i + 1];
  const media = PROJECT_MEDIA[slug] || {};
  return (
    <article className="wrap case">
      <Reveal as="p" className="crumb" blur={false} y={6}>
        <a href="/#projects">← All projects</a>
      </Reveal>
      <Reveal as="p" className="kicker" y={8}>{p.meta}</Reveal>
      <BlurWords text={p.title} as="h1" delay={0.05} />
      <Reveal as="p" className="lede" delay={0.25}>{p.summary}</Reveal>
      {media.proofBadges && (
        <div className="proof-pills case-pills">
          {media.proofBadges.map(b => <span key={b}>{b}</span>)}
        </div>
      )}
      <Reveal className="facts" delay={0.35} blur={false}>
        {p.facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>
              {Array.isArray(v)
                ? <a href={v[1]} target={v[1].startsWith("http") || v[1].endsWith(".pdf") || v[1].startsWith("/demos/") ? "_blank" : undefined} rel="noreferrer">{v[0]}</a>
                : v}
            </dd>
          </div>
        ))}
      </Reveal>
      {p.stats.length > 0 && (
        <div className={"stats n" + p.stats.length}>
          {p.stats.map((s, j) => (
            <Reveal key={j} className="stat" delay={j * 0.08}>
              <span className="n">
                {s.text ? s.text : <Count n={s.n} d={s.d || 0} pre={s.pre || ""} />}
                <small>{s.u}</small>
              </span>
              <span className="l">{s.l}</span>
            </Reveal>
          ))}
        </div>
      )}

      {media.video && (
        <section id="demo" className="chapter visual-chapter">
          <VideoDeck {...media.video} />
        </section>
      )}

      {media.lab && (
        <section className="chapter visual-chapter">
          <LabRenderer kind={media.lab} />
        </section>
      )}

      {media.gallery && (
        <section className="chapter visual-chapter">
          <MediaGallery items={media.gallery} mode={media.galleryMode} label={media.galleryLabel} />
        </section>
      )}

      {p.sections.map(sec => (
        <section className="chapter" key={sec.h}>
          <Reveal as="h2">{sec.h}</Reveal>
          {sec.p && sec.p.map((t, j) => <Reveal as="p" key={j}>{t}</Reveal>)}
          {sec.viz && p.viz && <Reveal blur={false}><Bars rows={p.viz.rows} cap={p.viz.cap} /></Reveal>}
          {sec.shots && (
            <div className="shots">
              <Reveal as="figure" className="shot">
                <img src="/assets/img/micro-cover.png" alt="Customer app: the monthly price split into personal covers, each explained in one plain sentence" width="440" height="480" loading="lazy" />
                <figcaption>Customer app: fixed monthly budget split into personalized covers</figcaption>
              </Reveal>
              <Reveal as="figure" className="shot">
                <a href={AWARD.certPdf} target="_blank" rel="noreferrer">
                  <img src={AWARD.certImg} alt="HKUST MBA Winner Certificate for The Hong Kong AI Summit 2026" width="440" height="311" loading="lazy" />
                </a>
                <figcaption>HKUST MBA Winner Certificate · Hong Kong AI Summit 2026</figcaption>
              </Reveal>
            </div>
          )}
          {sec.list && (
            <ol className="decisions">
              {sec.list.map(([t, d], j) => (
                <Reveal as="li" key={t} delay={Math.min(j, 3) * 0.04}>
                  <span className="num">{String(j + 1).padStart(2, "0")}</span>
                  <div><strong>{t}</strong><span>{d}</span></div>
                </Reveal>
              ))}
            </ol>
          )}
        </section>
      ))}

      <section className="chapter">
        <Reveal as="h2">Related coursework</Reveal>
        <Reveal className="chips big">{p.courses.map(c => <i key={c}>{COURSES[c]}</i>)}</Reveal>
      </section>

      <nav className="next" aria-label="More projects">
        {prev ? <a href={`/work/${prev.slug}/`}><small>Previous</small>← {prev.title}</a> : <a href="/#projects"><small>Back</small>← All projects</a>}
        {next ? <a className="r" href={`/work/${next.slug}/`}><small>Next</small>{next.title} →</a> : <a className="r" href="/#projects"><small>Back</small>All projects →</a>}
      </nav>
    </article>
  );
}

function NotFound() {
  return (
    <section className="hero wrap">
      <Reveal as="p" className="kicker">404</Reveal>
      <BlurWords text="Page not found" as="h1" />
      <Reveal className="acts" delay={0.3} blur={false}><a className="btn-solid" href="/">Home</a></Reveal>
    </section>
  );
}

export default function App({ id }) {
  const page =
    id === "home" ? <Home /> :
    id === "404" ? <NotFound /> :
    <Case slug={id} />;
  return <Shell>{page}</Shell>;
}
