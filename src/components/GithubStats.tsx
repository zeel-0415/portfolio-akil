import { useEffect, useMemo, useState } from "react";
import styles from "./GithubStats.module.css";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
};

const GithubStats = () => {
  const [hasError, setHasError] = useState(false);
  const [statsSourceIndex, setStatsSourceIndex] = useState(0);
  const [langsSourceIndex, setLangsSourceIndex] = useState(0);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [repoError, setRepoError] = useState("");
  const username = useMemo(
    () => (import.meta.env.VITE_GITHUB_USERNAME || "zeel-0415").trim(),
    []
  );

  const encodedUser = encodeURIComponent(username);

  const statsSources = [
    `https://github-readme-stats.vercel.app/api?username=${encodedUser}&show_icons=true&hide_border=true&theme=transparent&title_color=39d0ff&text_color=c9d8f0&icon_color=68f2d5&ring_color=39d0ff&cache_seconds=86400`,
    `https://github-readme-stats-git-masterrstaa-rickstaa.vercel.app/api?username=${encodedUser}&show_icons=true&hide_border=true&theme=transparent&title_color=39d0ff&text_color=c9d8f0&icon_color=68f2d5&ring_color=39d0ff&cache_seconds=86400`,
  ];

  const langsSources = [
    `https://github-readme-stats.vercel.app/api/top-langs/?username=${encodedUser}&layout=compact&hide_border=true&theme=transparent&title_color=39d0ff&text_color=c9d8f0&cache_seconds=86400`,
    `https://github-readme-stats-git-masterrstaa-rickstaa.vercel.app/api/top-langs/?username=${encodedUser}&layout=compact&hide_border=true&theme=transparent&title_color=39d0ff&text_color=c9d8f0&cache_seconds=86400`,
  ];

  const statsCard = statsSources[statsSourceIndex];
  const langCard = langsSources[langsSourceIndex];

  useEffect(() => {
    let mounted = true;

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`)
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API request failed");
        return res.json();
      })
      .then((data: Repo[]) => {
        if (!mounted) return;
        setRepos(data);
      })
      .catch(() => {
        if (!mounted) return;
        setRepoError("Unable to load recent repositories right now.");
      });

    return () => {
      mounted = false;
    };
  }, [encodedUser]);

  return (
    <section id="github" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>GitHub Activity</h2>
        <p className={styles.subtitle}>
          Real-time public profile stats for <span>@{username}</span>
        </p>

        {hasError ? (
          <p className={styles.error}>
            Unable to load GitHub cards right now. Check profile directly:
            {" "}
            <a href={`https://github.com/${encodedUser}`} target="_blank" rel="noreferrer">
              github.com/{username}
            </a>
          </p>
        ) : (
          <div className={styles.grid}>
            <article className={styles.card}>
              <img
                alt={`${username} GitHub stats`}
                src={statsCard}
                loading="lazy"
                decoding="async"
                onError={() => {
                  if (statsSourceIndex < statsSources.length - 1) {
                    setStatsSourceIndex((prev) => prev + 1);
                  } else {
                    setHasError(true);
                  }
                }}
              />
            </article>

            <article className={styles.card}>
              <img
                alt={`${username} top languages`}
                src={langCard}
                loading="lazy"
                decoding="async"
                onError={() => {
                  if (langsSourceIndex < langsSources.length - 1) {
                    setLangsSourceIndex((prev) => prev + 1);
                  } else {
                    setHasError(true);
                  }
                }}
              />
            </article>
          </div>
        )}

        <div className={styles.repoBox}>
          <h3>Recently Updated Repositories</h3>
          {repoError ? (
            <p className={styles.repoError}>{repoError}</p>
          ) : (
            repos.length > 0 ? (
              <ul className={styles.repoList}>
                {repos.map((repo) => (
                  <li key={repo.id}>
                    <a href={repo.html_url} target="_blank" rel="noreferrer">
                      <span>{repo.name}</span>
                      <small>
                        {repo.language || "Code"} | {repo.stargazers_count} stars
                      </small>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.repoError}>No repositories available to display right now.</p>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default GithubStats;
