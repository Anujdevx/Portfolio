"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const timelineRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Check user preference for reduced motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(motionQuery.matches);
    const handleMotionChange = (e) => setReducedMotion(e.matches);
    motionQuery.addEventListener("change", handleMotionChange);

    // Responsive horizontal check (only on screens wider than 768px)
    const resizeQuery = window.matchMedia("(min-width: 769px)");
    setIsDesktop(resizeQuery.matches);
    const handleResizeChange = (e) => setIsDesktop(e.matches);
    resizeQuery.addEventListener("change", handleResizeChange);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      resizeQuery.removeEventListener("change", handleResizeChange);
    };
  }, []);

  // GSAP ScrollTrigger initialization for horizontal scroll
  useEffect(() => {
    if (!mounted || !isDesktop || reducedMotion) return;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const timeline = timelineRef.current;
    const section = sectionRef.current;

    // Scroll width of the horizontal timeline
    const scrollWidth = timeline.scrollWidth - window.innerWidth;

    const st = gsap.to(timeline, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1.2,
        start: "top top",
        end: () => `+=${scrollWidth + 200}`,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      st.kill();
      // Clean up all ScrollTriggers on unmount
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [isDesktop, reducedMotion, mounted]);

  // Mobile / Reduced Motion layout (standard vertical timeline)
  const renderVerticalTimeline = () => (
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
  );

  return (
    <section id="experience" className={styles.expSection} ref={sectionRef}>
      {mounted && isDesktop && !reducedMotion ? (
        // Premium Horizontal Scrollytelling Timeline
        <div className={styles.pinContainer}>
          <div className={styles.header}>
            <motion.div className={styles.label} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
              Experience
            </motion.div>
            <motion.h2 className={styles.title} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
              Where I&apos;ve contributed.
            </motion.h2>
          </div>

          <div className={styles.scrollWrapper} ref={wrapperRef}>
            <div className={styles.timelineHorizontal} ref={timelineRef}>
              {/* Dynamic Connecting Line */}
              <div className={styles.horizontalLine} />
              
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  className={styles.horizontalEntry}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={styles.horizontalDot} />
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
          </div>
        </div>
      ) : (
        // Standard Vertical Timeline Fallback for Accessibility/Mobile
        <>
          <div className={styles.header}>
            <div className={styles.label}>Experience</div>
            <h2 className={styles.title}>Where I&apos;ve contributed.</h2>
          </div>
          {renderVerticalTimeline()}
        </>
      )}
    </section>
  );
}

