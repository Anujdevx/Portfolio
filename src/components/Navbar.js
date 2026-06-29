"use client";

import { useState, useEffect } from "react";
import Magnetic from "@/components/Magnetic";
import styles from "./styles/Navbar.module.css";


const links = [
  { label: "Projects", href: "#projects" },
  { label: "Tech", href: "#tech" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.navInner}>
          <a href="#" className={styles.logo}>
            anuj<span className={styles.logoAccent}>.</span>
          </a>

          <ul className={styles.navLinks}>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className={styles.navLink}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <Magnetic>
                <a href="#contact" className={styles.navCta}>
                  Let&apos;s Talk
                </a>
              </Magnetic>
            </li>

          </ul>

          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
            <span className={styles.menuLine} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ""}`}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={styles.mobileLink}
            onClick={() => setMenuOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#contact"
          className={styles.mobileLink}
          onClick={() => setMenuOpen(false)}
        >
          Let&apos;s Talk
        </a>
      </div>
    </>
  );
}
