"use client";

import clsx from "clsx";
import { useEffect, useMemo, useRef, useState } from "react";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  maxTiltDeg?: number;
};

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

export function TiltCard({ children, className, maxTiltDeg = 10 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [style, setStyle] = useState<React.CSSProperties>({});

  const raf = useRef<number | null>(null);
  const max = useMemo(() => Math.max(2, Math.min(18, maxTiltDeg)), [maxTiltDeg]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (py - 0.5) * -2;
      const ry = (px - 0.5) * 2;

      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        setStyle({
          transform: `perspective(900px) rotateX(${rx * max}deg) rotateY(${ry * max}deg) translateZ(0)`,
        });
      });
    };

    const onLeave = () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      setStyle({ transform: "perspective(900px) rotateX(0deg) rotateY(0deg)" });
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [max, reducedMotion]);

  return (
    <div
      ref={ref}
      className={clsx(
        "group will-change-transform",
        "transition-transform duration-200 ease-out",
        className
      )}
      style={style}
    >
      <div
        className="relative h-full rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md shadow-sm transition-all duration-300 ease-out group-hover:shadow-lg group-hover:bg-card/80"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute -inset-px rounded-2xl bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.15),transparent_60%)]" />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
        </div>
        <div className="relative h-full" style={{ transform: "translateZ(30px)" }}>{children}</div>
      </div>
    </div>
  );
}
