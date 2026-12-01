import { useEffect, useState } from "react";
import styles from "./ScrollToTop.module.css";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 420);
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  return (
    <>
      {visible ? (
        <button
          onClick={scrollToTop}
          title="Back to top"
          aria-label="Scroll to top"
          className={styles.scrollTop}
        >
          <span aria-hidden="true">↑</span><span>Top</span>
        </button>
      ) : null}
    </>
  );
};

export default ScrollToTop;
