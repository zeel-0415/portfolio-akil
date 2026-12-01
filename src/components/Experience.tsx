import { experience } from "../data/experience";
import styles from "./Experience.module.css";

const Experience = () => {
  return (
    <section id="experience" className={styles.experience} aria-labelledby="experience-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Professional journey</span>
          <h2 id="experience-title">Production experience, newest first.</h2>
          <p>
            Full-stack delivery across live commerce, internal tools, integrations and responsive web applications.
          </p>
        </div>

        <ol className={styles.timeline}>
          {experience.map((entry) => (
            <li
              key={`${entry.company}-${entry.startDate}`}
              className={styles.entry}
            >
              <div className={styles.meta}>
                <time dateTime={`${entry.startDate}/${entry.endDate}`}>{entry.dateLabel}</time>
                <span>{entry.location}</span>
              </div>

              <article className={styles.card}>
                <div >
                  <div>
                    <span className={styles.employmentType}>{entry.employmentType}</span>
                    <h3>{entry.title}</h3>
                    {entry.focus ? <p className={styles.focus}>{entry.focus}</p> : null}
                    <p className={styles.company}>{entry.company}</p>
                  </div>
                </div>

                <ul className={styles.highlights}>
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div className={styles.technologies} aria-label="Technologies used">
                  {entry.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
