"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Magnetic from "@/components/Magnetic";
import styles from "./styles/About.module.css";


export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className={styles.aboutSection} ref={ref}>
      <div className={styles.container}>
        
        {/* Left: Text Content */}
        <motion.div 
          className={styles.textContent}
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.label}>About Me</div>
          <h2 className={styles.title}>
            Driven by curiosity, defined by results.
          </h2>
          <p className={styles.description}>
            I am a full stack developer who prioritizes user requirements and is quick at learning new things as per the needs of the project. I thrive in environments where I can build scalable systems, craft beautiful user interfaces, and solve complex problems with modern technologies. 
          </p>
          <p className={styles.description}>
            Whether it&apos;s architecting a robust backend or fine-tuning a responsive frontend, my ambition is always to deliver a seamless, high-performance experience that truly resonates with users.
          </p>
          
          <div className={styles.actions}>
            <Magnetic>
              <a href="/resume/Anuj_Resume.pdf" download className={styles.resumeBtn}>
                Download Resume
              </a>
            </Magnetic>
          </div>

        </motion.div>

        {/* Right: Image */}
        <motion.div 
          className={styles.imageContent}
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.imageWrapper}>
            <Image
              src="/projects/myphoto.png"
              alt="Anuj Gandhi"
              fill
              style={{ objectFit: "cover" }}
              unoptimized
            />
            <div className={styles.imageOverlay} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
