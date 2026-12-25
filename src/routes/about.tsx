import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight, Compass, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

const logo = { url: "/nxtranklogo.png" };

export const Route = createFileRoute("/about")({
  component: About,
});

const PRINCIPLES = [
  {
    id: "mission",
    icon: Compass,
    title: "Our Mission",
    tag: "Purpose",
    summary:
      "To guide every learner toward their highest possible rank through structured, values-driven coaching.",
    detail:
      "We focus on clarity over speed—ensuring foundational gaps are closed early so students approach board and entrance exams with calm confidence.",
  },
  {
    id: "vision",
    icon: Sparkles,
    title: "Our Vision",
    tag: "Standard",
    summary:
      "To be the region's most trusted academic academy—recognised for teaching quality, integrity, and consistent results.",
    detail:
      "Every lecture, note, and practice sheet is held to a strict editorial standard so families know they can rely on NXT Rank.",
  },
  {
    id: "promise",
    icon: ShieldCheck,
    title: "Our Promise",
    tag: "Accountability",
    summary:
      "Honest teaching, disciplined practice, and study material you can genuinely rely on.",
    detail:
      "No shortcuts or inflated claims—just steady weekly progress, transparent feedback, and exam-tested resources.",
  },
  {
    id: "approach",
    icon: HeartHandshake,
    title: "Our Approach",
    tag: "Pedagogy",
    summary:
      "Small batches, personal mentorship, and modern digital resources—the way learning should feel.",
    detail:
      "Combining classroom warmth with accessible YouTube lectures and downloadable PDFs for seamless revision at home.",
  },
];

function About() {
  const [activeId, setActiveId] = useState(PRINCIPLES[0].id);
  const active = PRINCIPLES.find((p) => p.id === activeId) ?? PRINCIPLES[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-22">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Our Story
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-primary sm:text-5xl">
            Built on discipline.{" "}
            <span className="text-gradient-gold">Driven by results.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            NXT Rank is a modern coaching institute committed to raising the standard of school
            education—combining clear teaching, focused mentorship, and structured practice.
          </p>
        </div>
      </section>

      {/* Founder's Note */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-border bg-white p-8 shadow-elegant sm:p-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:items-center">
          <div className="mx-auto flex flex-col items-center text-center lg:mx-0">
            <img
              src={logo.url}
              alt="Pruthwiraj Behera"
              className="h-36 w-36 rounded-full border-2 border-gold/40 object-cover shadow-soft"
            />
            <div className="mt-5 font-display text-xl font-bold text-primary">
              Pruthwiraj Behera
            </div>
            <div className="mt-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Founder &amp; Director
            </div>
          </div>

          <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Founder&apos;s Note
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-primary sm:text-3xl">
              A message from the founder
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              &ldquo;I started NXT Rank with one belief—that every student deserves the clarity,
              structure, and mentorship that turns effort into rank. We combine the warmth of a
              classroom with the precision of a training academy, so students not only learn, but
              rise. Welcome to NXT Rank.&rdquo;
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm font-semibold text-primary">— Pruthwiraj Behera</span>
              <Link
                to="/faculty"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                View Faculty Profile
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Principles Explorer */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              What Guides Us
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-primary sm:text-3xl">
              Core Principles
            </h2>
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            Select a principle to read more
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {PRINCIPLES.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-primary/40 bg-white shadow-soft"
                      : "border-border bg-white/60 hover:bg-white"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-gold"
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-primary">
                        {item.title}
                      </h3>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {item.tag}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-border bg-white p-8 shadow-elegant">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-[#FAF9F6] px-3 py-1 text-xs font-semibold text-gold">
                <active.icon className="h-3.5 w-3.5" />
                {active.tag}
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-primary sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-3 text-base font-medium leading-relaxed text-foreground">
                {active.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{active.detail}</p>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <Link
                to="/downloads"
                className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
              >
                Explore Study Vault
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
