import { motion } from "framer-motion";
import styles from "./About.module.css";

const About = () => {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.content}>
        <motion.div
          className={styles.imageWrapper}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className={styles.portraitFrame}>
            <img
              src="/IMG91911.jpg"
              width="848"
              height="1264"
              loading="lazy"
              className={styles.image}
              alt="Akil Pathan"
            />
          </div>
          <div className={styles.imageLabel}>
            <span>Mumbai, India</span>
            <strong>Full-Stack Developer</strong>
          </div>
        </motion.div>

        <motion.div
          className={styles.textContent}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <span className={styles.eyebrow}>About</span>
          <h2 id="about-title" className={styles.title}>
            Practical engineering across the full application lifecycle.
          </h2>
          <p className={styles.description}>
            I&apos;m a B.Sc. Computer Science graduate with hands-on experience maintaining a live Laravel
            e-commerce platform, building an internal CRM, integrating payment, ERP, shipping and analytics
            systems, and resolving production issues.
          </p>
          <p className={styles.description}>
            My work sits where frontend experience meets backend reliability: responsive interfaces, business
            workflows, REST APIs, webhooks, database-backed features and technical SEO.
          </p>

          <dl className={styles.details}>
            <div>
              <dt>Education</dt>
              <dd>B.Sc. Computer Science, University of Mumbai · 2025</dd>
            </div>
            <div>
              <dt>Current focus</dt>
              <dd>Laravel, React.js, MySQL and API integrations</dd>
            </div>
            <div>
              <dt>Beyond work</dt>
              <dd>ISRO Bharatiya Antariksh Hackathon 2026 participant</dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
