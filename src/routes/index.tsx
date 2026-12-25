import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Layers,
  Target,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { YoutubeHero } from "@/components/youtube-latest";

export const Route = createFileRoute("/")({
  component: Home,
});

const PEDAGOGY_PILLARS = [
  {
    id: "concept",
    num: "01",
    title: "Concept Architecture",
    subtitle: "Zero rote memorisation",
    summary:
      "Every chapter is broken into intuitive visual steps—from foundational definitions to board-level problem solving.",
    badge: "Core Method",
    highlights: [
      "First-principles derivations before formulas",
      "5-minute rapid one-shot revision maps",
      "Bilingual clarity (Odia & English)",
    ],
    previewTitle: "How a Class 10 chapter is taught",
    previewSteps: [
      { step: "Step 1", label: "Core Intuition", detail: "Real-world model & visual diagram" },
      { step: "Step 2", label: "Pattern Drills", detail: "4–6 graded solved examples" },
      { step: "Step 3", label: "Board Blueprint", detail: "Previous-year & expected questions" },
    ],
  },
  {
    id: "mentorship",
    num: "02",
    title: "Guided Mentorship",
    subtitle: "Small-batch accountability",
    summary:
      "Focused batch sizes ensure every student gets personal doubt resolution, pacing checks, and honest feedback.",
    badge: "Weekly Cadence",
    highlights: [
      "Dedicated weekly doubt-clearing clinics",
      "Structured 90-day board exam sprint",
      "Direct guidance from Pruthwiraj Behera",
    ],
    previewTitle: "Weekly student rhythm",
    previewSteps: [
      { step: "Mon–Thu", label: "Concept Blocks", detail: "Core syllabus & guided practice" },
      { step: "Friday", label: "Doubt Clinic", detail: "1-on-1 question troubleshooting" },
      { step: "Saturday", label: "Timed Mock", detail: "Exam-hall speed & accuracy check" },
    ],
  },
  {
    id: "vault",
    num: "03",
    title: "Exam-Ready Study Vault",
    subtitle: "Structured chapter PDFs",
    summary:
      "Clean, chapter-wise PDF notes curated by faculty—ready to download for offline revision on any device.",
    badge: "Instant Access",
    highlights: [
      "Class-wise organized PDFs (Classes 8–10)",
      "Crisp formula sheets & half-yearly banks",
      "Zero clutter, printable formatting",
    ],
    previewTitle: "Ready in the Study Vault",
    previewSteps: [
      { step: "Class 10", label: "Board Track", detail: "Mathematics, Science & Revision Sets" },
      { step: "Class 9", label: "Bridge Track", detail: "Foundation notes & chapter banks" },
      { step: "Class 8", label: "Entrance Prep", detail: "Adarsha, Navodaya & Half-Yearly" },
    ],
  },
];

const TRACKS = [
  {
    id: "class-10",
    tag: "Board Exam Track",
    title: "Class 10 BSE Odisha",
    description:
      "Complete syllabus coverage with 90-day sprint plans, one-shot revisions, and chapter-wise PDF notes.",
    subjects: ["Mathematics", "Physical Science", "Life Science", "One-Shot Revisions"],
    stat: "95% Distinction Target",
  },
  {
    id: "foundation",
    tag: "Foundation Track",
    title: "Classes 8 & 9",
    description:
      "Strong conceptual groundwork in Maths and Science so students enter Class 10 confident and ahead.",
    subjects: ["Algebra & Geometry", "Half-Yearly Banks", "Concept Workbooks"],
    stat: "Concept Mastery",
  },
  {
    id: "entrance",
    tag: "Competitive Track",
    title: "Adarsha & Navodaya",
    description:
      "Fast mental-math techniques, divisibility tricks, and timed aptitude drills for entrance success.",
    subjects: ["Mental Ability", "Speed Arithmetic", "Model Papers"],
    stat: "Speed & Accuracy",
  },
];

