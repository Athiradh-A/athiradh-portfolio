import { Link, Navigate, useParams } from "react-router-dom";
import { projects, site } from "../content.js";
import Menu from "../components/Menu.jsx";
import BackButton from "../components/BackButton.jsx";
import Footer from "../components/Footer.jsx";

const gridClass = (i) => ["gp-wide", "gp-square", "gp-portrait", "gp-full", "gp-portrait", "gp-square"][i % 6];
// Content order (galleryImgs) -> original Figma collage block classes
const PHOTO_CLASSES = ["g4", "g10", "g8", "g1", "g2", "g3", "g5", "g6", "g7", "g9", "g11", "g12", "g13", "g14", "g15", "g16"];

export default function ProjectPage() {
  const { id } = useParams();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) return <Navigate to="/work" replace />;
  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const gridImages = [...(Array.isArray(p.images) ? p.images : [])];

  return (
    <div className={`projpage ${p.id === "photographs" ? "projpage-photos" : ""}`}>
      <Menu />
      <BackButton fallback="/" />
      <main id="main" className="projpage-main">
        <header className="pp-head">
          <h1 data-rise>{p.title}</h1>
          <div className="pp-byline">
            <span>{site.name}</span>
            {p.year && p.year !== "TODO" && <span>{p.year}</span>}
            {p.status && p.status !== "TODO" && <span>{p.status}</span>}
          </div>
        </header>

        {p.id !== "photographs" && p.id !== "oye-runner" && p.hero?.src && (
          <figure className="pp-hero">
            <img className="pp-hero-img" src={p.hero.src} alt={p.hero.label || p.title} />
          </figure>
        )}

        <section className="pp-intro">
          <p className="pp-intro-text">{p.intro}</p>
          <dl className="pp-meta">
            {p.meta?.industry && p.meta.industry !== "TODO" && <div><dt>Industry</dt><dd>{p.meta.industry}</dd></div>}
            <div><dt>Category</dt><dd>{p.meta?.category && p.meta.category !== "TODO" ? p.meta.category : p.category}</dd></div>
            {p.meta?.workspace && p.meta.workspace !== "TODO" && <div><dt>Workspace</dt><dd>{p.meta.workspace}</dd></div>}
          </dl>
        </section>

        {p.details?.length > 0 && (
          <ul className="pp-details">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
        )}
        {p.metrics?.length > 0 && (
          <div className="pp-metrics">
            {p.metrics.map(([v, l]) => <div key={l}><strong>{v}</strong><span>{l}</span></div>)}
          </div>
        )}
        {p.links?.length > 0 && (
          <p className="pp-links">
            {p.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
            ))}
          </p>
        )}

        {p.id === "photographs" ? (
          <section className="photos-collage" aria-label="Photographs collage">
            {gridImages.map((img, i) => (
              <figure key={i} className={`g ${PHOTO_CLASSES[i] || ""}`}>
                <img src={img.src} alt={img.label || `Photographs ${i + 1}`} loading="lazy" />
              </figure>
            ))}
          </section>
        ) : gridImages.length > 0 && (
          <section
            className={p.id === "oye-runner" ? "pp-stack" : p.id === "prints" ? "pp-grid pp-two-col" : "pp-grid"}
            aria-label={`${p.title} images`}
          >
            {gridImages.map((img, i) => (
              <figure
                key={i}
                className={`gp-item ${p.id === "oye-runner" ? "gp-169" : p.id === "prints" ? "gp-43" : gridClass(i)}`}
              >
                <img src={img.src} alt={img.label || `${p.title} image ${i + 1}`} loading="lazy" />
              </figure>
            ))}
          </section>
        )}

        <Link className="pp-next" to={`/work/${next.id}`} data-cursor="View">
          <span>Next project</span>
          <strong>{next.title}</strong>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
