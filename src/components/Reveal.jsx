import { useEffect, useRef } from "react";

/** Fades/rises children into view on scroll (inspired by Framer-style reveals). */
export default function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }),
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Image that drifts slightly as it scrolls through the viewport (parallax). */
export function ParallaxImg({ src, alt, className = "" }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      const wrap = wrapRef.current, img = imgRef.current;
      if (!wrap || !img) return;
      const r = wrap.getBoundingClientRect();
      const progress = (window.innerHeight - r.top) / (window.innerHeight + r.height); // 0..1
      const shift = (progress - 0.5) * -24; // px
      img.style.transform = `translateY(${shift}px) scale(1.12)`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={wrapRef} className={`parallax ${className}`}>
      <img ref={imgRef} src={src} alt={alt} loading="lazy" />
    </div>
  );
}
