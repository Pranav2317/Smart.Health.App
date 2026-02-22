import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive" | "outline";
type ButtonSize = "sm" | "md" | "lg" | "icon";

export function Button(
  props: ButtonHTMLAttributes<HTMLButtonElement> & {
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
  }
) {
  const {
    children,
    className,
    variant = "primary",
    size = "md",
    type = "button",
    disabled,
    ...rest
  } = props;

  return (
    <button
      type={type}
      disabled={disabled}
      className={clsx(
        "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium",
        "transition-all duration-300 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        "active:scale-95 disabled:active:scale-100", // micro-interaction
        size === "sm" && "h-9 px-4 text-xs",
        size === "md" && "h-11 px-5 text-sm",
        size === "lg" && "h-14 px-8 text-base",
        size === "icon" && "h-10 w-10 shrink-0",
        variant === "primary" &&
        "bg-primary text-primary-foreground shadow-md hover:shadow-lg hover:bg-primary/90 hover:scale-[1.02]",
        variant === "secondary" &&
        "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80 hover:scale-[1.02]",
        variant === "ghost" &&
        "bg-transparent text-foreground hover:bg-muted/80 hover:text-foreground",
        variant === "outline" &&
        "border border-border/50 bg-background/50 backdrop-blur-sm shadow-sm hover:bg-muted/50 hover:text-foreground",
        variant === "destructive" &&
        "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 hover:scale-[1.02]",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}