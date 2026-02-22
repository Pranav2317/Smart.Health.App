"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Skeleton } from "../ui/skeleton";

const HeroScene = dynamic(() => import("./HeroScene").then((m) => m.HeroScene), {
  ssr: false,
});

export function Hero3D({ className }: { className?: string }) {
  return (
    <Suspense
      fallback={<Skeleton className={className ?? "h-[360px] w-full rounded-xl"} />}
    >
      <HeroScene className={className} />
    </Suspense>
  );
}
