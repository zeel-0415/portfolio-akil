import { useEffect, useState } from "react";
import styles from "./Navbar.module.css";

const navigation = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Architecture Lab", href: "#architecture" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

type Theme = "light" | "dark";

const getSystemTheme = (): Theme =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    let savedTheme: string | null = null;
    try { savedTheme = window.localStorage.getItem("portfolio-theme"); } catch { /* Storage may be blocked. */ }
    const manualTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;

    if (manualTheme) document.documentElement.dataset.theme = manualTheme;
    setTheme(manualTheme ?? getSystemTheme());

    const syncSystemTheme = () => {
      if (!document.documentElement.dataset.theme) setTheme(getSystemTheme());
    };

    media.addEventListener("change", syncSystemTheme);
    return () => media.removeEventListener("change", syncSystemTheme);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = ["home", ...navigation.map((item) => item.href.slice(1))]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -68%", threshold: [0, 0.25, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    const additions = new MutationObserver(() => {
      navigation.forEach(({ href }) => {
        const section = document.getElementById(href.slice(1));
        if (section && !sections.includes(section)) { sections.push(section); observer.observe(section); }
      });
    });
    additions.observe(document.getElementById("main-content") ?? document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); additions.disconnect(); };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const toggleTheme = () => {
    const nextTheme: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    try { window.localStorage.setItem("portfolio-theme", nextTheme); } catch { /* Theme still works for this visit. */ }
    setTheme(nextTheme);
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`} aria-label="Primary navigation">
      <div className={styles.container}>
        <a
          className={styles.logo}
          href="#home"
          aria-label="Akil.dev — Akil Pathan home"
          onClick={() => {
            setActiveSection("home");
            setIsOpen(false);
          }}
        >
          Akil<span>.dev</span>
        </a>

        <div className={styles.navGroup}>
          <ul id="primary-menu" className={`${styles.navLinks} ${isOpen ? styles.open : ""}`}>
            {navigation.map((item) => {
              const section = item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    className={styles.link}
                    href={item.href}
                    aria-current={activeSection === section ? "page" : undefined}
                    onClick={() => {
                      setActiveSection(section);
                      setIsOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a className={styles.resumeLink} href="/dev.pdf" download onClick={() => setIsOpen(false)}>
                Resume
              </a>
            </li>
          </ul>

          <button
            className={styles.themeToggle}
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            {theme === "light" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15.2A9 9 0 0 1 8.8 3 9 9 0 1 0 21 15.2Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            )}
          </button>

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
