import { Contact } from "../components/Contact";
import { Media } from "../components/Media";
import { Projects } from "../components/Projects";
import { ThemeToggle } from "../components/ThemeToggle";
import { images } from "../content/images";
import { copy } from "../content/site";

const { hero, nav, skills, footer } = copy;

async function Copyright() {
  "use cache";
  return <small>© {new Date().getFullYear()} {hero.name}</small>;
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">{nav.skip}</a>
      <header id="top" className="site-header">
        <div className="container-shell header-inner">
          <a href="#top" className="brand" aria-label={`${hero.name} · ${nav.home}`}>
            {hero.name}
          </a>
          <nav className="header-nav">
            <a href="#projects">{nav.work}</a>
            <a href="#velika-morava">{nav.store}</a>
            <a href="#skills">{nav.skills}</a>
            <a className="header-contact" href="#contact">{nav.contact}</a>
          </nav>
          <ThemeToggle light={nav.light} dark={nav.dark} />
        </div>
      </header>
      <main id="main" tabIndex={-1} className="container-shell">
        <section className="hero" aria-labelledby="hero-title">
          <Media asset={images.portrait} label="JJ" kind="portrait" sizes="(max-width: 760px) 104px, 340px" />
          <div className="hero-copy">
            <p className="hero-role">{hero.role}</p>
            <h1 id="hero-title">{hero.name}</h1>
            <p className="hero-meta">{hero.experience} <span aria-hidden="true">·</span> {hero.location}</p>
            <p className="hero-intro">{hero.intro}</p>
            <div className="hero-actions">
              <a className="button" href="#projects">{hero.primary} <span aria-hidden="true">↓</span></a>
              <a className="button button-download" href="/CV.pdf" download="Jovan-Jovanovic-CV.pdf">Download CV <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </section>
        <Projects />
        <section id="skills" className="page-section" aria-labelledby="skills-title">
          <h2 id="skills-title">{skills.title}</h2>
          <div className="skills-list">
            {skills.groups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <div>
                  <p>{group.technologies}</p>
                  {group.description && <p className="stack-note">{group.description}</p>}
                </div>
              </div>
            ))}
            <div>
              <h3>{skills.languagesTitle}</h3>
              <ul className="list-disc pl-5">
                {skills.languages.map(({ name, level }) => (
                  <li key={name}><strong>{name}</strong> — {level}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="container-shell flex flex-wrap items-center justify-between gap-x-6">
          <Copyright />
          <a className="action-link" href="#top">{footer.top} <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
