import { Link } from "react-router-dom";
import SiteNav from "../components/SiteNav.jsx";

export default function Prints() {
  return (
    <div className="page" data-node-id="34:303">
      <div className="page-inner">
        <header className="site-header">
          <Link className="brand" to="/">Athiradh A</Link>
          <SiteNav />
        </header>
        <main className="content-page">
          <Link className="back-link" to="/portfolio">← Back to Portfolio</Link>
          <h1 className="page-title">Prints</h1>
          <p className="content-card">
            Poster and print designs. Export the print frames from the Figma “Prints” page and drop them into <code>src/assets/prints/</code> to
            publish the real gallery.
          </p>
          <div className="placeholder-grid" aria-label="Print placeholders">
            {Array.from({ length: 8 }).map((_, i) => (
              <div className="placeholder-tile" key={i}>Print {i + 1}</div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
