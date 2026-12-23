import { copy, site } from "../content.js";
import Menu from "../components/Menu.jsx";
import Footer from "../components/Footer.jsx";

export default function Contact() {
  return (
    <div className="contact-page">
      <Menu />
      <main id="main" className="contact-main">
        <h1 className="contact-h1" data-rise>Contact</h1>
        <p className="contact-lead">{copy.contactLead}</p>
        <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>
        <nav className="contact-socials" aria-label="Social">
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer">/{s.label}</a>
          ))}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
