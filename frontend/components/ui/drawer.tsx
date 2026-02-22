"use client";

import clsx from "clsx";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export function Drawer(props: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  children: React.ReactNode;
}) {
  const { open, onOpenChange, title, children } = props;
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };

    window.addEventListener("keydown", onKeyDown);
    const t = window.setTimeout(() => panelRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onOpenChange]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[95]">
      <button
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        aria-label="Close menu"
        onClick={() => onOpenChange(false)}
      />
      <div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={clsx(
          "absolute left-0 top-0 h-full w-[min(320px,85vw)]",
          "glass border-r border-border shadow-lg",
          "animate-drawer-in"
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <div className="text-sm font-semibold text-foreground">{title}</div>
          <button
            onClick={() => onOpenChange(false)}
            className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label="Close"
          >
            Close
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>,
    document.body
  );
}
