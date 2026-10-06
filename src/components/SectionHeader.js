"use client";

import { motion } from "framer-motion";
import styles from "./styles/SectionHeader.module.css";

const reveal = (delay) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

// Wrap the word(s) to emphasise in <em> inside `children`; they render in the serif italic.
export default function SectionHeader({ index, label, sub, children }) {
  return (
    <header className={styles.header}>
      <motion.p className={styles.eyebrow} {...reveal(0)}>
        <span className={styles.index}>{index}</span>
        {label}
      </motion.p>
      <motion.h2 className={styles.title} {...reveal(0.08)}>
        {children}
      </motion.h2>
      {sub && (
        <motion.p className={styles.sub} {...reveal(0.16)}>
          {sub}
        </motion.p>
      )}
    </header>
  );
}
