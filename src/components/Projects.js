"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Image from "next/image";
import SectionHeader from "@/components/SectionHeader";
import { spotlight } from "@/components/spotlight";
import styles from "./styles/Projects.module.css";

const ease = [0.22, 1, 0.36, 1];

// In-progress flagship projects, shown as large case studies.
const caseStudies = [
  {
    id: "nexus",
    name: "NEXUS",
    type: "Disaster-Response Digital Twin",
    period: "Aug 2026 – Present",
    description:
      "A coordination layer for multi-agency disaster response in Dehradun: a digital twin of roads, hospitals, shelters and utility lifelines. When a road breaks or a substation fails, the effect cascades through the graph. Ambulances are rerouted, hospitals re-ranked and the public alerted.",
    role: "Backend services, infrastructure and integration. The control-room console was built with a project partner.",
    highlights: [
      { value: "10", label: "Go microservices on a RabbitMQ event bus" },
      { value: "30 ms", label: "per route on a 167,500-junction OSM graph" },
      { value: "<1 s", label: "from an SOS to ambulance and hospital assigned" },
    ],
    tags: ["Go", "React.js", "Neo4j", "RabbitMQ", "PostgreSQL", "Docker", "Traefik", "WebSockets", "Python"],
    image: "/projects/nexus.jpg",
    imageAlt: "The NEXUS control-room console showing the Citizen SOS screen and the event-bus envelope",
    caption: "nexus / citizen SOS and the bus envelope",
    liveUrl: null,
    githubUrl: "https://github.com/Anujdevx/NEXUS",
  },
  {
    id: "gauntlet",
    name: "Gauntlet",
    type: "Adaptive Technical Assessment Simulator",
    period: "Oct 2026 – Present",
    description:
      "An OA-style practice platform that grades Python, SQL, Java and React submissions against hidden unit tests and streams verdicts live to a Monaco-based IDE. Every submission runs in a single-use sandbox with no network, a read-only root and memory and PID caps.",
    role: null,
    highlights: [
      { value: "4", label: "languages graded in isolated sandboxes" },
      { value: "−32%", label: "Java grading time, 2.8 s to 1.9 s, via a JVM class-data archive" },
      { value: "15", label: "LLM-authored questions admitted by a 4-gate validation pipeline" },
    ],
    tags: ["Next.js", "FastAPI", "Celery", "PostgreSQL", "Redis", "Docker", "Gemini API", "WebSockets"],
    image: "/projects/gauntlet.jpg",
    imageAlt: "The Gauntlet landing page with a live code editor and hidden-test results panel",
    caption: "gauntlet / editor and hidden tests",
    liveUrl: null,
    githubUrl: null,
  },
];

const projects = [
  {
    id: "peerlink",
    name: "Peerlink",
    type: "Peer-to-Peer System",
    category: "systems",
    wide: true,
    description:
      "A robust P2P file transfer system for direct, fast, and secure data sharing. Establishes WebRTC data channels between peers — the signaling server handles only the handshake, all data flows directly.",
    tags: ["Next.js", "Node.js", "Spring Boot", "WebRTC", "Socket.io"],
    image: "/projects/peerlink.png",
    liveUrl: null,
    githubUrl: "https://github.com/Anujdevx/p2p-microservies",
  },
  {
    id: "expensio",
    name: "Expensio",
    type: "Full-Stack SaaS",
    category: "systems",
    description:
      "Financial tracker with a real-time dashboard, JWT authentication, and dynamic charting for income vs. expense visualization across multiple accounts.",
    tags: ["React.js", "Express.js", "MongoDB", "JWT"],
    image: "/projects/expensio.png",
    liveUrl: "https://expense-tracker-hazel-rho.vercel.app/",
    githubUrl: null,
  },
  {
    id: "designandwords",
    name: "Design & Words",
    type: "Agency Website",
    category: "web",
    description:
      "A polished brand website for a creative agency — built with a modern design system, smooth animations, and optimized for lead conversion.",
    tags: ["React.js", "Vite", "CSS3"],
    image: "/projects/design&words.png",
    liveUrl: "https://designandwords.netlify.app",
    githubUrl: null,
  },
  {
    id: "vanshdeep",
    name: "Vanshdeep",
    type: "Brand Platform",
    category: "web",
    description:
      "A professional brand presence site designed to establish credibility and drive engagement through clean UX and responsive layouts.",
    tags: ["React.js", "Vite", "Responsive Design"],
    image: "/projects/vanshdeep.png",
    liveUrl: "https://vanshdeep.netlify.app",
    githubUrl: null,
  },
  {
    id: "smart-tourist",
    name: "Smart Tourist Safety",
    type: "Web Application",
    category: "web",
    description:
      "A tourist safety platform providing real-time alerts, area safety scores, and emergency resources — built for reliability and fast data access.",
    tags: ["React.js", "API Integration", "Maps"],
    image: "/projects/tourist.png",
    liveUrl: "https://smart-tourist-safety.netlify.app",
    githubUrl: null,
  },
  {
    id: "ashadeep",
    name: "Ashadeep",
    type: "Organization Website",
    category: "web",
    description:
      "A clean, professional web presence for an organization — featuring modern typography, smooth scroll interactions, and mobile-first design.",
    tags: ["React.js", "Vite", "UI/UX"],
    image: "/projects/ashadeep.png",
    liveUrl: "https://ashadeep.netlify.app",
    githubUrl: null,
  },
  {
    id: "nms-lms",
    name: "NMS Learning Platform",
    type: "EdTech Platform",
    category: "web",
    wide: true,
    description:
      "A learning management system with course management, student dashboards, and progress tracking — built as a PWA for offline access.",
    tags: ["React.js", "Vite", "PWA", "Tailwind"],
    image: "/projects/nms.png",
    liveUrl: "https://nms-lms.netlify.app",
    githubUrl: null,
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "systems", label: "Systems & SaaS" },
  { id: "web", label: "Websites" },
];

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2h8v8" />
      <path d="M14 2L6 10" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function Links({ project }) {
  if (!project.liveUrl && !project.githubUrl) return null;
  return (
    <div className={styles.links}>
      {project.liveUrl && (
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          Visit site <ExternalIcon />
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          Source code <GithubIcon />
        </a>
      )}
    </div>
  );
}

