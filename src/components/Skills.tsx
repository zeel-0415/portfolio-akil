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
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className={styles.group}
          >
            <div className={styles.groupHeader}>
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
                  {skill.qualifier ? <small>{skill.qualifier}</small> : null}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
