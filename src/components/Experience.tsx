import { motion } from "framer-motion";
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
          {experience.map((entry, index) => (
            <motion.li
              key={`${entry.company}-${entry.startDate}`}
              className={`${styles.entry} ${entry.featured ? styles.featured : ""}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: Math.min(index * 0.08, 0.16) }}
            >
              <div className={styles.marker} aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>

              <article className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <span className={styles.employmentType}>{entry.employmentType}</span>
                    <h3>{entry.title}</h3>
                    {entry.focus ? <p className={styles.focus}>{entry.focus}</p> : null}
                    <p className={styles.company}>{entry.company}</p>
                  </div>
                  <div className={styles.meta}>
                    <time dateTime={`${entry.startDate}/${entry.endDate}`}>{entry.dateLabel}</time>
                    <span>{entry.location}</span>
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
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