function Home() {
  const [activePillarId, setActivePillarId] = useState(PEDAGOGY_PILLARS[0].id);
  const [selectedTrackId, setSelectedTrackId] = useState(TRACKS[0].id);

  const activePillar =
    PEDAGOGY_PILLARS.find((p) => p.id === activePillarId) ?? PEDAGOGY_PILLARS[0];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-foreground">
      <SiteHeader />

      {/* Editorial Light Hero */}
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-[#FAF9F6] px-3.5 py-1.5 text-xs font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-gold" />
              BSE Odisha • Classes 8–10 • Adarsha &amp; Navodaya
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] text-primary sm:text-5xl lg:text-[3.5rem]">
              Rise beyond scores.{" "}
              <span className="text-gradient-gold">Reach the next rank.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Founded by <strong className="font-semibold text-foreground">Pruthwiraj Behera</strong>,
              NXT Rank combines disciplined classroom mentorship with structured, downloadable
              study notes—built for clarity and real exam outcomes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/downloads"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary-glow"
              >
                <Download className="h-4 w-4" />
                Open Study Vault
              </Link>
              <Link
                to="/faculty"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-secondary"
              >
                Meet the Faculty
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Clean Architectural Metrics Strip */}
            <dl className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-[#FAF9F6] p-4">
              {[
                { k: "1,500+", v: "Students mentored" },
                { k: "8–10", v: "Core classes" },
                { k: "95%", v: "Distinction rate" },
              ].map((s) => (
                <div key={s.v} className="px-3 first:pl-1 last:pr-1">
                  <dt className="font-display text-2xl font-bold text-primary sm:text-3xl">
                    {s.k}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-muted-foreground">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <YoutubeHero />
          </div>
        </div>
      </section>

      {/* Interactive Pedagogy Explorer (Replaces generic 1-2-3 boxes) */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              The NXT Rank Method
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-primary sm:text-4xl">
              How every student builds exam mastery.
            </h2>
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            Click a pillar to explore how it works
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          {/* Interactive Selector List */}
          <div className="flex flex-col gap-3">
            {PEDAGOGY_PILLARS.map((pillar) => {
              const active = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`group flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-5 text-left transition duration-200 ${
                    active
                      ? "border-primary/40 bg-white shadow-elegant"
                      : "border-border bg-white/60 hover:border-border hover:bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold transition ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-primary group-hover:bg-accent"
                    }`}
                  >
                    {pillar.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-primary">
                        {pillar.title}
                      </h3>
                      <span className="text-[11px] font-semibold text-gold">
                        {pillar.subtitle}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {pillar.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Detail Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-border bg-white p-6 shadow-elegant sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  <Layers className="h-4 w-4 text-gold" />
                  {activePillar.previewTitle}
                </span>
                <span className="rounded-full border border-border bg-[#FAF9F6] px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                  {activePillar.badge}
                </span>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {activePillar.previewSteps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-2xl border border-border bg-[#FAF9F6] p-4 transition hover:border-primary/30 hover:bg-white"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-gold">
                      {s.step}
                    </div>
                    <div className="mt-1.5 font-display text-base font-bold text-primary">
                      {s.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                {activePillar.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FAF9F6] p-4 border border-border">
              <div className="text-xs text-muted-foreground">
                Ready to see the notes in action?
              </div>
              <Link
                to="/downloads"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                Browse Study Vault
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Academic Tracks */}
      <section className="border-y border-border bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Academic Programs
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-primary sm:text-4xl">
              Focused tracks for every milestone.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TRACKS.map((track) => {
              const selected = selectedTrackId === track.id;
              return (
                <div
                  key={track.id}
                  onMouseEnter={() => setSelectedTrackId(track.id)}
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`flex cursor-pointer flex-col justify-between rounded-3xl border p-7 transition duration-300 ${
                    selected
                      ? "border-primary/40 bg-[#FAF9F6] shadow-elegant"
                      : "border-border bg-white shadow-2xs hover:border-primary/25"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-border bg-white px-3 py-1 text-[11px] font-semibold text-primary">
                        {track.tag}
                      </span>
                      <span className="text-[11px] font-semibold text-gold">{track.stat}</span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold text-primary">
                      {track.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {track.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {track.subjects.map((subj) => (
                        <span
                          key={subj}
                          className="rounded-lg border border-border bg-white px-2.5 py-1 text-xs font-medium text-foreground"
                        >
                          {subj}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-border pt-4">
                    <Link
                      to="/downloads"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition hover:gap-2"
                    >
                      Access study materials
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Light-Themed Editorial CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-white p-8 shadow-elegant sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                <Target className="h-3.5 w-3.5" />
                Start Preparing Today
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-primary sm:text-4xl">
                Everything you need to prepare like a topper.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Download chapter-wise notes, formula sheets, and exam-oriented practice PDFs
                curated by NXT Rank faculty.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/downloads"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary-glow"
                >
                  <Download className="h-4 w-4" />
                  Download PDFs
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-[#FAF9F6] px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-secondary"
                >
                  About NXT Rank
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: FileText, label: "Chapter PDFs", sub: "Offline-ready" },
                { icon: BookOpen, label: "BSE Odisha", sub: "Class 8–10" },
                { icon: CalendarCheck, label: "90-Day Plans", sub: "Board focused" },
                { icon: GraduationCap, label: "Faculty Notes", sub: "Exam-tested" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border bg-[#FAF9F6] p-4 transition hover:border-primary/30 hover:bg-white"
                >
                  <item.icon className="h-5 w-5 text-gold" />
                  <div className="mt-3 font-display text-sm font-bold text-primary">
                    {item.label}
                  </div>
                  <div className="text-xs text-muted-foreground">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
