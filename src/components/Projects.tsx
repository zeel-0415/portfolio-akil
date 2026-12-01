import { useMemo, useState } from "react";
import { FaGithub, FaGlobe } from "react-icons/fa6";
import { projects } from "../data/projects";
import type { ProjectCategory } from "../data/projects";
import styles from "./Projects.module.css";

type ProjectFilter = "All" | ProjectCategory;

const filters: ProjectFilter[] = ["All", "Professional", "Full Stack", "AI / ML"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === "All" || project.category === activeFilter),
    [activeFilter],
  );

  return (
    <section id="projects" className={styles.projects} aria-labelledby="projects-title">
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>Selected work</span>
            <h2 id="projects-title">Case studies, not just screenshots.</h2>
          </div>
          <p>
            A focused selection of production work, internal systems and independent projects, presented without
            confidential implementation details.
          </p>
        </div>

        <div className={styles.filters} aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`${styles.filterButton} ${activeFilter === filter ? styles.filterActive : ""}`}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visibleProjects.map((project, index) => (
            <article
              key={project.slug}
              className={styles.card}
            >
              <div className={styles.media}>
                <div className={styles.browserBar}><span aria-hidden="true">● ● ●</span><span>{project.liveUrl ? new URL(project.liveUrl).hostname : project.title}</span><span aria-hidden="true">↗</span></div>
                <a href={project.liveUrl ?? project.github ?? project.image} target="_blank" rel="noreferrer" className={styles.previewLink} aria-label={"Open " + project.title}>
                <img
                  src={project.image}
                  width="1600"
                  height="900"
                  className={styles.image}
                  alt={project.imageAlt}
                  loading={index < 2 && activeFilter === "All" ? "eager" : "lazy"}
                  decoding="async"
                />
                <span className={styles.previewAction}>{project.liveUrl ? "Explore live website ↗" : "Explore project ↗"}</span>
                </a>
                <div className={styles.mediaTopline}>
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                {project.confidential ? (
                  <span className={styles.confidential}>Public login preview · internal data stays private</span>
                ) : null}
              </div>

              <div className={styles.content}>
                <div className={styles.titleRow}>
                  <p>{project.context}</p>
                  <h3>{project.title}</h3>
                </div>

                <dl className={styles.caseStudy}>
                  <div>
                    <dt>Problem</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div>
                    <dt>Approach</dt>
                    <dd>{project.approach}</dd>
                  </div>
                  <div>
                    <dt>Outcome</dt>
                    <dd>{project.outcome}</dd>
                  </div>
                </dl>

                <ul className={styles.stack} aria-label={`${project.title} technologies`}>
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>

                {project.liveUrl || project.github ? (
                  <div className={styles.links}>
                    {project.liveUrl ? (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        <FaGlobe aria-hidden="true" />
                        Visit live website
                      </a>
                    ) : null}
                    {project.github ? (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        <FaGithub aria-hidden="true" />
                        View repository
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
