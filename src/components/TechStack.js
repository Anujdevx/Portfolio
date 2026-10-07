"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";
import { spotlight } from "@/components/spotlight";
import styles from "./styles/TechStack.module.css";

// slug:  icon name on cdn.simpleicons.org, drawn as a CSS mask so it takes the chip's colour
// mono:  text shown instead of an icon when the CDN has none
// isNew: picked up in 2026 (NEXUS, Gauntlet, Xebia, AWS)
const groups = [
  {
    title: "Languages",
    span: 2,
    items: [
      { name: "Java", slug: "openjdk" },
      { name: "Go", slug: "go", isNew: true },
      { name: "Python", slug: "python", isNew: true },
      { name: "JavaScript", slug: "javascript" },
      { name: "HTML5", slug: "html5" },
      { name: "CSS3", slug: "css" },
    ],
  },
  {
    title: "Frontend",
    span: 2,
    items: [
      { name: "React.js", slug: "react" },
      { name: "Next.js", slug: "nextdotjs" },
      { name: "Redux Toolkit", slug: "redux" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "Vite", slug: "vite" },
    ],
  },
  {
    title: "Backend & Realtime",
    span: 2,
    items: [
      { name: "Node.js", slug: "nodedotjs" },
      { name: "Express.js", slug: "express" },
      { name: "Spring Boot", slug: "springboot" },
      { name: "FastAPI", slug: "fastapi", isNew: true },
      { name: "Celery", slug: "celery", isNew: true },
      { name: "REST APIs", mono: "API" },
      { name: "WebSockets", mono: "WS" },
      { name: "WebRTC", slug: "webrtc" },
      { name: "JWT Auth", slug: "jsonwebtokens" },
      { name: "Gemini API", slug: "googlegemini", isNew: true },
    ],
  },
  {
    title: "Data & Messaging",
    span: 3,
    items: [
      { name: "MongoDB", slug: "mongodb" },
      { name: "PostgreSQL", slug: "postgresql", isNew: true },
      { name: "Neo4j", slug: "neo4j", isNew: true },
      { name: "Redis", slug: "redis", isNew: true },
      { name: "RabbitMQ", slug: "rabbitmq", isNew: true },
      { name: "MySQL", slug: "mysql" },
    ],
  },
  {
    title: "DevOps & Cloud",
    span: 3,
    items: [
      { name: "Docker", slug: "docker" },
      { name: "Traefik", slug: "traefikproxy", isNew: true },
      { name: "AWS", mono: "AWS", isNew: true },
      { name: "Git", slug: "git" },
      { name: "GitHub", slug: "github" },
    ],
  },
];

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.15 } },
};

const chip = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

function Icon({ item, show }) {
  if (!item.slug) {
    return <span className={styles.mono}>{item.mono}</span>;
  }
  // Icons are fetched only once their card scrolls into view (about 30 requests off the first load).
  if (!show) {
    return <span className={styles.iconSlot} aria-hidden="true" />;
  }
  return (
    <span
      className={styles.icon}
      style={{ "--icon": `url(https://cdn.simpleicons.org/${item.slug})` }}
      aria-hidden="true"
    />
  );
}

function Group({ group: g, index }) {
  const [seen, setSeen] = useState(false);

  return (
    <motion.div
      className={`${styles.group} ${g.span === 3 ? styles.half : ""} spot`}
      onMouseMove={spotlight}
      onViewportEnter={() => setSeen(true)}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.groupHead}>
        <h3 className={styles.groupTitle}>{g.title}</h3>
        <span className={styles.count}>{String(g.items.length).padStart(2, "0")}</span>
      </div>

      <motion.ul
        className={styles.chips}
        variants={list}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {g.items.map((item) => (
          <motion.li key={item.name} className={styles.chip} variants={chip}>
            <Icon item={item} show={seen} />
            <span>{item.name}</span>
            {item.isNew && (
              <>
                <span className={styles.newDot} aria-hidden="true" />
                <span className={styles.sr}>(new in 2026)</span>
              </>
            )}
          </motion.li>
        ))}
      </motion.ul>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="tech" className={styles.techSection}>
      <div className={styles.inner}>
        <SectionHeader
          index="03"
          label="Tech stack"
          sub="Languages, frameworks and infrastructure I use to build reliable, performant applications, from React interfaces to event-driven Go services."
        >
          Tools I <em>work with</em>.
        </SectionHeader>

        <motion.p
          className={styles.legend}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <span className={styles.newDot} aria-hidden="true" />
          Added in 2026
        </motion.p>

        <div className={styles.grid}>
          {groups.map((g, i) => (
            <Group key={g.title} group={g} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
