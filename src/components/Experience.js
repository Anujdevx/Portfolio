"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { spotlight } from "@/components/spotlight";
import useMedia from "@/components/useMedia";
import styles from "./styles/Experience.module.css";

// Newest first. Bullets and skills follow the resume.
const experiences = [
  {
    id: "xebia",
    date: "June 2026 — August 2026",
    duration: "8 weeks",
    role: "Software Engineering Intern",
    company: "Xebia",
    points: [
      "Developed a microservices-based exam platform, integrating a Next.js frontend with FastAPI backend services via a Traefik gateway.",
      "Integrated self-hosted Judge0 in Docker to securely compile and evaluate untrusted user code submissions.",
      "Optimized local development workflows using Docker volume mounts to bypass strict validation and eliminate image rebuilds.",
    ],
    skills: ["Microservices", "Docker", "FastAPI", "Next.js"],
  },
  {
    id: "designwords",
    date: "June 2025 — September 2025",
    duration: "16 weeks",
    role: "Software Engineering Intern",
    company: "Design & Words",
    points: [
      "Built 5+ responsive landing pages using React.js, ensuring 100% adherence to Figma design systems.",
      "Analyzed performance bottlenecks using Chrome Lighthouse, implementing lazy loading to cut load time by 35%.",
      "Collaborated with SEO specialists to implement schema markup, achieving a 15% increase in organic traffic.",
    ],
    skills: ["Frontend Optimization", "SEO Integration", "React.js"],
  },
  {
    id: "zedsa",
    date: "December 2024 — May 2025",
    duration: "24 weeks",
    role: "Software Engineering Intern",
    company: "Zedsa Solutions",
    points: [
      "Developed a library of reusable React components, reducing development time for future sprints.",
      "Integrated RESTful APIs to fetch real-time data, using Context API for efficient state management.",
      "Maintained high code quality standards through strict participation in peer code reviews and testing.",
    ],
    skills: ["Component Architecture", "State Management", "Cross-browser Debugging"],
  },
];

function EntryCard({ exp }) {
  return (
    <div className={`${styles.entryCard} spot`} onMouseMove={spotlight}>
      <div className={styles.entryTop}>
        <span className={styles.entryDate}>{exp.date}</span>
        <span className={styles.entryDuration}>{exp.duration}</span>
      </div>
      <h3 className={styles.entryRole}>{exp.role}</h3>
      <div className={styles.entryCompany}>{exp.company}</div>
      <ul className={styles.entryPoints}>
        {exp.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <ul className={styles.skills} aria-label="Skills learnt">
        {exp.skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

const header = (
  <SectionHeader index="04" label="Experience">
    Where I&apos;ve <em>contributed</em>.
  </SectionHeader>
);

export default function Experience() {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const reduced = useReducedMotion();
  const isDesktop = useMedia("(min-width: 769px)");
  const horizontal = isDesktop && !reduced;

  // Desktop: pin the section and scroll the timeline sideways.
  // GSAP is loaded on demand, so phones (and reduced-motion users) never download it.
  useEffect(() => {
    if (!horizontal) return;

    let cancelled = false;
    let ctx;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);
      // gsap.context reverts the pin spacer on cleanup so React's DOM stays intact.
      ctx = gsap.context(() => {
        const scrollWidth = timelineRef.current.scrollWidth - window.innerWidth;
        gsap.to(timelineRef.current, {
          x: -scrollWidth,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 1.2,
            start: "top top",
            end: () => `+=${scrollWidth + 200}`,
            invalidateOnRefresh: true,
          },
        });
      }, sectionRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [horizontal]);

  return (
    <section id="experience" className={styles.expSection} ref={sectionRef}>
      {horizontal ? (
        <div className={styles.pinContainer}>
          <div className={styles.pinHeader}>{header}</div>

          <div className={styles.scrollWrapper}>
            <div className={styles.timelineHorizontal} ref={timelineRef}>
              <div className={styles.horizontalLine} />

              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.id}
                  className={styles.horizontalEntry}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={styles.horizontalDot} />
                  <EntryCard exp={exp} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.verticalWrap}>
          {header}
          <div className={styles.timeline}>
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                className={styles.entry}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.node}>
                  <div className={styles.dot} />
                </div>
                <EntryCard exp={exp} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
