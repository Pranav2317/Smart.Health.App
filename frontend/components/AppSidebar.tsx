import Link from "next/link";
import { ActiveLink } from "./ActiveLink";

export function AppSidebar() {
  return (
    <aside className="h-full w-full">
      <div className="flex items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="text-base font-semibold tracking-tight text-foreground">
          CalQulate
        </Link>
        <span className="rounded-md border border-border bg-muted px-2 py-1 text-xs text-muted-foreground">
          Smart Health
        </span>
      </div>

      <nav className="flex flex-col gap-1 px-2">
        <ActiveLink href="/">Home</ActiveLink>
        <ActiveLink href="/upload">Upload</ActiveLink>
        <ActiveLink href="/about">About</ActiveLink>
      </nav>

      <div className="mt-6 px-4">
        <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
          <div className="text-sm font-semibold">Quick tip</div>
          <p className="mt-1 text-sm text-muted-foreground">
            Use a well-lit photo and keep the label flat for best results.
          </p>
        </div>
      </div>
    </aside>
  );
}
