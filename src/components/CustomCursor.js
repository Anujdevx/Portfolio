"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import useMedia from "@/components/useMedia";
import styles from "./styles/CustomCursor.module.css";

const POINTS = 18;

export default function CustomCursor() {
  const reduced = useReducedMotion();
  // Only for a real mouse on a wide screen: touch devices never mount (or pay for) the trail.
  const hasMouse = useMedia("(hover: hover) and (pointer: fine) and (min-width: 769px)");
  const enabled = hasMouse && !reduced;
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    document.documentElement.classList.add("custom-cursor-active");

    const target = { x: 0, y: 0 };
    const tip = { x: 0, y: 0 };
    const trail = Array.from({ length: POINTS }, () => ({ x: 0, y: 0 }));
    let hovering = false;
    let seeded = false;
    let raf = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // The tip eases towards the pointer; every other joint follows the one before it.
      tip.x += (target.x - tip.x) * 0.25;
      tip.y += (target.y - tip.y) * 0.25;
      trail[0].x = tip.x;
      trail[0].y = tip.y;
      for (let i = 1; i < POINTS; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.38;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.38;
      }

      ctx.beginPath();
      ctx.moveTo(trail[0].x, trail[0].y);
      for (let i = 1; i < POINTS - 1; i++) {
        const xc = (trail[i].x + trail[i + 1].x) / 2;
        const yc = (trail[i].y + trail[i + 1].y) / 2;
        ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
      }

      const last = trail[POINTS - 1];
      const grad = ctx.createLinearGradient(last.x, last.y, trail[0].x, trail[0].y);
      if (hovering) {
        grad.addColorStop(0, "rgba(244, 114, 182, 0)");
        grad.addColorStop(1, "rgba(244, 114, 182, 0.8)");
        ctx.lineWidth = 14;
      } else {
        grad.addColorStop(0, "rgba(129, 140, 248, 0)");
        grad.addColorStop(1, "rgba(129, 140, 248, 0.7)");
        ctx.lineWidth = 6;
      }
      ctx.strokeStyle = grad;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      // solid core dot at the tip
      ctx.beginPath();
      ctx.arc(tip.x, tip.y, hovering ? 10 : 4, 0, Math.PI * 2);
      ctx.fillStyle = hovering ? "rgba(244, 114, 182, 0.9)" : "rgba(129, 140, 248, 1)";
      ctx.fill();

      // hollow ring over clickable things
      if (hovering) {
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 22, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(244, 114, 182, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    };

    const frame = () => {
      draw();
      // Keep animating only while something is still moving; sleep once the trail has caught up.
      const settled =
        Math.abs(target.x - tip.x) < 0.1 &&
        Math.abs(target.y - tip.y) < 0.1 &&
        Math.abs(trail[POINTS - 1].x - tip.x) < 0.3 &&
        Math.abs(trail[POINTS - 1].y - tip.y) < 0.3;
      raf = settled ? 0 : requestAnimationFrame(frame);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!seeded) {
        // start the trail under the pointer instead of streaking in from the corner
        seeded = true;
        tip.x = target.x;
        tip.y = target.y;
        trail.forEach((p) => {
          p.x = target.x;
          p.y = target.y;
        });
      }
      wake();
    };

    const onOver = (e) => {
      const next = Boolean(e.target.closest("a, button"));
      if (next !== hovering) {
        hovering = next;
        wake();
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <canvas ref={canvasRef} className={styles.cursorCanvas} />;
}
