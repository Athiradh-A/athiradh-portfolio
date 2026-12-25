import { Link } from "react-router-dom";
import { site } from "../content.js";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Archive", to: "/archive" },
  { label: "Contact", to: "/contact" },
  { label: "Data Science", to: "/data-science" },
];

/** Contact info (email + socials) only rendered when `contact` is true
 *  (Home and Contact pages). All other pages get Nav + name only. */
export default function Footer({ contact = false }) {
  return (
    <footer className="site-footer">
      {contact && <a className="footer-email" href={`mailto:${site.email}`}>{site.email}</a>}
      <div className="footer-cols">
        {contact && (
          <nav aria-label="Social">
            <h2>Social</h2>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">/{s.label}</a>
            ))}
          </nav>
        )}
        <nav aria-label="Footer">
          <h2>Nav</h2>
          {NAV.map((l) => <Link key={l.to} to={l.to}>/{l.label}</Link>)}
        </nav>
      </div>
      <p className="footer-name" aria-hidden="true">{site.name}</p>
    </footer>
  );
}
