import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { site, projects } from "../content.js";
import Menu from "../components/Menu.jsx";
import Footer from "../components/Footer.jsx";
import PixelImage from "../components/PixelImage.jsx";
import dsScreenImg from "../assets/placeholders/ds-screen.png";
import wavyImg from "../assets/profile.png";

function projectHref(p) {
  return { href: `/work/${p.id}`, external: false };
}

const HOME_EXCLUDE = ["audio-deepfake-detection", "churn-prediction", "mars-rover"];

function ProjectScreen({ p, index }) {
  const { href, external } = projectHref(p);
  const img = p.hero?.src;
  const line = (
    <>
      <span className="hs-imgwrap">
        {img ? (
          <PixelImage className="hs-img" src={img} alt={p.hero?.label || p.title} eager />
        ) : (
          <span className="hs-placeholder">{p.title}</span>
        )}
      </span>
      <span className="hs-line" style={{ color: p.accent }}>
        <span className="hs-cat">{p.category}</span>
        <span className="hs-title">{p.title}</span>
        <span className="hs-year">{p.year && p.year !== "TODO" ? p.year : String(index + 1).padStart(2, "0")}</span>
      </span>
    </>
  );
  const cls = "hs-screen";
  return external ? (
    <a className={cls} href={href} target="_blank" rel="noreferrer" data-cursor="View">{line}</a>
  ) : (
    <Link className={cls} to={href} data-cursor="View">{line}</Link>
  );
}

export default function Home() {
  const fixedNameRef = useRef(null);
  const heroNameRef = useRef(null);

  // Name shrinks smoothly (scale/translate) then a small fixed label fades in.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (fixedNameRef.current) { fixedNameRef.current.style.opacity = "1"; fixedNameRef.current.style.pointerEvents = "auto"; }
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight || 1;
        const t = Math.min(1, Math.max(0, y / (vh * 0.85))); // 0 -> 1 over first screen-ish
        if (heroNameRef.current) {
          heroNameRef.current.style.transform = `scale(${1 - t * 0.35})`;
          heroNameRef.current.style.opacity = String(1 - t * 0.85);
        }
        if (fixedNameRef.current) {
          fixedNameRef.current.style.opacity = t > 0.55 ? String(Math.min(1, (t - 0.55) / 0.3)) : "0";
          fixedNameRef.current.style.pointerEvents = t > 0.7 ? "auto" : "none";
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="home2">
      <Menu />
      <Link ref={undefined} to="/" className="hs-fixed-name" aria-label={`${site.name} — home`}>
        <span ref={fixedNameRef} className="hs-fixed-name-inner">{site.name}</span>
      </Link>

      <section className="hs-intro" id="main">
        <span className="hs-imgwrap" aria-hidden="true">
          <PixelImage className="hs-img" src={wavyImg} alt="" eager />
        </span>
        <h1 ref={heroNameRef} className="hs-name" data-rise>{site.name}</h1>
        <div className="hs-intro-meta">
          <p>{site.roles.join(" + ")}</p>
          <p>{site.location}</p>
        </div>
        <p className="hs-scroll-hint">Scroll ↓</p>
      </section>

      {projects.filter((p) => !HOME_EXCLUDE.includes(p.id)).map((p, i) => <ProjectScreen key={p.id} p={p} index={i} />)}

      <Link className="hs-screen ds-home-screen" to="/data-science" data-cursor="View">
        <span className="hs-imgwrap">
          <PixelImage className="hs-img" src={dsScreenImg} alt="" eager />
        </span>
        <span className="hs-line ds-big-line" style={{ color: "#2EE6A8" }}>
          <span className="hs-cat">ML / AI Projects</span>
          <span className="hs-title">Data Science</span>
          <span className="hs-year">03</span>
        </span>
      </Link>

      <Footer />
    </div>
  );
}
