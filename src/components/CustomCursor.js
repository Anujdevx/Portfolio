"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./styles/CustomCursor.module.css";

export default function CustomCursor() {
  const canvasRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Current smooth mouse position and target mouse position
  const mouse = useRef({ x: 0, y: 0 });
  const targetMouse = useRef({ x: 0, y: 0 });

  // Spring trail points array
  const pointsCount = 18;
  const points = useRef([]);

  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handleMediaChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !mounted || !canvasRef.current) return;

    // Apply global CSS class to hide browser cursor on desktop screens
    document.documentElement.classList.add("custom-cursor-active");

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Seed initial points coordinates
    points.current = Array.from({ length: pointsCount }, () => ({
      x: targetMouse.current.x,
      y: targetMouse.current.y,
    }));

    const handleMouseMove = (e) => {
      targetMouse.current.x = e.clientX;
      targetMouse.current.y = e.clientY;
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    // Smooth physics loop
    const drawTrail = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Lerp mouse tip coordinates
      mouse.current.x += (targetMouse.current.x - mouse.current.x) * 0.25;
      mouse.current.y += (targetMouse.current.y - mouse.current.y) * 0.25;

      points.current[0].x = mouse.current.x;
      points.current[0].y = mouse.current.y;

      // Update dragging joints with inertia spring equations
      for (let i = 1; i < pointsCount; i++) {
        const dx = points.current[i - 1].x - points.current[i].x;
        const dy = points.current[i - 1].y - points.current[i].y;
        points.current[i].x += dx * 0.38;
        points.current[i].y += dy * 0.38;
      }

      // Draw custom quadratic curve path linking points
      ctx.beginPath();
      ctx.moveTo(points.current[0].x, points.current[0].y);

      for (let i = 1; i < pointsCount - 1; i++) {
        const xc = (points.current[i].x + points.current[i + 1].x) / 2;
        const yc = (points.current[i].y + points.current[i + 1].y) / 2;
        ctx.quadraticCurveTo(points.current[i].x, points.current[i].y, xc, yc);
      }

      // Dynamic trail colors matching portfolio theme
      const grad = ctx.createLinearGradient(
        points.current[pointsCount - 1].x,
        points.current[pointsCount - 1].y,
        points.current[0].x,
        points.current[0].y
      );

      if (isHovering) {
        grad.addColorStop(0, "rgba(244, 114, 182, 0)"); // Pink transition glow
        grad.addColorStop(1, "rgba(244, 114, 182, 0.8)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 14;
      } else {
        grad.addColorStop(0, "rgba(129, 140, 248, 0)"); // Indigo transition glow
        grad.addColorStop(1, "rgba(129, 140, 248, 0.7)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 6;
      }

      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      // Render solid core dot at front tip
      ctx.beginPath();
      ctx.arc(mouse.current.x, mouse.current.y, isHovering ? 10 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isHovering ? "rgba(244, 114, 182, 0.9)" : "rgba(129, 140, 248, 1)";
      ctx.fill();

      // Render hollow bounding ring when hovering clickables
      if (isHovering) {
        ctx.beginPath();
        ctx.arc(mouse.current.x, mouse.current.y, 22, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(244, 114, 182, 0.35)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(drawTrail);
    };

    drawTrail();

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [reducedMotion, mounted, isHovering]);

  if (!mounted || reducedMotion) {
    return null;
  }

  return <canvas ref={canvasRef} className={styles.cursorCanvas} />;
}

