import WorkPreview from "./WorkPreview";
import styles from "./Home.module.css";

const Home = () => {
  return (
    <section className={styles.heroSection} id="home" aria-labelledby="home-title">
      <div className={styles.contentWrapper}>
        <div className={styles.leftContent}>
          <div className={styles.availability}>
            <span aria-hidden="true" />
            Open to opportunities · Mumbai, India
          </div>

          <h1 id="home-title" className={styles.heading}>
            I build reliable web products from storefront to system integration.
          </h1>

          <p className={styles.positioning}>
            Full-Stack Developer <span aria-hidden="true">·</span> Laravel, React.js, MySQL{" "}
            <span aria-hidden="true">·</span> E-commerce &amp; API Integrations
          </p>

          <p className={styles.description}>
            I&apos;m Akil Pathan, a Mumbai-based developer experienced in production Laravel commerce,
            internal CRM tools, payment and ERP integrations, and frontend modernization.
          </p>

          <div className={styles.buttons}>
            <a href="#projects" className={styles.primaryButton}>
              View selected work <span aria-hidden="true">↗</span>
            </a>
            <a href="/dev.pdf" className={styles.secondaryButton} download>
              Download Resume
            </a>
          </div>
        </div>

        <div className={styles.rightContent}><WorkPreview /></div>
      </div>
    </section>
  );
};

export default Home;
