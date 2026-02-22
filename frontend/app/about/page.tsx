import Link from "next/link";

export const metadata = {
  title: "About – CalQulate",
  description: "Learn about the mission and technology behind CalQulate.",
};

export default function AboutPage() {
  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-border bg-card shadow-sm">
        <div className="container-max py-10">
          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-xs text-muted-foreground">
              About
            </p>
            <h1 className="mt-4 text-balance font-semibold tracking-tight [font-size:clamp(1.9rem,3vw,3rem)] leading-[1.1]">
              About CalQulate
            </h1>
            <p className="mt-3 max-w-2xl text-muted-foreground [font-size:clamp(1rem,1.4vw,1.125rem)]">
              Empowering healthier decisions through intelligent food analysis.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/upload"
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                Try CalQulate now
              </Link>
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-background px-5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-muted"
              >
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-background shadow-sm">
        <div className="container-max py-10">
          <div className="mx-auto max-w-5xl space-y-10 text-base leading-relaxed text-foreground">
        <section>
          <h2 className="text-lg font-semibold tracking-tight">What is CalQulate?</h2>
          <p className="mt-2 text-muted-foreground">
            <strong className="text-foreground">CalQulate</strong> is an AI-powered nutrition assistant that allows you to
            instantly analyze food label images. Whether you're shopping at a store or reviewing
            pantry items, just upload a photo and get a detailed breakdown of calories, fats,
            sugars, vitamins, and other key nutrients.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold tracking-tight">Our Mission</h2>
          <p className="mt-2 text-muted-foreground">
            We believe that nutrition should be <strong className="text-foreground">transparent, accessible, and actionable</strong>.
            CalQulate was created to simplify how people understand what they eat. Our goal is to make
            healthy choices easier by using technology to break down complex nutrition facts into
            clear and useful insights.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold tracking-tight">How It Works</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
            <li>Take or upload a photo of any food label (ingredient list or nutrition chart).</li>
            <li>Our AI extracts and interprets key nutrients from the label.</li>
            <li>We instantly generate a health assessment and personalized dietary advice.</li>
            <li>No data is stored — everything runs in real time with a privacy-first design.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold tracking-tight">Why Use CalQulate?</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
            <li><strong className="text-foreground">Fast & Easy</strong> – No signup required. Just upload and get results instantly.</li>
            <li><strong className="text-foreground">Smart Analysis</strong> – Backed by AI for meaningful, contextual insights.</li>
            <li><strong className="text-foreground">Health-Conscious</strong> – Designed for diabetics, athletes, families, and everyday users.</li>
            <li><strong className="text-foreground">Educational</strong> – Learn how different nutrients affect your health.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold tracking-tight">Privacy Commitment</h2>
          <p className="mt-2 text-muted-foreground">
            We never store your photos or personal data. All processing is done in real time and discarded
            immediately after generating your nutrition report. Your privacy and security are at the heart of everything we do.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold tracking-tight">Made With Purpose</h2>
          <p className="mt-2 text-muted-foreground">
            CalQulate is built by a team of developers, nutrition advocates, and AI researchers with a passion
            for making health data accessible. Whether you're counting macros or just curious about what's in your food —
            we’ve got your back.
          </p>
        </section>
          </div>
        </div>
      </div>
    </section>
  );
}
