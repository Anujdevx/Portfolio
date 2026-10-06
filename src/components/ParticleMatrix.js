"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles({ mouse }) {
  const pointsRef = useRef();
  const count = 40; // 40 x 40 grid
  const spacing = 0.55;

  // Generate grid positions
  const { positions } = useMemo(() => {
    const pos = new Float32Array(count * count * 3);
    let i = 0;
    for (let x = 0; x < count; x++) {
      for (let z = 0; z < count; z++) {
        const posX = (x - count / 2) * spacing;
        const posZ = (z - count / 2) * spacing;
        const posY = 0;
        pos[i] = posX;
        pos[i + 1] = posY;
        pos[i + 2] = posZ;
        i += 3;
      }
    }
    return { positions: pos };
  }, [count, spacing]);

  // Create point circle texture dynamically to prevent using static/placeholder assets
  const texture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    gradient.addColorStop(0, "rgba(129, 140, 248, 1)"); // Indigo accent
    gradient.addColorStop(0.5, "rgba(192, 132, 252, 0.5)"); // Purple accent
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 16);
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.getElapsedTime();
    const array = pointsRef.current.geometry.attributes.position.array;
    
    for (let x = 0; x < count; x++) {
      for (let z = 0; z < count; z++) {
        const i = (x * count + z) * 3;
        const posX = array[i];
        const posZ = array[i + 2];
        
        // Base wavy pattern using sine/cosine
        const dist = Math.sqrt(posX * posX + posZ * posZ);
        let wave = Math.sin(dist * 0.5 - time * 1.2) * 0.25;
        
        // Mouse displacement calculation mapping client coordinates
        const mouseXWorld = mouse.current.x * 12;
        const mouseZWorld = mouse.current.y * -12;
        const dx = posX - mouseXWorld;
        const dz = posZ - mouseZWorld;
        const mouseDist = Math.sqrt(dx * dx + dz * dz);
        
        if (mouseDist < 4.5) {
          const force = (4.5 - mouseDist) / 4.5;
          wave += Math.sin(time * 4 - mouseDist) * 0.45 * force;
        }

        array[i + 1] = wave;
      }
    }
    
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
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
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handleMediaChange = (e) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleMediaChange);

    const handleMouseMove = (e) => {
      if (mediaQuery.matches) return;
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!mounted || reducedMotion) {
    return null;
  }

  return (
    <div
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
        camera={{ position: [0, 5, 10], fov: 60 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <Particles mouse={mouse} />
      </Canvas>
    </div>
  );
}
