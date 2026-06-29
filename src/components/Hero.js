"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import styles from "./styles/Hero.module.css";


export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="home" className={styles.hero} ref={ref}>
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

        {/* Title */}
        <h1 className={styles.heroTitle}>
          I build digital
          <br />
          experiences that{" "}
          <span className={styles.gradientText}>perform.</span>
        </h1>

        {/* Subtitle */}
        <p className={styles.heroSub}>
          Full-stack engineer crafting high-performance web applications,
          brand platforms, and scalable systems — from concept to deployment.
        </p>

        {/* CTAs */}
        <div className={styles.heroCtas}>
          <a href="#projects" className={styles.ctaPrimary}>
            View My Work
            <span className={styles.ctaArrow}>→</span>
          </a>
          <a href="#contact" className={styles.ctaSecondary}>
            Get In Touch
          </a>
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
