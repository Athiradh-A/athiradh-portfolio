import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [12, 24, 48, 96];

/**
 * Scroll-scrubbed pixel mosaic: as the image travels through the viewport
 * (0% = entering at bottom, 100% = leaving at top) the canvas mosaic
 * sharpens 12 -> 24 -> 48 -> 96 blocks across, then the real image.
 * Progress is tied to scroll position, not time.
 */
export default function PixelImage({ src, alt, className = "", eager = false }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current, canvas = canvasRef.current, img = imgRef.current;
    if (!wrap || !canvas || !img) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      canvas.style.display = "none";
      img.style.opacity = "1";
      return;
    }

    let lastStep = -1;
    let progress = 0;

    const draw = (p) => {
      progress = p;
      if (!img.naturalWidth) return;
      if (p >= 0.98) {
        canvas.style.display = "none";
        img.style.opacity = "1";
        lastStep = 99;
        return;
      }
      const stepIdx = p < 0.3 ? 0 : p < 0.55 ? 1 : p < 0.8 ? 2 : 3;
      if (stepIdx === lastStep) return;
      lastStep = stepIdx;
      const blocks = STEPS[stepIdx];
      const ctx = canvas.getContext("2d");
      canvas.width = blocks;
      canvas.height = Math.max(1, Math.round((blocks * img.naturalHeight) / img.naturalWidth));
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.style.display = "block";
      canvas.style.opacity = "1";
      img.style.opacity = "0";
    };

    const st = ScrollTrigger.create({
      trigger: wrap,
      start: "top bottom",
      end: "top 15%",
      scrub: true,
      onUpdate: (self) => draw(self.progress),
      onRefresh: (self) => draw(self.progress || 0),
    });

    const onLoad = () => draw(progress);
    if (img.complete && img.naturalWidth) draw(0);
    else img.addEventListener("load", onLoad, { once: true });

    return () => {
      st.kill();
      img.removeEventListener("load", onLoad);
    };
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
