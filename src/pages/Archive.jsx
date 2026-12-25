import { useCallback, useEffect, useState } from "react";
import { projects } from "../content.js";
import Menu from "../components/Menu.jsx";
import BackButton from "../components/BackButton.jsx";
import Footer from "../components/Footer.jsx";

const images = projects.flatMap((p) =>
  (Array.isArray(p.images) ? p.images : []).map((img, i) => ({
    src: img.src,
    label: img.label || `${p.title} ${i + 1}`,
    project: p.title,
  }))
);

const ratioClass = (i) => ["ar-wide", "ar-square", "ar-portrait", "ar-tall", "ar-square", "ar-wide"][i % 6];

export default function Archive() {
  const [idx, setIdx] = useState(null);

  const close = useCallback(() => setIdx(null), []);
  const step = useCallback((d) => setIdx((v) => (v == null ? v : (v + d + images.length) % images.length)), []);

  useEffect(() => {
    if (idx == null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [idx, close, step]);

  return (
    <div className="archive-page">
      <Menu />
      <BackButton fallback="/" />
      <main id="main" className="archive-main">
        <h1 className="archive-h1" data-rise>Archive</h1>
        <div className="archive-grid">
          {images.map((img, i) => (
            <button
              key={`${img.label}-${i}`}
              type="button"
              className={`ar-item ${ratioClass(i)}`}
              onClick={() => setIdx(i)}
              aria-label={`Enlarge ${img.label}`}
            >
              <img src={img.src} alt={img.label} loading="lazy" />
            </button>
          ))}
        </div>
      </main>
      <Footer />

      {idx != null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={images[idx].label} onClick={close}>
          <button type="button" className="lb-close" onClick={close} aria-label="Close" autoFocus>Close</button>
          <button type="button" className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous">←</button>
          <img className="lb-img" src={images[idx].src} alt={images[idx].label} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next">→</button>
        </div>
      )}
    </div>
  );
}
