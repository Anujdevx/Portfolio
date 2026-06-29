"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./styles/Experience.module.css";

const experiences = [
  {
    id: "designwords",
    date: "June 2025 — September 2025",
    role: "Software Engineering Intern",
    company: "Design & Words",
    description: [
      "Delivered full-stack features across the product lifecycle — from API design to frontend implementation. Worked within cross-functional teams to translate product requirements into scalable, maintainable code.",
      "Contributed to architectural discussions and participated in code review processes that strengthened the overall engineering culture.",
    ],
  },
  {
    id: "zedsa",
    date: "December 2024 — May 2025",
    role: "Software Engineering Intern",
    company: "Zedsa Solutions",
    description: [
      "Owned end-to-end integration of core platform features, building RESTful API endpoints and connecting them to dynamic React-based interfaces.",
      "Collaborated with backend and design teams to ensure seamless data flow between services. Took responsibility for debugging production issues and implementing fixes across the full stack.",
    ],
  },
];

const entryVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className={styles.expSection} ref={ref}>
      <div className={styles.header}>
        <motion.div
          className={styles.label}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.div>
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Where I&apos;ve contributed.
        </motion.h2>
      </div>

      <div className={styles.timeline}>
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.id}
            className={styles.entry}
            variants={entryVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            custom={i}
          >
            <div className={styles.node}>
              <div className={styles.dot} />
            </div>

            <div className={styles.entryCard}>
              <div className={styles.entryDate}>{exp.date}</div>
              <h3 className={styles.entryRole}>{exp.role}</h3>
              <div className={styles.entryCompany}>{exp.company}</div>
              <div className={styles.entryDesc}>
                {exp.description.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
