import { hvacScreenshots, images, moravaScreenshots } from "../content/images";
import { projectIds, technologies } from "../content/projects";
import { copy, site } from "../content/site";
import { DemoGallery } from "./DemoGallery";
import { Media } from "./Media";

const { work } = copy;

export function Projects() {
  return (
    <section id="projects" className="page-section" aria-labelledby="projects-title">
      <h2 id="projects-title">{work.title}</h2>
      <div className="project-grid">
        {projectIds.map((id) => {
          const project = copy.projects.find((entry) => entry.id === id);
          if (!project) throw new Error(`Missing project content for ${id}`);
          const featured = id === "hvac-saas" || id === "velika-morava";
          const links = site.projects[id];
          return (
            <article id={id} key={id} className={featured ? "project featured" : "project"} aria-labelledby={`${id}-title`}>
              <div className="project-main">
                <Media asset={images.projects[id]} label={project.title} kind="project"
                  sizes={featured ? "(max-width: 800px) 90vw, 600px" : "(max-width: 640px) 90vw, 540px"} />
                <div className="project-description">
                  <p className="project-type">{project.type}</p>
                  <h3 id={`${id}-title`}>{project.title}</h3>
                  <p className="subtitle">{project.subtitle}</p>
                  <p>{project.summary}</p>
                  {featured && <ul className="detail-list">{project.details.map((line) => <li key={line}>{line}</li>)}</ul>}
                  <ul className="tech-list">
                    {technologies[id].map((tech) => <li key={tech}>{tech}</li>)}
                  </ul>
                  {id === "hvac-saas" && (
                    <DemoGallery
                      title={project.title}
                      trigger={work.live}
                      sourceHref={links?.source}
                      sourceLabel={work.source}
                      labels={work.gallery}
                      requestDemo={work.requestDemo}
                      requestDemoNote={work.requestDemoNote}
                      screenshots={hvacScreenshots}
                    />
                  )}
                  {id === "velika-morava" && (
                    <DemoGallery
                      title={project.title}
                      trigger={work.live}
                      sourceHref={links?.source}
                      sourceLabel={work.source}
                      labels={work.moravaGallery}
                      requestDemo={work.requestDemo}
                      requestDemoNote={work.requestDemoNote}
                      screenshots={moravaScreenshots}
                    />
                  )}
                  {(links?.demo || (links?.source && !featured)) && (
                    <div className="flex flex-wrap gap-4">
                      {links.demo && <a className="button" href={links.demo} target="_blank" rel="noopener noreferrer">{featured ? work.live : work.link}</a>}
                      {links.source && !featured && <a className="button" href={links.source} target="_blank" rel="noopener noreferrer">{work.source}</a>}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
