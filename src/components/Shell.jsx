import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Cursor from "./Cursor.jsx";
import { projects, site } from "../content.js";

gsap.registerPlugin(ScrollTrigger);
let lenis = null;

function initRise() {
  const els = document.querySelectorAll("[data-rise]:not([data-rise-obs])");
  if (!els.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    els.forEach((el) => el.classList.add("risen"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("risen"); io.unobserve(e.target); } });
  }, { threshold: 0.15, rootMargin: "0px 0px -5% 0px" });
  els.forEach((el) => { el.dataset.riseObs = "1"; io.observe(el); });
  // Fallback: clip-path can prevent IO from ever firing — reveal anything in view on a timer/scroll.
  let tries = 0;
  const check = () => {
    let pending = false;
    els.forEach((el) => {
      if (el.classList.contains("risen")) return;
      pending = true;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) el.classList.add("risen");
    });
    if (!pending || ++tries > 40) clearInterval(timer);
  };
  const timer = setInterval(check, 350);
  window.addEventListener("scroll", check, { passive: true });
  setTimeout(() => window.removeEventListener("scroll", check), 15000);
}

export default function Shell() {
  const location = useLocation();
  const wipeRef = useRef(null);
  const firstRef = useRef(true);

  // Lenis smooth scroll (skipped for reduced motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { initRise(); return; }
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const onMenu = (e) => { if (e.detail?.open) lenis.stop(); else lenis.start(); };
    window.addEventListener("menu:toggle", onMenu);
    initRise();
    return () => {
      window.removeEventListener("menu:toggle", onMenu);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Route change: scroll top + quick wipe + re-init heading reveals
  useEffect(() => {
    if (!firstRef.current) sessionStorage.setItem("spa-nav", "1");
    const staticTitles = { "/": null, "/work": "Work", "/about": "About", "/archive": "Archive", "/contact": "Contact", "/data-science": "Data Science" };
    const proj = location.pathname.startsWith("/work/") ? projects.find((p) => `/work/${p.id}` === location.pathname) : null;
    document.title = proj ? `${proj.title} — ${site.name}` : staticTitles[location.pathname] ? `${staticTitles[location.pathname]} — ${site.name}` : `${site.name} — Portfolio`;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    initRise();
    ScrollTrigger.refresh();
    const wipe = wipeRef.current;
    if (wipe && !firstRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.timeline()
        .set(wipe, { display: "block", yPercent: 100 })
        .to(wipe, { yPercent: 0, duration: 0.28, ease: "power4.out" })
        .to({}, { duration: 0.05 })
        .to(wipe, { yPercent: -100, duration: 0.32, ease: "power4.inOut" })
        .set(wipe, { display: "none" });
    }
    firstRef.current = false;
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Cursor />
      <div ref={wipeRef} className="page-wipe" aria-hidden="true" />
      <Outlet />
    </>
  );
}
