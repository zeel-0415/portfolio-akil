import styles from "./Footer.module.css";

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <p>© {new Date().getFullYear()} Akil Pathan. Built with React and TypeScript.</p>
      <nav aria-label="Social links">
        <a href="https://github.com/zeel-0415" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com/in/akil-pathan0415" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="mailto:mulaniakil154@gmail.com">Email</a>
      </nav>
    </div>
  </footer>
);

export default Footer;
