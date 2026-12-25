import { Link } from "react-router-dom";
import { copy, projects, researchExplorations } from "../content.js";
import PixelImage from "../components/PixelImage.jsx";
import Menu from "../components/Menu.jsx";
import BackButton from "../components/BackButton.jsx";
import Footer from "../components/Footer.jsx";

const DS_IDS = ["audio-deepfake-detection", "churn-prediction", "mars-rover"];
const dsProjects = DS_IDS.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

function DSScreen({ p, index }) {
  return (
    <Link className="hs-screen" to={`/work/${p.id}`} data-cursor="View">
      <span className="hs-imgwrap">
        {p.hero?.src ? (
          <PixelImage className="hs-img" src={p.hero.src} alt={p.hero.label || p.title} />
        ) : (
          <span className="hs-placeholder">{p.title}</span>
        )}
      </span>
      <span className="hs-line" style={{ color: p.accent }}>
        <span className="hs-cat">{p.category}</span>
        <span className="hs-title">{p.title}</span>
        <span className="hs-year">{p.year && p.year !== "TODO" ? p.year : String(index + 1).padStart(2, "0")}</span>
      </span>
    </Link>
  );
}

export default function DataScience() {
  return (
    <div className="home2 ds-page">
      <Menu />
      <BackButton fallback="/" />
      <section className="hs-intro" id="main">
        <h1 className="hs-name" data-rise>Data Science</h1>
        <div className="hs-intro-meta">
          <p>{copy.dataScienceIntro}</p>
        </div>
      </section>

      {dsProjects.map((p, i) => <DSScreen key={p.id} p={p} index={i} />)}

      <section className="ds-research-block">
        <h2 data-rise>Research explorations</h2>
        <p className="ds2-note">Topics explored — listed as research areas, not completed projects.</p>
        <div className="ds2-research">
          {researchExplorations.map(([t, d]) => (
            <div className="ds2-research-row" key={t}>
              <strong>{t}</strong>
              <span>{d}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
