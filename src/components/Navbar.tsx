import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const navigation = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Architecture Lab", href: "#architecture" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`} aria-label="Primary navigation">
      <div className={styles.container}>
        <a className={styles.logo} href="#home" aria-label="Akil.dev — Akil Pathan home" onClick={() => setIsOpen(false)}>
          Akil<span>.dev</span>
        </a>

        <div className={styles.navGroup}>
          <ul id="primary-menu" className={`${styles.navLinks} ${isOpen ? styles.open : ""}`}>
            {navigation.map((item) => (
              <li key={item.href}>
                <a className={styles.link} href={item.href} onClick={() => setIsOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a className={styles.resumeLink} href="/dev.pdf" download onClick={() => setIsOpen(false)}>
                Résumé <span aria-hidden="true">↓</span>
              </a>
            </li>
          </ul>

          <button
            className={styles.menuToggle}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="primary-menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
