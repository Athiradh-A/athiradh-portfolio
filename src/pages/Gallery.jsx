import { Link } from "react-router-dom";
import SiteNav from "../components/SiteNav.jsx";

import imgFrame4 from "../assets/gallery/4eb84268c0952c9d.png";
import imgFrame19 from "../assets/gallery/0b7d55b869249cee.png";
import imgFrame20 from "../assets/gallery/60f6f54848ebe6f8.png";
import imgTop from "../assets/gallery/2cae99b1fc30ac3d.png";
import imgFrame13 from "../assets/gallery/29e90c1e058b86a4.png";
import imgFrame14 from "../assets/gallery/ada96b242408543a.png";
import imgFrame15 from "../assets/gallery/395bc46eadf6fff0.png";
import imgFrame17 from "../assets/gallery/d2cc7c998229d7f0.png";
import imgFrame5 from "../assets/gallery/41531231a8d83301.png";
import imgFrame6 from "../assets/gallery/42ca86666fe11025.png";
import imgFrame7 from "../assets/gallery/ff17ef541d60acb5.png";
import imgFrame8 from "../assets/gallery/9285574e76b51b88.png";
import imgFrame16 from "../assets/gallery/34f46d8a508c3f74.png";
import imgFrame9 from "../assets/gallery/10251cb88efcf25c.png";
import imgFrame11 from "../assets/gallery/5c88d0e605cb94d4.png";
import imgFrame18 from "../assets/gallery/a5a318d56f636215.png";

const photos = [
  { src: imgFrame4,  cls: "g g1",  alt: "Street photo 1" },
  { src: imgFrame19, cls: "g g2",  alt: "Street photo 2" },
  { src: imgFrame20, cls: "g g3",  alt: "Street photo 3" },
  { src: imgTop,     cls: "g g4",  alt: "Street photo 4" },
  { src: imgFrame13, cls: "g g5",  alt: "Street photo 5" },
  { src: imgFrame14, cls: "g g6",  alt: "Street photo 6" },
  { src: imgFrame15, cls: "g g7",  alt: "Street photo 7" },
  { src: imgFrame17, cls: "g g8",  alt: "Street photo 8" },
  { src: imgFrame5,  cls: "g g9",  alt: "Street photo 9" },
  { src: imgFrame6,  cls: "g g10", alt: "Street photo 10" },
  { src: imgFrame7,  cls: "g g11", alt: "Street photo 11" },
  { src: imgFrame8,  cls: "g g12", alt: "Street photo 12" },
  { src: imgFrame16, cls: "g g13", alt: "Street photo 13" },
  { src: imgFrame9,  cls: "g g14", alt: "Street photo 14" },
  { src: imgFrame11, cls: "g g15", alt: "Street photo 15" },
  { src: imgFrame18, cls: "g g16", alt: "Street photo 16" },
];

export default function Gallery() {
  return (
    <div className="page page-dark gallery-page" data-node-id="95:321">
      <div className="page-inner gallery-inner">
        <header className="site-header">
          <Link className="brand" to="/">Athiradh A</Link>
          <SiteNav />
        </header>
        <div className="gallery-topline">
          <Link className="back-link" to="/photographs">← Back to Photographs</Link>
        </div>
        <main className="gallery-canvas" data-node-id="95:303" aria-label="Photo gallery collage">
          {photos.map((p) => (
            <div key={p.cls} className={p.cls}>
              <img src={p.src} alt={p.alt} loading="lazy" />
            </div>
          ))}
        </main>
      </div>
    </div>
  );
}
