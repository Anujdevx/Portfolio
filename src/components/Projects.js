"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import styles from "./styles/Projects.module.css";

const projects = [
  {
    id: "peerlink",
    name: "Peerlink",
    type: "Peer-to-Peer System",
    description:
      "A robust P2P file transfer system for direct, fast, and secure data sharing. Establishes WebRTC data channels between peers — the signaling server handles only the handshake, all data flows directly.",
    tags: ["Next.js", "Node.js", "Spring Boot", "WebRTC", "Socket.io"],
    image: "/projects/peerlink.png",
    liveUrl: null,
    githubUrl: "https://github.com/Anujdevx/p2p-microservies",
    featured: true,
  },
  {
    id: "expensio",
    name: "Expensio",
    type: "Full-Stack SaaS",
    description:
      "Financial tracker with a real-time dashboard, JWT authentication, and dynamic charting for income vs. expense visualization across multiple accounts.",
    tags: ["React.js", "Express.js", "MongoDB", "JWT"],
    image: "/projects/expensio.png",
    liveUrl: "https://expense-tracker-hazel-rho.vercel.app/",
    githubUrl: null,
    featured: false,
  },
  {
    id: "designandwords",
    name: "Design & Words",
    type: "Agency Website",
    description:
      "A polished brand website for a creative agency — built with a modern design system, smooth animations, and optimized for lead conversion.",
    tags: ["React.js", "Vite", "CSS3"],
    image: "/projects/design&words.png",
    liveUrl: "https://designandwords.netlify.app",
    githubUrl: null,
    featured: false,
  },
  {
    id: "vanshdeep",
    name: "Vanshdeep",
    type: "Brand Platform",
    description:
      "A professional brand presence site designed to establish credibility and drive engagement through clean UX and responsive layouts.",
    tags: ["React.js", "Vite", "Responsive Design"],
    image: "/projects/vanshdeep.png",
    liveUrl: "https://vanshdeep.netlify.app",
    githubUrl: null,
    featured: true,
  },
  {
    id: "smart-tourist",
    name: "Smart Tourist Safety",
    type: "Web Application",
    description:
      "A tourist safety platform providing real-time alerts, area safety scores, and emergency resources — built for reliability and fast data access.",
    tags: ["React.js", "API Integration", "Maps"],
    image: "/projects/tourist.png",
    liveUrl: "https://smart-tourist-safety.netlify.app",
    githubUrl: null,
    featured: false,
  },
  {
    id: "ashadeep",
    name: "Ashadeep",
    type: "Organization Website",
    description:
      "A clean, professional web presence for an organization — featuring modern typography, smooth scroll interactions, and mobile-first design.",
    tags: ["React.js", "Vite", "UI/UX"],
    image: "/projects/ashadeep.png",
    liveUrl: "https://ashadeep.netlify.app",
    githubUrl: null,
    featured: false,
  },
  {
    id: "nms-lms",
    name: "NMS Learning Platform",
    type: "EdTech Platform",
    description:
      "A learning management system with course management, student dashboards, and progress tracking — built as a PWA for offline access.",
    tags: ["React.js", "Vite", "PWA", "Tailwind"],
    image: "/projects/nms.png",
    liveUrl: "https://nms-lms.netlify.app",
    githubUrl: null,
    featured: false,
  },
];

function ExternalIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2h8v8" />
      <path d="M14 2L6 10" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

export default function Projects() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState("all");
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handleChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (activeTab === "all") {
      setFilteredProjects(projects);
    } else if (activeTab === "featured") {
      setFilteredProjects(projects.filter((p) => p.featured));
    } else if (activeTab === "systems") {
      setFilteredProjects(
        projects.filter(
          (p) =>
            p.tags.includes("WebRTC") ||
            p.tags.includes("Node.js") ||
            p.tags.includes("Spring Boot") ||
            p.tags.includes("MongoDB")
        )
      );
    } else if (activeTab === "websites") {
      setFilteredProjects(
        projects.filter(
          (p) =>
            p.tags.includes("CSS3") ||
            p.tags.includes("UI/UX") ||
            p.tags.includes("Responsive Design") ||
            p.tags.includes("Tailwind")
        )
      );
    }
  }, [activeTab]);

  return (
    <section id="projects" className={styles.projectsSection} ref={containerRef}>
      <div className={styles.header}>
        <motion.div className={styles.label} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}>
          Selected Work
        </motion.div>
        <motion.h2 className={styles.title} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }}>
          Projects that shipped.
        </motion.h2>
        <motion.p className={styles.subtitle} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
          From peer-to-peer networking to brand platforms — every project is built for performance, scalability, and real users.
        </motion.p>
      </div>

      <motion.div 
        className={styles.filterContainer}
        initial={{ opacity: 0, y: 15 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <button className={`${styles.filterTab} ${activeTab === "all" ? styles.filterTabActive : ""}`} onClick={() => setActiveTab("all")}>All Projects</button>
        <button className={`${styles.filterTab} ${activeTab === "featured" ? styles.filterTabActive : ""}`} onClick={() => setActiveTab("featured")}>Featured</button>
        <button className={`${styles.filterTab} ${activeTab === "systems" ? styles.filterTabActive : ""}`} onClick={() => setActiveTab("systems")}>Systems & SaaS</button>
        <button className={`${styles.filterTab} ${activeTab === "websites" ? styles.filterTabActive : ""}`} onClick={() => setActiveTab("websites")}>Websites</button>
      </motion.div>

      <motion.div className={styles.grid} layout={!reducedMotion}>
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} isInView={isInView} reducedMotion={reducedMotion} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function ProjectCard({ project, index, isInView, reducedMotion }) {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useTransform(y, [0, 1], [8, -8]);
  const rotateY = useTransform(x, [0, 1], [-8, 8]);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      layout={!reducedMotion}
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className={`${styles.card} ${project.featured ? styles.featured : ""}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={reducedMotion ? {} : { scale: 1.015 }}
      style={reducedMotion ? {} : {
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
    >
      <div style={{ transformStyle: "preserve-3d", display: "flex", flexDirection: "column", height: "100%", width: "100%" }}>
        <div className={styles.cardImage} style={{ transform: "translateZ(18px)", transformStyle: "preserve-3d" }}>
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
            unoptimized
          />
          <div className={styles.cardImageOverlay} />
          {project.liveUrl && (
            <span className={styles.liveBadge} style={{ transform: "translateZ(30px)" }}>
              <span className={styles.liveDot} />
              Live
            </span>
          )}
        </div>

        <div className={styles.cardBody} style={{ transform: "translateZ(32px)", transformStyle: "preserve-3d" }}>
          <div className={styles.cardType} style={{ transform: "translateZ(15px)" }}>
            {project.type}
          </div>
          <h3 className={styles.cardTitle} style={{ transform: "translateZ(25px)" }}>
            {project.name}
          </h3>
          <p className={styles.cardDesc} style={{ transform: "translateZ(20px)" }}>
            {project.description}
          </p>
          <div className={styles.tags} style={{ transform: "translateZ(40px)" }}>
            {project.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className={styles.cardFooter} style={{ transform: "translateZ(20px)" }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardLink}
              >
                Visit Site <ExternalIcon />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardLink}
              >
                Source Code <GithubIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
