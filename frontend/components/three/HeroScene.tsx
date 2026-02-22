"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

type SceneColors = {
  base: string;
  emissive: string;
  points: string;
  fillLight: string;
};

function readHslVar(varName: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  // Our tokens are stored as HSL channels: e.g. "221 83% 53%"
  return raw ? `hsl(${raw})` : fallback;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

function Nucleus({
  progress,
  pointer,
  colors,
}: {
  progress: number;
  pointer: { x: number; y: number };
  colors: SceneColors;
}) {
  const group = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  const points = useMemo(() => {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.2 + Math.random() * 0.65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;

    const t = state.clock.elapsedTime;

    // Scroll progress subtly affects the overall rotation
    const baseSpin = reducedMotion ? 0.12 : 0.35;
    group.current.rotation.y += delta * (baseSpin + progress * 0.35);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, pointer.y * 0.25, 0.08);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, pointer.x * 0.18, 0.08);

    // Gentle bob to add depth
    group.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.7) * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshStandardMaterial
            color={colors.base}
            emissive={colors.emissive}
            emissiveIntensity={0.35}
            metalness={0.25}
            roughness={0.35}
            wireframe={true}
            transparent
            opacity={0.8}
          />
        </mesh>
      </Float>

      {/* Additional smaller floating elements to add depth */}
      <Float speed={2} rotationIntensity={1} floatIntensity={1.5} position={[1.5, 1, -1]}>
        <mesh>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial color={colors.emissive} metalness={0.8} roughness={0.1} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1} position={[-1.2, -0.8, 0.5]}>
        <mesh>
          <torusGeometry args={[0.2, 0.08, 16, 32]} />
          <meshStandardMaterial color={colors.points} emissive={colors.base} emissiveIntensity={0.5} roughness={0.2} />
        </mesh>
      </Float>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={points.length / 3} array={points} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color={colors.points} transparent opacity={0.8} sizeAttenuation={true} />
      </points>
    </group>
  );
}

function CameraRig({ progress, pointer }: { progress: number; pointer: { x: number; y: number } }) {
  const reducedMotion = useReducedMotion();
  const target = useRef(new THREE.Vector3(0, 0.1, 3.4));

  useFrame((state) => {
    const px = reducedMotion ? 0 : pointer.x;
    const py = reducedMotion ? 0 : pointer.y;

    // Subtle scroll-driven dolly + gentle pointer parallax
    target.current.set(px * 0.14, 0.12 + py * -0.10 + (progress - 0.5) * 0.05, 3.45 - progress * 0.35);
    state.camera.position.lerp(target.current, 0.06);
    state.camera.lookAt(0, 0, 0);
  });

  return null;
}

export function HeroScene({ className }: { className?: string }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();
  const [colors, setColors] = useState<SceneColors>({
    base: "#3b82f6",
    emissive: "#60a5fa",
    points: "#93c5fd",
    fillLight: "#93c5fd",
  });

  useEffect(() => {
    // Pull semantic colors from the global design tokens.
    // Falls back to the original blue palette if tokens are unavailable.
    setColors({
      base: readHslVar("--primary", "#3b82f6"),
      emissive: readHslVar("--accent", "#60a5fa"),
      points: readHslVar("--accent", "#93c5fd"),
      fillLight: readHslVar("--accent", "#93c5fd"),
    });

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setPointer({ x, y });
    };

    const onScroll = () => {
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      setProgress(window.scrollY / max);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className={className}
      aria-hidden="true"
    >
      <Canvas
        dpr={reducedMotion ? 1 : [1, 1.5]}
        camera={{ position: [0, 0.1, 3.4], fov: 48 }}
        gl={{ antialias: !reducedMotion, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          // Ensure canvas clears with transparency (prevents white/black background box)
          gl.setClearColor(0x000000, 0);
        }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 3, 2]} intensity={1.1} />
        <directionalLight position={[-3, -2, -2]} intensity={0.55} color={colors.fillLight} />
        <CameraRig progress={progress} pointer={pointer} />
        <Nucleus progress={progress} pointer={pointer} colors={colors} />
      </Canvas>
    </div>
  );
}
