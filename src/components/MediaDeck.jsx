import { useEffect, useState } from "react";

export function Lightbox({ items, index, onClose, onNav }) {
  useEffect(() => {
    if (index === null) return;
    const onKey = e => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav((index + 1) % items.length);
      if (e.key === "ArrowLeft") onNav((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, items.length, onClose, onNav]);

  if (index === null || !items[index]) return null;
  const cur = items[index];
  return (
    <div className="lb-backdrop" role="dialog" aria-modal="true" aria-label={cur.title || cur.caption} onClick={onClose}>
      <div className="lb-shell" onClick={e => e.stopPropagation()}>
        <div className="lb-top">
          <div className="lb-meta">
            <span className="lb-count">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
            <strong>{cur.title}</strong>
          </div>
          <div className="lb-controls">
            {items.length > 1 && (
              <>
                <button type="button" className="lb-btn" onClick={() => onNav((index - 1 + items.length) % items.length)} aria-label="Previous slide">←</button>
                <button type="button" className="lb-btn" onClick={() => onNav((index + 1) % items.length)} aria-label="Next slide">→</button>
              </>
            )}
            <button type="button" className="lb-btn lb-close" onClick={onClose} aria-label="Close fullscreen view">✕</button>
          </div>
        </div>
        <div className="lb-stage">
          <img src={cur.src} alt={cur.alt || cur.title} className={cur.lightBg ? "light-surface" : ""} />
        </div>
        {cur.caption && <p className="lb-cap">{cur.caption}</p>}
      </div>
    </div>
  );
}

export function MediaGallery({ items, mode = "tabbed", label = "Interface walkthrough" }) {
  const [active, setActive] = useState(0);
  const [lbIndex, setLbIndex] = useState(null);

  if (!items || items.length === 0) return null;
  const current = items[active] || items[0];

  if (mode === "tabbed") {
    return (
      <div className="deck-frame">
        <div className="deck-bar">
          <div className="deck-dots" aria-hidden="true"><i /><i /><i /></div>
          <span className="deck-label">{label}</span>
          <button type="button" className="deck-expand" onClick={() => setLbIndex(active)}>
            Fullscreen ⤢
          </button>
        </div>
        <div className="deck-tabs" role="tablist" aria-label={label}>
          {items.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={idx === active}
              className={`deck-tab${idx === active ? " is-active" : ""}`}
              onClick={() => setActive(idx)}
            >
              <span>{String(idx + 1).padStart(2, "0")}</span>
              {item.title}
            </button>
          ))}
        </div>
        <div className="deck-stage" onClick={() => setLbIndex(active)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && setLbIndex(active)}>
          <img
            src={current.src}
            alt={current.alt || current.title}
            className={`${current.portrait ? "is-portrait" : ""}${current.lightBg ? " light-surface" : ""}`}
            loading="lazy"
          />
          <span className="stage-hint">Click to expand full screen</span>
        </div>
        <div className="deck-foot">
          <p>{current.caption}</p>
          <span className="deck-idx">{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        </div>
        <Lightbox items={items} index={lbIndex} onClose={() => setLbIndex(null)} onNav={setLbIndex} />
      </div>
    );
  }

  return (
    <>
      <div className="proof-grid">
        {items.map((item, idx) => (
          <figure className="proof-card" key={item.title}>
            <button type="button" className="proof-img-btn" onClick={() => setLbIndex(idx)} aria-label={`Expand ${item.title}`}>
              <img src={item.src} alt={item.alt || item.title} className={item.lightBg ? "light-surface" : ""} loading="lazy" />
              <span className="proof-zoom">⤢</span>
            </button>
            <figcaption>
              <strong>{item.title}</strong>
              <span>{item.caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <Lightbox items={items} index={lbIndex} onClose={() => setLbIndex(null)} onNav={setLbIndex} />
    </>
  );
}

export function VideoDeck({ src, poster, youtubeId, youtubeUrl, title, duration, caption, videos }) {
  const list = videos && videos.length > 0
    ? videos
    : [{ src, poster, youtubeId, youtubeUrl, title, duration, caption, tab: title }];
  const [idx, setIdx] = useState(0);
  const cur = list[idx] || list[0];

  return (
    <div className="video-deck">
      <div className="deck-bar">
        <div className="deck-dots" aria-hidden="true"><i /><i /><i /></div>
        <span className="deck-label">{cur.title}</span>
        {cur.duration && <span className="video-dur">{cur.duration}</span>}
        {cur.youtubeUrl && (
          <a className="deck-expand" href={cur.youtubeUrl} target="_blank" rel="noreferrer">
            YouTube ↗
          </a>
        )}
      </div>
      {list.length > 1 && (
        <div className="deck-tabs" role="tablist" aria-label="Video switcher">
          {list.map((v, i) => (
            <button
              key={v.tab || v.title}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`deck-tab${i === idx ? " is-active" : ""}`}
              onClick={() => setIdx(i)}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {v.tab || v.title}
            </button>
          ))}
        </div>
      )}
      <div className="video-wrap">
        {cur.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${cur.youtubeId}?rel=0`}
            title={cur.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <video key={cur.src} controls preload="metadata" poster={cur.poster} playsInline>
            <source src={cur.src} type="video/mp4" />
          </video>
        )}
      </div>
      {cur.caption && <div className="deck-foot"><p>{cur.caption}</p></div>}
    </div>
  );
}
