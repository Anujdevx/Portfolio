"use client";

import { useRef } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";

const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };

export default function Magnetic({ children }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  if (reduced) {
    return <div style={{ display: "inline-block" }}>{children}</div>;
  }

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    // Pull factor: 35% of the distance from the element's centre to the cursor.
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.35);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y, display: "inline-block" }}
    >
      {children}
    </motion.div>
  );
}
