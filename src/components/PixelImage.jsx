import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [12, 24, 48, 96];

/**
 * Signature effect: image appears as a coarse pixel mosaic (canvas,
 * imageSmoothingEnabled = false, enlarging in steps), then sharpens
 * to the real image. Runs once per image when it enters the viewport.
 */
export default function PixelImage({ src, alt, className = "", eager = false }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current, img = imgRef.current;
    if (!wrap || !canvas || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.style.display = "none";
      img.style.opacity = "1";
      return;
    }

    let played = false;
    const play = () => {
      if (played || !img.naturalWidth) return;
      played = true;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = false;
      const tl = gsap.timeline();
      STEPS.forEach((blocks, i) => {
        tl.call(() => {
          canvas.width = blocks;
          canvas.height = Math.max(1, Math.round((blocks * img.naturalHeight) / img.naturalWidth));
          ctx.imageSmoothingEnabled = false;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.style.display = "block";
          canvas.style.opacity = "1";
          img.style.opacity = "0";
        });
        tl.to({}, { duration: i === STEPS.length - 1 ? 0.08 : 0.16 });
      });
      tl.call(() => {
        canvas.style.display = "none";
        img.style.opacity = "1";
      });
      tl.to({}, { duration: 0.05 });
    };

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: "top 92%",
      once: true,
      onEnter: play,
    });

    if (img.complete && img.naturalWidth) {
      // already in view on load
      const r = wrap.getBoundingClientRect();
      if (r.top < window.innerHeight) play();
    } else {
      img.addEventListener("load", play, { once: true });
    }
    return () => { st.kill(); };
  }, [src]);

  return (
    <span ref={wrapRef} className={`pixelwrap ${className}`}>
      <img
        ref={imgRef}
        className="pixelimg"
        src={src}
        alt={alt || ""}
        loading={eager ? "eager" : "lazy"}
        draggable="false"
      />
      <canvas ref={canvasRef} className="pixelcanvas" aria-hidden="true" />
    </span>
  );
}
