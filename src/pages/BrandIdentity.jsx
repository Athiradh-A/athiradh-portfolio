import { Link } from "react-router-dom";
import SiteNav from "../components/SiteNav.jsx";

export default function BrandIdentity() {
  return (
    <div className="page" data-node-id="34:285">
      <div className="page-inner">
        <header className="site-header">
          <Link className="brand" to="/">Athiradh A</Link>
          <SiteNav />
        </header>
        <main className="content-page">
          <Link className="back-link" to="/portfolio">← Back to Portfolio</Link>
          <h1 className="page-title">Brand Identity</h1>
          <p className="content-card" data-node-id="44:53">
            A complete brand identity project for OYE RUNNER, a fitness-focused community initiative—featuring logo design, color, typography,
            and applications built around energy, movement, and transformation.
          </p>
          <p className="muted-note">
            The Figma file contains the full OYE RUNNER presentation sequence on this page. To publish it faithfully, export those presentation
            images from Figma and place them in <code>src/assets/brand/</code>; I can wire them into this page next.
          </p>
          <div className="placeholder-grid" aria-label="Brand presentation placeholders">
            {Array.from({ length: 6 }).map((_, i) => (
              <div className="placeholder-tile" key={i}>Presentation slide {i + 1}</div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
