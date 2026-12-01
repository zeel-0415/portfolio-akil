import styles from "./About.module.css";

const About = () => {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.content}>
        <div
          className={styles.imageWrapper}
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
        </div>

        <div
          className={styles.textContent}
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
        </div>
      </div>
    </section>
  );
};

export default About;
