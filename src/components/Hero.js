"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useInView } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import styles from "./styles/Hero.module.css";

// three.js + react-three-fiber are the heaviest thing on the page. Load them after the
// first paint instead of in the initial bundle.
const ParticleMatrix = dynamic(() => import("@/components/ParticleMatrix"), { ssr: false });

const phrases = ["perform.", "scale.", "engage."];
// The typed word sits in a box as wide as the longest phrase, so the headline never
// re-wraps (and the page never jumps) while the text grows and shrinks.
const longest = phrases.reduce((a, b) => (b.length > a.length ? b : a));

// Numbers come from the NEXUS and Gauntlet write-ups (see Projects.js).
const stats = [
  { value: "10", label: "Go microservices on one event bus", from: "NEXUS" },
  { value: "167k", label: "junction road graph, routed in ~30 ms", from: "NEXUS" },
  { value: "<1s", label: "from an SOS to an ambulance assigned", from: "NEXUS" },
  { value: "4", label: "languages graded in single-use sandboxes", from: "Gauntlet" },
];

export default function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref);

  const [showMatrix, setShowMatrix] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShowMatrix(true), 600);
    return () => clearTimeout(t);
  }, []);

  // Typewriter: type a phrase, hold, delete it, move to the next. Paused while off-screen.
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (reduced || !inView) return;

    const holding = !reverse && subIndex === phrases[index].length + 1;
    const timeout = setTimeout(
      () => {
        if (holding) {
          setReverse(true);
        } else if (reverse && subIndex === 0) {
          setReverse(false);
          setIndex((prev) => (prev + 1) % phrases.length);
        } else {
          setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }
      },
      holding ? 2200 : reverse ? 60 : 120
    );
    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index, reduced, inView]);

  const text = reduced ? phrases[0] : phrases[index].substring(0, subIndex);

  return (
    <section id="home" className={styles.hero} ref={ref}>
      {showMatrix && <ParticleMatrix />}

      <div className={styles.heroBg} aria-hidden="true">
        <div className={styles.glowOrb1} />
        <div className={styles.glowOrb2} />
        <div className={styles.glowOrb3} />
      </div>

      <motion.div
        className={styles.heroContent}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Available for new projects
        </div>

        {/* The typewriter text changes constantly, so screen readers get a static label instead. */}
        <h1 className={styles.heroTitle} aria-label="I build digital experiences that perform, scale and engage.">
          <span aria-hidden="true">
            I build digital
            <br />
            experiences that{" "}
            <span className={styles.typeBox}>
              <span className={styles.typeSizer}>
                <em className={styles.gradientText}>{longest}</em>
                <span className={styles.cursor}>|</span>
              </span>
              <span>
                <em className={styles.gradientText}>{text}</em>
                <span className={`${styles.cursor} ${styles.cursorBlink}`}>|</span>
              </span>
            </span>
          </span>
        </h1>

        <p className={styles.heroSub}>
          Full-stack engineer building event-driven backends in Go, Python and Java, and fast, polished
          interfaces in React and Next.js. From concept to deployment.
        </p>

        <div className={styles.heroCtas}>
          <Magnetic>
            <a href="#projects" className={styles.ctaPrimary}>
              View My Work
              <span className={styles.ctaArrow}>→</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#contact" className={styles.ctaSecondary}>
              Get In Touch
            </a>
          </Magnetic>
        </div>
      </motion.div>

      <ul className={styles.stats}>
        {stats.map((s, i) => (
          <motion.li
            key={s.label}
            className={styles.stat}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.statValue}>{s.value}</span>
            <span className={styles.statLabel}>{s.label}</span>
            <span className={styles.statFrom}>{s.from}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
