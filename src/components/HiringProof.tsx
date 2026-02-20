import { motion } from "framer-motion";
import styles from "./HiringProof.module.css";

const cards = [
  {
    title: "Execution",
    metric: "End-to-end delivery",
    points: ["Frontend + backend ownership", "API integration + deployment", "Real product constraints handling"],
  },
  {
    title: "Engineering Quality",
    metric: "Production mindset",
    points: ["Performance-focused UI decisions", "Maintainable component architecture", "Clean implementation under deadlines"],
  },
  {
    title: "Business Impact",
    metric: "User-centric output",
    points: ["Projects built for real use-cases", "Fast feature shipping loop", "Prioritization by outcome, not noise"],
  },
];

const HiringProof = () => {
  return (
    <section id="proof" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <h2>Why Teams Hire Me</h2>
          <p>
            I do not just build screens. I design reliable systems, ship fast, and keep product quality high.
          </p>
        </div>

        <div className={styles.grid}>
          {cards.map((card, i) => (
            <motion.article
              key={card.title}
              className={styles.card}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ rotateX: 4, rotateY: -5, y: -4 }}
            >
              <span className={styles.kicker}>{card.title}</span>
              <h3>{card.metric}</h3>
              <ul>
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HiringProof;
