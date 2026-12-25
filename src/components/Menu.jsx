import { useCallback, useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { site } from "../content.js";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Archive", to: "/archive" },
  { label: "Contact", to: "/contact" },
];

export default function Menu() {
  const { pathname } = useLocation();
  const showSocials = pathname === "/" || pathname === "/contact";
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const overlayRef = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    btnRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent("menu:toggle", { detail: { open: true } }));
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const overlay = overlayRef.current;
    const focusables = () =>
      overlay ? Array.from(overlay.querySelectorAll("a[href], button")) : [];
    focusables()[0]?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") {
        const items = focusables();
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.dispatchEvent(new CustomEvent("menu:toggle", { detail: { open: false } }));
      document.documentElement.style.overflow = prevOverflow;
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <button ref={btnRef} type="button" className="menu-btn" aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => (open ? close() : setOpen(true))}>
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <div id="site-menu" ref={overlayRef} className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site menu">
          <nav className="menu-links" aria-label="Primary">
            {NAV.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)}>{l.label}</NavLink>
            ))}
          </nav>
          {showSocials && (
          <div className="menu-socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
            ))}
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
          )}
        </div>
      )}
    </>
  );
}
