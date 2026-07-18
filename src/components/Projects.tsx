import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__header">
          <p className="eyebrow">Projects</p>
          <h2>Selected work in data engineering</h2>
        </div>
        <div className="projects__grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-card__top">
                <h3>{project.title}</h3>
                {project.link && (
                  <a href={project.link} className="project-card__link" aria-label={`Open ${project.title}`}>
                    ↗
                  </a>
                )}
              </div>
              <p className="project-card__desc">{project.description}</p>
              <ul className="project-card__highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="project-card__stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
