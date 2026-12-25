import { copy, experience, site, skills } from "../content.js";
import Menu from "../components/Menu.jsx";
import BackButton from "../components/BackButton.jsx";
import Footer from "../components/Footer.jsx";

export default function About() {
  return (
    <div className="about-page">
      <Menu />
      <BackButton fallback="/" />
      <main id="main" className="about-main">
        <figure className="about-portrait">
          <img src={site.portrait} alt={`${site.name} — portrait`} />
        </figure>
        <h1 className="about-name" data-rise>{site.name}</h1>
        <p className="about-statement" data-rise>{copy.shortAbout}</p>
        <p className="about-bio">{copy.heroBio}</p>
        <p className="about-bio">{copy.portfolioIntro}</p>

        <section className="about-tools">
          <h2>Tools</h2>
          <div className="about-tool-cols">
            <div>
              <h3>Design</h3>
              <ul>{skills.design.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
            <div>
              <h3>Data Science</h3>
              <ul>{skills.dataScience.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>

        {experience.some((e) => e.dates !== "TODO") && (
          <section className="about-exp">
            <h2>Experience</h2>
            {experience.map((e, i) => (
              <div className="about-exp-row" key={i}>
                <span>{e.dates}</span>
                <span>{e.role}</span>
                <span>{e.company}</span>
              </div>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
