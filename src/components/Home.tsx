import { lazy, Suspense, useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./Home.module.css";

const HeroScene = lazy(() => import("./HeroScene"));

const StaticHeroVisual = () => (
  <div className={styles.staticVisual} data-testid="hero-static-visual" aria-hidden="true">
    <svg viewBox="0 0 520 520">
      <path d="M156 188c-47 30-50 101-5 136 41 33 99 11 130-42 35-60 84-91 122-64 39 27 22 94-20 119-45 27-93-5-119-58-27-55-62-107-108-91Z" />
      <path d="M164 335c45 27 93-5 119-58 27-55 62-107 108-91 47 30 50 101 5 136-41 33-99 11-130-42-35-60-84-91-122-64-39 27-22 94 20 119Z" />
    </svg>
  </div>
);

const reveal = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3, ease: "easeOut" as const },
};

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
          <motion.div className={styles.availability} {...reveal}>
            <span aria-hidden="true" />
            Open to opportunities · Mumbai, India
          </motion.div>

          <motion.h1 id="home-title" className={styles.heading} {...reveal} transition={{ ...reveal.transition, delay: 0.04 }}>
            I build reliable web products from storefront to system integration.
          </motion.h1>

          <motion.p className={styles.positioning} {...reveal} transition={{ ...reveal.transition, delay: 0.08 }}>
            Full-Stack Developer <span aria-hidden="true">·</span> Laravel, React.js, MySQL{" "}
            <span aria-hidden="true">·</span> E-commerce &amp; API Integrations
          </motion.p>

          <motion.p className={styles.description} {...reveal} transition={{ ...reveal.transition, delay: 0.12 }}>
            I&apos;m Akil Pathan, a Mumbai-based developer experienced in production Laravel commerce,
            internal CRM tools, payment and ERP integrations, and frontend modernization.
          </motion.p>

          <motion.div className={styles.buttons} {...reveal} transition={{ ...reveal.transition, delay: 0.16 }}>
            <a href="#projects" className={styles.primaryButton}>
              View selected work
            </a>
            <a href="/dev.pdf" className={styles.secondaryButton} download>
              Download Resume
            </a>
          </motion.div>
        </div>

        <motion.figure className={styles.rightContent} {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
          <div className={styles.sceneFrame}>
            {showScene ? (
              <Suspense fallback={<StaticHeroVisual />}>
                <HeroScene />
              </Suspense>
            ) : (
              <StaticHeroVisual />
            )}
          </div>
          <figcaption className={styles.visualCaption}>Interfaces connected to dependable business systems.</figcaption>
        </motion.figure>
      </div>
    </section>
  );
};

export default Home;
