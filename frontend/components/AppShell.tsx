"use client";

import { useState } from "react";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { Drawer } from "./ui/drawer";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-background selection:bg-primary/20">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm focus:shadow-glass focus:outline-none focus:ring-2 focus:ring-primary"
      >
        Skip to content
      </a>

      <AppHeader onMenu={() => setMobileNavOpen(true)} />

      <div className="container-max grid gap-6 py-8 md:grid-cols-[260px_minmax(0,1fr)] lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-10">
        <div className="hidden md:block">
          <div className="glass sticky top-[5.5rem] rounded-2xl shadow-sm transition-all duration-300 hover:shadow-md border-border/50">
            <AppSidebar />
          </div>
        </div>

        <main id="main" className="min-w-0 animate-fade-in">
          {children}
        </main>
      </div>

      <footer className="border-t border-border/40 bg-background/50 backdrop-blur-sm mt-auto">
        <div className="container-max flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">C</span>
            </div>
            <div className="text-sm font-medium text-foreground/80">© {new Date().getFullYear()} CalQulate</div>
          </div>
          <div className="text-sm text-muted-foreground">Smart food insights from your grocery cart.</div>
        </div>
      </footer>

      <Drawer open={mobileNavOpen} onOpenChange={setMobileNavOpen} title="Navigation">
        <AppSidebar />
      </Drawer>
    </div>
  );
}
