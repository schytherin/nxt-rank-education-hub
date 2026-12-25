import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowUpRight, BookOpen, CheckCircle2, GraduationCap, Users } from "lucide-react";

export const Route = createFileRoute("/faculty")({
  component: Faculty,
});

const PROFILE_TABS = [
  {
    id: "philosophy",
    label: "Teaching Philosophy",
    heading: "Clarity before speed",
    body: "Every mathematical concept is unpacked from first principles—visualized, practiced with graded examples, and connected directly to board and entrance exam patterns.",
    points: [
      "Step-by-step derivations without skipping logic",
      "Bilingual explanations (Odia & English) for total comfort",
      "High-retention 5-minute revision frameworks",
    ],
  },
  {
    id: "focus",
    label: "Subjects & Tracks",
    heading: "Core Mathematics & Exam Strategy",
    body: "Leading classroom and online instruction across BSE Odisha Classes 8–10 along with dedicated mental-ability & arithmetic sessions for Adarsha and Navodaya aspirants.",
    points: [
      "Class 10 Board Mathematics & 90-Day Sprint Plans",
      "Class 8 & 9 Algebra, Geometry & Half-Yearly Prep",
      "Adarsha & Navodaya Speed Arithmetic & Divisibility",
    ],
  },
  {
    id: "mentorship",
    label: "Batch Mentorship",
    heading: "Personal attention in every batch",
    body: "Small-group accountability ensures students never fall behind silently. Weekly doubt clinics and timed tests build exam-hall composure.",
    points: [
      "Weekly doubt-clearing & mistake analysis",
      "Curated chapter-wise PDF notes in the Study Vault",
      "Consistent guidance for students and parents",
    ],
  },
];

function Faculty() {
  const [activeTabId, setActiveTabId] = useState(PROFILE_TABS[0].id);
  const activeTab = PROFILE_TABS.find((t) => t.id === activeTabId) ?? PROFILE_TABS[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-foreground">
      <SiteHeader />

      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            The Mentors
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-primary sm:text-5xl">
            Meet the faculty
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Subject specialists with a shared philosophy—patient teaching, structured learning,
            and unwavering focus on the next rank.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-elegant">
          {/* Top Profile Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-border bg-[#FAF9F6]/60 p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="flex items-center gap-5">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-white font-display text-2xl font-bold text-primary shadow-soft">
                PB
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-gold">
                  Founder &amp; Lead Faculty
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-primary sm:text-3xl">
                  Pruthwiraj Behera
                </h2>
                <p className="mt-1 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <GraduationCap className="h-4 w-4 text-gold" />
                  Mathematics • Classes 8–10 &amp; Entrance Coaching
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href="https://www.youtube.com/@nxt-rank"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-primary shadow-2xs transition hover:border-primary/40 hover:bg-accent"
              >
                Watch Lectures
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/downloads"
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-2xs transition hover:bg-primary-glow"
              >
                Study Notes
              </Link>
            </div>
          </div>

          {/* Interactive Tabs */}
          <div className="border-b border-border px-6 pt-4 sm:px-10">
            <div className="flex flex-wrap gap-2">
              {PROFILE_TABS.map((tab) => {
                const active = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`cursor-pointer border-b-2 px-4 py-3 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Body */}
          <div className="p-8 sm:p-10">
            <h3 className="font-display text-xl font-bold text-primary sm:text-2xl">
              {activeTab.heading}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {activeTab.body}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {activeTab.points.map((pt) => (
                <div
                  key={pt}
                  className="flex items-start gap-2.5 rounded-2xl border border-border bg-[#FAF9F6] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="text-xs font-medium leading-relaxed text-foreground sm:text-sm">
                    {pt}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-gold" />
                <div>
                  <div className="font-display text-lg font-bold text-primary">1,500+</div>
                  <div className="text-xs text-muted-foreground">Students mentored</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-gold" />
                <div>
                  <div className="font-display text-lg font-bold text-primary">BSE Odisha</div>
                  <div className="text-xs text-muted-foreground">Board aligned</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