function Tags({ tags }) {
  return (
    <ul className={styles.tags}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const [active, setActive] = useState("all");
  const reduced = useReducedMotion();
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={styles.inner}>
        <SectionHeader
          index="02"
          label="Selected work"
          sub="From event-driven disaster-response infrastructure to sandboxed code-grading engines, built for real users, real load and real failure modes."
        >
          Projects that <em>ship</em>.
        </SectionHeader>

        <div className={styles.studies}>
          {caseStudies.map((p, i) => (
            <CaseStudy key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        <div className={styles.moreHead}>
          <h3 className={styles.moreTitle}>More work</h3>
          <div className={styles.filters} role="group" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f.id}
                className={`${styles.filter} ${active === f.id ? styles.filterActive : ""}`}
                onClick={() => setActive(f.id)}
                aria-pressed={active === f.id}
              >
                {active === f.id && (
                  <motion.span
                    layoutId="filter-pill"
                    className={styles.filterPill}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className={styles.filterText}>{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div className={styles.grid} layout={!reduced}>
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard key={p.id} project={p} reduced={reduced} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function CaseStudy({ project: p, flip }) {
  return (
    <motion.article
      className={`${styles.study} ${flip ? styles.flip : ""}`}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.75, ease }}
    >
      <div className={styles.studyMedia}>
        <div className={styles.frame}>
          <div className={styles.frameBar} aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{p.caption}</span>
          </div>
          <div className={styles.frameImage}>
            <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 92vw, 620px" style={{ objectFit: "cover", objectPosition: "top left" }} />
          </div>
        </div>
      </div>

      <div className={styles.studyBody}>
        <div className={styles.meta}>
          <span className={styles.status}>
            <span className={styles.statusDot} />
            In progress
          </span>
          <span className={styles.period}>{p.period}</span>
        </div>

        <p className={styles.type}>{p.type}</p>
        <h3 className={styles.studyTitle}>{p.name}</h3>
        <p className={styles.studyDesc}>{p.description}</p>
        {p.role && (
          <p className={styles.role}>
            <b>My role</b>
            {p.role}
          </p>
        )}

        <ul className={styles.metrics}>
          {p.highlights.map((h) => (
            <li key={h.label} className={styles.metric}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>

        <Tags tags={p.tags} />
        <Links project={p} />
      </div>
    </motion.article>
  );
}

function ProjectCard({ project: p, reduced }) {
  return (
    <motion.article
      layout={!reduced}
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className={`${styles.card} ${p.wide ? styles.wide : ""} spot`}
      onMouseMove={spotlight}
    >
      <div className={styles.cardImage}>
        <Image
          src={p.image}
          alt={`${p.name} website preview`}
          fill
          sizes={p.wide ? "(max-width: 768px) 92vw, 66vw" : "(max-width: 768px) 92vw, 33vw"}
          style={{ objectFit: "cover", objectPosition: "top" }}
        />
        <div className={styles.cardImageOverlay} />
        {p.liveUrl && (
          <span className={styles.liveBadge}>
            <span className={styles.liveDot} />
            Live
          </span>
        )}
      </div>

      <div className={styles.cardBody}>
        <p className={styles.cardType}>{p.type}</p>
        <h3 className={styles.cardTitle}>{p.name}</h3>
        <p className={styles.cardDesc}>{p.description}</p>
        <Tags tags={p.tags} />
        <Links project={p} />
      </div>
    </motion.article>
  );
}
