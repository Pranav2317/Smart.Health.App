"use client";

import clsx from "clsx";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";

export function Modal(props: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
}) {
  const { open, onOpenChange, title, description, children, footer, size = "md" } = props;
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };

    window.addEventListener("keydown", onKeyDown);

    // Focus the panel for accessibility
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
    <div className="fixed inset-0 z-[90]">
      <button
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        aria-label="Close dialog"
        onClick={() => onOpenChange(false)}
      />

      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={description ? descriptionId : undefined}
          className={clsx(
            "glass w-full rounded-xl border border-border shadow-lg",
            "animate-fade-up",
            size === "sm" && "max-w-md",
            size === "md" && "max-w-2xl",
            size === "lg" && "max-w-4xl"
          )}
        >
          <div className="flex items-start justify-between gap-6 border-b border-border px-6 py-4">
            <div>
              <div id={titleId} className="text-base font-semibold">
                {title}
              </div>
              {description ? (
                <div id={descriptionId} className="mt-1 text-sm text-muted-foreground">
                  {description}
                </div>
              ) : null}
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Close"
            >
              Close
            </button>
          </div>

          <div className="px-6 py-5">{children}</div>

          {footer ? (
            <div className="flex items-center justify-end gap-3 border-t border-border px-6 py-4">
              {footer}
            </div>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
