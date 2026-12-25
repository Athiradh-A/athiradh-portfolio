import { copy, site } from "../content.js";
import Menu from "../components/Menu.jsx";
import BackButton from "../components/BackButton.jsx";
import Footer from "../components/Footer.jsx";
import contactBg from "../assets/contact-bg.png";

export default function Contact() {
  return (
    <div className="contact-page">
      <img className="contact-bg" src={contactBg} alt="" aria-hidden="true" />
      <Menu />
      <BackButton fallback="/" />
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
      <Footer contact />
    </div>
  );
}
