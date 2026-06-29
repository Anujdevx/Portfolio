"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import ParticleMatrix from "@/components/ParticleMatrix";
import Magnetic from "@/components/Magnetic";
import styles from "./styles/Hero.module.css";

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Typewriter effect state
  const phrases = ["perform.", "scale.", "engage."];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !reverse) {
      // Pause at the end of word before deleting
      const timeout = setTimeout(() => setReverse(true), 2200);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      // Move to next word when current word is completely deleted
      setReverse(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 60 : 120);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  useEffect(() => {
    setText(phrases[index].substring(0, subIndex));
  }, [subIndex, index]);

  return (
    <section id="home" className={styles.hero} ref={ref}>
      {/* 3D Particle Matrix background */}
      <ParticleMatrix />

      {/* Background orbs */}
      <div className={styles.heroBg} aria-hidden="true">
        <div className={styles.glowOrb1} />
        <div className={styles.glowOrb2} />
        <div className={styles.glowOrb3} />
      </div>

      <motion.div
        className={styles.heroContent}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Badge */}
        <motion.div
          className={styles.badge}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <span className={styles.badgeDot} />
          Available for new projects
        </motion.div>

        {/* Title with typewriter */}
        <h1 className={styles.heroTitle}>
          I build digital
          <br />
          experiences that{" "}
          <span className={styles.gradientText}>{text}</span>
          <span className={styles.cursor}>|</span>
        </h1>

        {/* Subtitle */}
        <p className={styles.heroSub}>
          Full-stack engineer crafting high-performance web applications,
          brand platforms, and scalable systems — from concept to deployment.
        </p>

        {/* Magnetic CTAs */}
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

      {/* Scroll indicator */}
      <div className={styles.scrollDown}>
        <span>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}

