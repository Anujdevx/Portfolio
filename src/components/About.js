"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Magnetic from "@/components/Magnetic";
import SectionHeader from "@/components/SectionHeader";
import { spotlight } from "@/components/spotlight";
import styles from "./styles/About.module.css";

const facts = [
  { label: "Education", value: "B.Tech, Computer Science", note: "UPES Dehradun · Expected 2027" },
  { label: "Certified", value: "AWS Solutions Architect", note: "Associate · Aug 2026" },
  { label: "Leadership", value: "Webmaster, IEEE CIS Chapter", note: "Taught Git & GitHub to 100+ students" },
  { label: "Building now", value: "NEXUS & Gauntlet", note: "Go · FastAPI · Next.js", live: true },
];

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.container}>
        <div className={styles.textContent}>
          <SectionHeader index="01" label="About">
            Driven by curiosity, defined by <em>results</em>.
          </SectionHeader>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className={styles.description}>
              I am a full stack developer who prioritizes user requirements and is quick at learning new things as per
              the needs of the project. I thrive in environments where I can build scalable systems, craft beautiful
              user interfaces, and solve complex problems with modern technologies.
            </p>
            <p className={styles.description}>
              Lately that means event-driven backends in Go and Python, from a disaster-response digital twin to a
              sandboxed code-grading platform, with the React and Next.js interfaces on top. My aim is always a
              seamless, high-performance experience that truly resonates with users.
            </p>

            <ul className={styles.facts}>
              {facts.map((f) => (
                <li key={f.label} className={`${styles.fact} spot`} onMouseMove={spotlight}>
                  <span className={styles.factLabel}>
                    {f.live && <span className={styles.liveDot} />}
                    {f.label}
                  </span>
                  <span className={styles.factValue}>{f.value}</span>
                  <span className={styles.factNote}>{f.note}</span>
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <Magnetic>
                <a href="/resume/Anuj_Resume.pdf" download className={styles.resumeBtn}>
                  Download Resume
                  <span aria-hidden="true">↓</span>
                </a>
              </Magnetic>
            </div>
          </motion.div>
        </div>

        <motion.div
          className={styles.imageContent}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.imageFrame}>
            <div className={styles.imageWrapper}>
              <Image
                src="/projects/myphoto.png"
                alt="Portrait of Anuj Gandhi"
                fill
                sizes="(max-width: 992px) 80vw, 440px"
                style={{ objectFit: "cover" }}
              />
              <div className={styles.imageOverlay} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
