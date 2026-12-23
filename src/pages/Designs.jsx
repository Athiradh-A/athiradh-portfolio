import { Link } from "react-router-dom";
import SiteNav from "../components/SiteNav.jsx";

export default function Designs() {
  return (
    <div className="page" data-node-id="5:4">
      <div className="page-inner">
        <header className="site-header">
          <Link className="brand" to="/">Athiradh A</Link>
          <SiteNav />
        </header>

        <main>
          <h1 className="page-title" data-node-id="19:257">Portfolio</h1>
          <div className="designs-layout">
            <div className="designs-buttons">
              <Link className="outline-btn" to="/brand-identity" data-node-id="53:21">Brand identity</Link>
              <Link className="outline-btn" to="/prints" data-node-id="53:22">Prints i made</Link>
            </div>
            <p className="designs-copy" data-node-id="29:258">
              My work focuses on posters and visual design, where I’ve built a strong foundation in typography and composition. I’ve also
              completed a brand identity project and am now expanding into more branding work. Currently, I’m exploring video editing to bring
              motion into my designs.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
