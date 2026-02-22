import clsx from "clsx";
import type { HTMLAttributes } from "react";

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        "rounded-md bg-muted",
        "bg-[linear-gradient(90deg,hsl(var(--muted))_0%,hsl(var(--card))_50%,hsl(var(--muted))_100%)]",
        "bg-[length:200%_100%] animate-shimmer",
        className
      )}
      aria-hidden="true"
      {...props}
    />
  );
}
