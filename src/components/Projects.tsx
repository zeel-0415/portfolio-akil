import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import styles from "./Projects.module.css";
import { projects } from "../data/projects";

type GithubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  fork: boolean;
  stargazers_count: number;
};

const getCategory = (tech: string) => {
  const t = tech.toLowerCase();
  if (t.includes("tensorflow") || t.includes("ai") || t.includes("flask")) return "AI/ML";
  if (t.includes("spring") || t.includes("php")) return "Backend";
  return "Full Stack";
};

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = React.useState("All");
  const [extraRepos, setExtraRepos] = React.useState<GithubRepo[]>([]);
  const [repoFetchFailed, setRepoFetchFailed] = React.useState(false);
  const username = (import.meta.env.VITE_GITHUB_USERNAME || "zeel-0415").trim();

  const filters = ["All", "Full Stack", "AI/ML", "Backend"];
  const visibleProjects = projects.filter((p) => {
    if (activeFilter === "All") return true;
    return getCategory(p.tech) === activeFilter;
  });

  const liveCount = projects.filter((p) => p.demo !== "#").length;

  React.useEffect(() => {
    const controller = new AbortController();
    const existingRepoNames = new Set(
      projects.map((p) => {
        const parts = p.github.split("/");
        return parts[parts.length - 1].replace(".git", "").toLowerCase();
      })
    );

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch repositories");
        return res.json();
      })
      .then((data: GithubRepo[]) => {
        const next = data
          .filter((repo) => !repo.fork && !existingRepoNames.has(repo.name.toLowerCase()))
          .slice(0, 3);
        setExtraRepos(next);
      })
      .catch((err: Error) => {
        if (err.name !== "AbortError") setRepoFetchFailed(true);
      });

    return () => controller.abort();
  }, [username]);

  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.header}>
        <h2 className={styles.title}>Featured Projects</h2>
        <p className={styles.subtitle}>
          Built for real users with production-focused architecture, secure APIs, and clean UI execution.
        </p>
        <div className={styles.statsBar}>
          <span>{projects.length} Total Projects</span>
          <span>{liveCount} Live Demos</span>
          <span>Multi-Stack Delivery</span>
        </div>
        <div className={styles.filters}>
          {filters.map((filter) => (
            <button
              key={filter}
              className={`${styles.filterButton} ${activeFilter === filter ? styles.filterActive : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {visibleProjects.map((p, i) => {
          const category = getCategory(p.tech);
          const stackTags = p.tech.split(",").map((t) => t.trim());

          return (
          <motion.div
            key={p.title}
            className={styles.card}
            whileHover={{ y: -6 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
          >
            <div className={styles.cardMedia}>
              <img src={p.image} className={styles.image} alt={`${p.title} screenshot`} loading="lazy" />
              <span className={styles.category}>{category}</span>
              <span className={styles.projectIndex}>#{String(i + 1).padStart(2, "0")}</span>
            </div>

            <div className={styles.content}>
              <div className={styles.cardTop}>
                <h3>{p.title}</h3>
                <span className={p.demo !== "#" ? styles.liveBadge : styles.codeBadge}>
                  {p.demo !== "#" ? "Live" : "Code"}
                </span>
              </div>
              <p className={styles.tagline}>{p.tagline}</p>

              <div className={styles.stackList}>
                {stackTags.map((tag) => (
                  <span key={`${p.title}-${tag}`} className={styles.stackTag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className={styles.links}>
                <a href={p.github} target="_blank" rel="noreferrer">
                  <FaGithub /> Code
                </a>

                {p.demo !== "#" && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt /> Live
                  </a>
                )}
              </div>
            </div>
          </motion.div>
          );
        })}
      </div>

      {extraRepos.length > 0 ? (
        <div className={styles.moreFromGithub}>
          <h3>More From GitHub</h3>
          <div className={styles.repoGrid}>
            {extraRepos.map((repo) => (
              <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className={styles.repoCard}>
                <strong>{repo.name}</strong>
                <p>{repo.description || "Repository available on GitHub."}</p>
                <small>
                  {repo.language || "Code"} | {repo.stargazers_count} stars
                </small>
              </a>
            ))}
          </div>
        </div>
      ) : null}

      <p className={styles.githubCta}>
        {repoFetchFailed
          ? "For more projects, check my GitHub profile."
          : "For more projects, check my GitHub profile for latest repositories."}{" "}
        <a href={`https://github.com/${username}`} target="_blank" rel="noreferrer">
          github.com/{username}
        </a>
      </p>
    </section>
  );
};

export default Projects;
