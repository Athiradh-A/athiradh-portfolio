import { Link } from "react-router-dom";
import SiteNav from "../components/SiteNav.jsx";

export default function Photographs() {
  return (
    <div className="page page-dark" data-node-id="5:6">
      <div className="page-inner">
        <header className="site-header">
          <Link className="brand" to="/">Athiradh A</Link>
          <SiteNav />
        </header>

        <main>
          <h1 className="page-title" data-node-id="41:20">Photographs</h1>
          <p className="photo-copy" data-node-id="41:25">
            Photography was something I genuinely enjoyed—just me and my Sony DSC-S930 point-and-shoot, out against the world. It didn’t offer
            the best resolution, but that was never the point. What made it special was its ability to capture moments that now feel distant,
            yet somehow preserved through the texture and charm of an earlier time. Unfortunately, the camera eventually gave out, and with it,
            my time shooting the streets had to pause—for now.
          </p>

          <div className="photo-bottom">
            <p data-node-id="41:26">Here are some street images i took on the camera before its unfortunate passing - </p>
            <Link className="pill-btn outline-light" to="/gallery" data-node-id="41:36">go to library </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
