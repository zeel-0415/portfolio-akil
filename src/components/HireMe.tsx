import { Link } from "react-scroll";
import styles from "./HireMe.module.css";

const HireMe = () => {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <h2>Available for Full-Time and Remote Roles</h2>
        <p>I build scalable products across front-end, back-end, and AI integrations.</p>
        <Link to="contact" smooth duration={600} offset={-70} className={styles.cta}>
          Contact Me
        </Link>
      </div>
    </section>
  );
};

export default HireMe;
