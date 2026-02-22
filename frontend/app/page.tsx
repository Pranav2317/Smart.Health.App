import Link from "next/link";
import { TiltCard } from "../components/effects/TiltCard";
import { Hero3D } from "../components/three/Hero3D";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-[radial-gradient(1200px_circle_at_20%_15%,hsl(var(--primary)/0.25),transparent_50%),radial-gradient(900px_circle_at_85%_30%,hsl(var(--accent)/0.25),transparent_50%)] shadow-md">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,hsl(var(--background)),hsl(var(--background)/0.4))]" />
        <div className="container-max grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary shadow-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              AI-powered nutrition insights
            </p>
            <h1 className="mt-5 text-balance font-semibold tracking-tight text-foreground [font-size:clamp(2rem,4vw,3.5rem)] leading-[1.05]">
              Smart Food Insights at Your Fingertips
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground [font-size:clamp(1rem,1.6vw,1.125rem)]">
              Snap a photo of your grocery label and CalQulate instantly breaks down the nutrition facts for smarter eating.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/upload"
                className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-primary px-8 text-sm font-bold text-primary-foreground shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:flex-none"
              >
                Try it now
              </Link>
              <Link
                href="/about"
                className="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm px-8 text-sm font-bold text-foreground shadow-sm transition-all duration-300 hover:scale-[1.02] hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:flex-none"
              >
                Learn more
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 text-xs text-muted-foreground sm:max-w-md">
              <div className="rounded-lg border border-border bg-card/60 p-3 shadow-sm">
                <div className="text-sm font-semibold text-foreground">Fast</div>
                <div className="mt-1">Seconds to results</div>
              </div>
              <div className="rounded-lg border border-border bg-card/60 p-3 shadow-sm">
                <div className="text-sm font-semibold text-foreground">Private</div>
                <div className="mt-1">No storage promise</div>
              </div>
              <div className="rounded-lg border border-border bg-card/60 p-3 shadow-sm">
                <div className="text-sm font-semibold text-foreground">Clear</div>
                <div className="mt-1">Actionable insights</div>
              </div>
            </div>
          </div>

          <div className="relative h-[360px] w-full lg:h-[440px]">
            <div className="absolute inset-0 rounded-2xl border border-border bg-card/30 shadow-md" />
            <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.10),transparent_55%)]" />
            <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-border" />
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

              {/* Lazy-loaded 3D scene (client-only) */}
              <Hero3D className="absolute inset-0 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-6 top-6 h-20 w-20 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute bottom-8 right-10 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
              Smart Health views
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
              Three quick ways to interpret a nutrition label, depending on your goal.
            </p>
          </div>
          <Link
            href="/upload"
            className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
          >
            Try with your label
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {(
            [
              {
                title: "Sugar view",
                icon: "🩸",
                desc: "Great for diabetes-friendly choices and daily sugar control.",
                points: ["Added sugar", "Total carbs", "Calories"],
              },
              {
                title: "Heart view",
                icon: "❤️",
                desc: "Focus on sodium and fats for heart-conscious decisions.",
                points: ["Sodium", "Saturated fat", "Cholesterol"],
              },
              {
                title: "Fitness view",
                icon: "💪",
                desc: "Helpful when comparing protein, calories, and portions.",
                points: ["Protein", "Calories", "Serving size"],
              },
            ] as const
          ).map((card) => (
            <Link
              key={card.title}
              href="/upload"
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={`${card.title} (open upload)`}
            >
              <div className="flex items-start gap-4">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl text-primary shadow-sm transition-transform duration-300 group-hover:scale-105"
                  aria-hidden="true"
                >
                  {card.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-base font-bold text-foreground">{card.title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{card.desc}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-2 text-sm text-muted-foreground">
                {card.points.map((p) => (
                  <div key={p} className="flex items-center justify-between rounded-lg border border-border/60 bg-background/50 px-3 py-2">
                    <span className="font-medium text-foreground/90">{p}</span>
                    <span className="text-xs">View</span>
                  </div>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">Why CalQulate</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            A clean workflow that turns confusing labels into quick, usable guidance.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Feature cards */}
          {(
            [
              {
                title: "Instant analysis",
                desc: "AI reads your label in seconds — no manual input required.",
                icon: "⚡",
              },
              {
                title: "Nutritional breakdown",
                desc: "Get insights on sugar, calories, fat, and vitamins, simplified.",
                icon: "📊",
              },
              {
                title: "Privacy-first",
                desc: "Your data is never stored — CalQulate processes it securely in real-time.",
                icon: "🔐",
              },
            ] as const
          ).map((f) => (
            <TiltCard key={f.title} className="rounded-2xl">
              <div className="p-8">
                <div className="flex flex-col gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary text-2xl shadow-sm"
                    aria-hidden="true"
                  >
                    {f.icon}
                  </div>
                  <div>
                    <div className="text-lg font-bold text-foreground">{f.title}</div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card shadow-sm">
        <div className="container-max py-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">How it works</h2>
              <p className="mt-2 text-sm text-muted-foreground">Three steps. Zero friction.</p>
            </div>
            <Link
              href="/upload"
              className="inline-flex h-10 items-center justify-center rounded-md bg-secondary px-4 text-sm font-semibold text-secondary-foreground hover:bg-secondary/70 transition-colors"
            >
              Start with an upload
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {(
              [
                { title: "Snap a photo", desc: "Take a clear picture of the food label using your phone.", icon: "📸" },
                { title: "Upload instantly", desc: "Drop the image into CalQulate — no signup or typing needed.", icon: "☁️" },
                { title: "Get insights", desc: "We’ll show you the nutrition facts in a clean, digestible format.", icon: "✅" },
              ] as const
            ).map((s, idx) => (
              <div key={s.title} className="group rounded-2xl border border-border/50 bg-background/50 backdrop-blur-sm p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:bg-muted/30 hover:-translate-y-1">
                <div className="flex flex-col gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary text-2xl shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground" aria-hidden="true">
                    {s.icon}
                  </div>
                  <div>
                    <div className="text-base font-bold text-foreground">{idx + 1}. {s.title}</div>
                    <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-2xl border border-border bg-[linear-gradient(180deg,hsl(var(--primary)),hsl(var(--primary)/0.85))] text-primary-foreground shadow-md">
        <div className="container-max py-12">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              Make informed food choices — effortlessly
            </h2>
            <p className="mt-3 text-primary-foreground/80">
              CalQulate gives you real-time nutrition breakdowns from food labels — no manual input, no stress.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/upload"
                className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-card px-8 text-sm font-bold text-foreground shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-white hover:shadow-lg sm:flex-none"
              >
                Upload a label
              </Link>
              <Link
                href="/about"
                className="inline-flex h-12 flex-1 items-center justify-center rounded-xl border border-white/20 bg-primary-foreground/10 backdrop-blur-sm px-8 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-white/20 sm:flex-none"
              >
                About CalQulate
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      </section>
    </div>
  );
}
