import { lazy, Suspense, useEffect, useState } from "react";
import styles from "./Home.module.css";

const HeroScene = lazy(() => import("./HeroScene"));

const StaticHeroVisual = () => (
  <div className={styles.staticVisual} data-testid="hero-static-visual" aria-hidden="true">
    <img src="/hero-knot.svg" width="520" height="520" alt="" />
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
              View selected work
            </a>
            <a href="/dev.pdf" className={styles.secondaryButton} download>
              Download Resume
            </a>
          </div>
        </div>

        <figure className={styles.rightContent}>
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
        </figure>
      </div>
    </section>
  );
};

export default Home;
