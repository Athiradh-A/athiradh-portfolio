import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../content.js";
import Menu from "../components/Menu.jsx";
import BackButton from "../components/BackButton.jsx";
import Footer from "../components/Footer.jsx";

export default function Work() {
  const [preview, setPreview] = useState(null);
  const wrapRef = useRef(null);
  const previewRef = useRef(null);

  const onMove = (e) => {
    const el = previewRef.current;
    if (!el || !wrapRef.current) return;
    const r = wrapRef.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.transform = `translate(${x + 24}px, ${y - 90}px) rotate(-2deg)`;
  };

  return (
    <div className="work-page">
      <Menu />
      <BackButton fallback="/" />
      <main ref={wrapRef} id="main" className="work-main" onMouseMove={onMove} onMouseLeave={() => setPreview(null)}>
        <h1 className="work-h1" data-rise>Work</h1>
        <ol className="work-list">
          {projects.map((p) => (
            <li key={p.id}>
              <Link
                className="work-row"
                to={`/work/${p.id}`}
                data-cursor="View"
                onMouseEnter={() => setPreview({ src: p.hero?.src, label: p.title })}
              >
                <span className="work-row-title">{p.title}</span>
                <span className="work-row-cat">{p.category}</span>
                <span className="work-row-year">{p.year && p.year !== "TODO" ? p.year : p.num}</span>
              </Link>
            </li>
          ))}
        </ol>
        {preview?.src && (
          <div ref={previewRef} className="work-preview" aria-hidden="true">
            <img src={preview.src} alt="" />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
