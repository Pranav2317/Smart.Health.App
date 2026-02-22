import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

type BadgeVariant = "default" | "success" | "warning" | "danger";

export function Badge(
  props: HTMLAttributes<HTMLSpanElement> & {
    children: ReactNode;
    variant?: BadgeVariant;
  }
) {
  const { className, children, variant = "default", ...rest } = props;

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        variant === "default" && "border-border bg-card text-foreground",
        variant === "success" && "border-success/25 bg-success/10 text-success",
        variant === "warning" && "border-warning/25 bg-warning/12 text-warning-foreground",
        variant === "danger" && "border-destructive/25 bg-destructive/10 text-destructive",
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
