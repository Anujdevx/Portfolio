"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import Magnetic from "@/components/Magnetic";
import styles from "./styles/Navbar.module.css";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#tech" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 });
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  // Highlight the link whose section crosses the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Freeze page scroll behind the full-screen mobile menu.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.div className={styles.progress} style={{ scaleX: progress }} aria-hidden="true" />

      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.navInner}>
          <a href="#home" className={styles.logo} aria-label="Anuj Gandhi, back to top">
            anuj<span className={styles.logoAccent}>.</span>
          </a>

          <nav aria-label="Primary" className={styles.navPill}>
            <ul className={styles.navLinks}>
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`${styles.navLink} ${active === l.href ? styles.active : ""}`}
                    aria-current={active === l.href ? "location" : undefined}
                  >
                    {active === l.href && (
                      <motion.span
                        layoutId="nav-pill"
                        className={styles.pill}
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className={styles.linkText}>{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.right}>
            <Magnetic>
              <a href="#contact" className={styles.navCta}>
                Let&apos;s Talk
              </a>
            </Magnetic>

            <button
              className={styles.menuBtn}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className={styles.menuLine} />
              <span className={styles.menuLine} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {[...links, { label: "Let's Talk", href: "#contact" }].map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                className={styles.mobileLink}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i + 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.mobileIndex}>0{i + 1}</span>
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
