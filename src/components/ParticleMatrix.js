"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

const SPACING = 0.55;
const REACH = 4.5; // how far (world units) the pointer disturbs the field

function Particles({ mouse, count }) {
  const pointsRef = useRef();

  // Grid positions and each point's distance from the centre never change: compute them once.
  const { positions, dist } = useMemo(() => {
    const pos = new Float32Array(count * count * 3);
    const d = new Float32Array(count * count);
    let n = 0;
    for (let x = 0; x < count; x++) {
      for (let z = 0; z < count; z++) {
        const px = (x - count / 2) * SPACING;
        const pz = (z - count / 2) * SPACING;
        pos[n * 3] = px;
        pos[n * 3 + 2] = pz;
        d[n] = Math.hypot(px, pz);
        n++;
      }
    }
    return { positions: pos, dist: d };
  }, [count]);

  // Soft round sprite drawn once on a tiny canvas.
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    gradient.addColorStop(0, "rgba(129, 140, 248, 1)");
    gradient.addColorStop(0.5, "rgba(192, 132, 252, 0.5)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 16);
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const array = pointsRef.current.geometry.attributes.position.array;
    const mx = mouse.current.x * 12;
    const mz = mouse.current.y * -12;
    const reachSq = REACH * REACH;
    const swell = time * 4;

    for (let n = 0; n < dist.length; n++) {
      let wave = Math.sin(dist[n] * 0.5 - time * 1.2) * 0.25;

      // Pointer ripple: only do the square root for points that are actually close.
      const dx = positions[n * 3] - mx;
      const dz = positions[n * 3 + 2] - mz;
      const dSq = dx * dx + dz * dz;
      if (dSq < reachSq) {
        const d = Math.sqrt(dSq);
        wave += Math.sin(swell - d) * 0.45 * ((REACH - d) / REACH);
      }

      array[n * 3 + 1] = wave;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        map={texture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleMatrix() {
  const reduced = useReducedMotion();
  const wrapRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  // Loaded client-side only (see Hero.js), so reading window here is safe. A smaller grid on phones.
  const [count] = useState(() => (window.innerWidth < 768 ? 28 : 40));

  useEffect(() => {
    if (reduced) return; // nothing is rendered, so there is nothing to observe

    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    // Stop rendering altogether once the hero has scrolled out of view.
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    io.observe(wrapRef.current);

    return () => {
      window.removeEventListener("mousemove", onMove);
      io.disconnect();
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={wrapRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.5,
        // Fade the field out towards the edges and the bottom so it never fights the content.
        WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, #000 25%, transparent 78%)",
        maskImage: "radial-gradient(ellipse 85% 75% at 50% 35%, #000 25%, transparent 78%)",
      }}
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.5]}
        camera={{ position: [0, 5, 10], fov: 60 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      >
        <Particles mouse={mouse} count={count} />
      </Canvas>
    </div>
  );
}
