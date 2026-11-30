import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./Home.module.css";

const HeroScene = lazy(() => import("./HeroScene"));

const StaticHeroVisual = () => (
  <div className={styles.staticVisual} aria-hidden="true">
    <span className={styles.staticCore}>AP</span>
    <span className={`${styles.orbitNode} ${styles.nodeOne}`} />
    <span className={`${styles.orbitNode} ${styles.nodeTwo}`} />
    <span className={`${styles.orbitNode} ${styles.nodeThree}`} />
  </div>
);

const Home = () => {
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateScene = () => {
      const nav = navigator as Navigator & { deviceMemory?: number };
      const hasCapacity = (nav.deviceMemory ?? 8) > 4 && (navigator.hardwareConcurrency ?? 8) > 4;
      setShowScene(!motionQuery.matches && window.innerWidth >= 900 && hasCapacity);
    };

    updateScene();
    motionQuery.addEventListener("change", updateScene);
    window.addEventListener("resize", updateScene);

    return () => {
      motionQuery.removeEventListener("change", updateScene);
      window.removeEventListener("resize", updateScene);
    };
  }, []);

  return (
    <section className={styles.heroSection} id="home" aria-labelledby="home-title">
      <div className={styles.contentWrapper}>
        <div className={styles.leftContent}>
          <motion.div
            className={styles.availability}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span aria-hidden="true" />
            Open to opportunities · Mumbai, India
          </motion.div>

          <motion.h1
            id="home-title"
            className={styles.heading}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06 }}
          >
            I build reliable web products from storefront to system integration.
          </motion.h1>

          <motion.p
            className={styles.positioning}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
          >
            Full-Stack Developer <span aria-hidden="true">|</span> Laravel, React.js, MySQL{" "}
            <span aria-hidden="true">|</span> E-commerce &amp; API Integrations
          </motion.p>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.55 }}
          >
            I&apos;m Akil Pathan, a Mumbai-based developer experienced in production Laravel commerce,
            internal CRM tools, payment and ERP integrations, and frontend modernization.
          </motion.p>

          <motion.div
            className={styles.buttons}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <a
              href="#projects"
              className={styles.primaryButton}
            >
              View selected work
              <span aria-hidden="true">↘</span>
            </a>

            <a
              href="/dev.pdf"
              className={styles.secondaryButton}
              download
            >
              Download Résumé
            </a>
          </motion.div>
        </div>

        <motion.div
          className={styles.rightContent}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.18 }}
        >
          {showScene ? (
            <Suspense fallback={<StaticHeroVisual />}>
              <HeroScene />
            </Suspense>
          ) : (
            <StaticHeroVisual />
          )}
          <div className={styles.visualCaption}>
            <span>01</span>
            <p>Interfaces connected to dependable business systems.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
