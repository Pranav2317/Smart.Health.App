"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "./ui/button";
import clsx from "clsx";

export function AppHeader({ onMenu }: { onMenu: () => void }) {
  const pathname = usePathname();

  const linkClass = (href: string) => {
    const isActive = pathname === href;
    return clsx(
      "rounded-md px-4 py-2 text-sm font-medium transition-all duration-200",
      isActive
        ? "bg-primary/10 text-primary ring-1 ring-primary/20"
        : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40 transition-all duration-300">
      <div className="container-max flex h-20 items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-muted/50 transition-colors h-12 w-12"
            onClick={onMenu}
            aria-label="Open navigation"
          >
            <Menu className="h-7 w-7" aria-hidden="true" />
          </Button>
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105 group-active:scale-95 shadow-sm">
              <span className="font-bold text-xl leading-none">C</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
              CalQulate
            </span>
          </Link>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/upload"
            className={linkClass("/upload")}
            aria-current={pathname === "/upload" ? "page" : undefined}
          >
            Upload
          </Link>
          <Link
            href="/about"
            className={linkClass("/about")}
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            About
          </Link>
          <div className="ml-3 h-6 w-[1px] bg-border mx-3" />
          <Link href="/upload">
            <Button size="lg" className="shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] font-bold text-base px-8">
              Try it
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
