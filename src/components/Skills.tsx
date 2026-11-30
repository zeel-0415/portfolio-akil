import { motion } from "framer-motion";
import { skillGroups } from "../data/skills";
import styles from "./Skills.module.css";

const Skills = () => (
  <section id="skills" className={styles.skills} aria-labelledby="skills-title">
    <div className={styles.container}>
      <div className={styles.heading}>
        <span className={styles.eyebrow}>Technical toolkit</span>
        <h2 id="skills-title">Skills grounded in shipped work.</h2>
        <p>
          Primary strengths are emphasized. Familiar and project-based tools are labelled so the portfolio stays
          honest about depth.
        </p>
      </div>

      <div className={styles.grid}>
        {skillGroups.map((group, groupIndex) => (
          <motion.article
            key={group.title}
            className={`${styles.group} ${group.title === "Integrations & DevOps" ? styles.wide : ""}`}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: Math.min(groupIndex * 0.06, 0.18) }}
          >
            <div className={styles.groupHeader}>
              <span className={styles.index}>{String(groupIndex + 1).padStart(2, "0")}</span>
              <div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>
            </div>

            <ul className={styles.skillList}>
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className={`${styles.skill} ${skill.primary ? styles.primary : ""}`}
                >
                  <span>{skill.name}</span>
                  {skill.primary ? <small>Primary</small> : null}
                  {skill.qualifier ? <small>{skill.qualifier}</small> : null}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
