import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ChevronDown,
  Download,
  FileText,
  Loader2,
  Lock,
  Search,
  X,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  loadClasses,
  formatDownloadUrl,
  defaultClasses,
  type ClassData,
} from "@/lib/subjects-store";

export const Route = createFileRoute("/downloads")({
  component: Downloads,
});

function Downloads() {
  const [classes, setClasses] = useState<ClassData[]>(defaultClasses);
  const [activeClass, setActiveClass] = useState(10);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    loadClasses()
      .then((data) => {
        setClasses(data);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const current = classes.find((c) => c.classNum === activeClass);

  const filteredSubjects = useMemo(() => {
    if (!current) return [];
    const q = query.trim().toLowerCase();
    if (!q) return current.subjects;
    return current.subjects.filter((s) => {
      const subjectMatch = s.name.toLowerCase().includes(q);
      const chapterMatch = s.chapters?.some((ch) =>
        (ch.name || "").toLowerCase().includes(q),
      );
      return subjectMatch || chapterMatch;
    });
  }, [current, query]);

  const toggleSubject = (id: string) => {
    setCollapsedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-foreground">
      <SiteHeader />

      {/* Editorial Header */}
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 lg:px-8 lg:py-18">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-[#FAF9F6] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Study Vault
          </span>
          <h1 className="mt-4 font-display text-4xl font-bold text-primary sm:text-5xl">
            PDF Downloads
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            Select your class and download chapter-wise notes curated by NXT Rank faculty.
          </p>
        </div>
      </section>

      {/* Class Selector */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-white p-4 shadow-soft sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span>Select a class</span>
            {loading && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium lowercase tracking-normal text-primary">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> syncing materials...
              </span>
            )}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-12">
            {classes.map((c) => {
              const active = c.classNum === activeClass;
              const enabled = c.enabled;
              return (
                <button
                  key={c.classNum}
                  onClick={() => {
                    if (enabled) {
                      setActiveClass(c.classNum);
                      setQuery("");
                    }
                  }}
                  disabled={!enabled}
                  className={`relative rounded-2xl border px-2 py-3.5 text-center transition ${
                    active
                      ? "cursor-pointer border-primary bg-primary text-primary-foreground shadow-soft"
                      : enabled
                        ? "cursor-pointer border-border bg-[#FAF9F6] text-foreground hover:border-primary/40 hover:bg-white"
                        : "cursor-not-allowed border-border/60 bg-secondary/40 text-muted-foreground/45"
                  }`}
                >
                  <div className="font-display text-lg font-bold">{c.classNum}</div>
                  <div className="mt-0.5 text-[10px] font-medium uppercase tracking-wider">
                    Class
                  </div>
                  {!enabled && <Lock className="absolute right-1.5 top-1.5 h-3 w-3" />}
                  {enabled && !active && (
                    <span className="absolute -top-1.5 right-1.5 rounded-full bg-gold px-1.5 text-[9px] font-bold text-white">
                      NEW
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subjects & Chapters */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {current && !current.enabled ? (
          <div className="rounded-3xl border border-dashed border-border bg-white p-14 text-center">
            <Lock className="mx-auto h-8 w-8 text-muted-foreground" />
            <h2 className="mt-4 font-display text-2xl font-bold text-primary">Coming soon</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Study material for this class will be published shortly.
            </p>
          </div>
        ) : current ? (
          <>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="min-w-0">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Available now
                </span>
                <div className="mt-1 flex items-center gap-3">
                  <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">
                    {current.label} Subjects
                  </h2>
                  <span className="rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-primary">
                    {current.subjects.length} subjects
                  </span>
                </div>
              </div>

              {/* Live Search Filter */}
              {current.subjects.length > 0 && (
                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter subjects or chapters..."
                    className="w-full rounded-full border border-border bg-white py-2 pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSubjects.map((s) => {
                const isCollapsed = !!collapsedIds[s.id];
                const chapterCount = s.chapters?.length ?? 0;

                return (
                  <div
                    key={s.id}
                    className="flex flex-col rounded-2xl border border-border bg-white p-6 shadow-soft transition hover:border-primary/30 hover:shadow-elegant"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-[#FAF9F6] text-primary">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full border border-border bg-[#FAF9F6] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {chapterCount > 0 ? `${chapterCount} chapters` : "PDF"}
                        </span>
                        {chapterCount > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleSubject(s.id)}
                            aria-label={isCollapsed ? "Expand chapters" : "Collapse chapters"}
                            className="cursor-pointer rounded-full border border-border bg-[#FAF9F6] p-1 text-muted-foreground transition hover:text-primary"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                isCollapsed ? "-rotate-90" : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-primary">
                      {s.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Chapter-wise notes &amp; practice
                    </p>

                    {!isCollapsed && (
                      <div className="mt-5 flex flex-col gap-2">
                        {s.chapters && s.chapters.length > 0 ? (
                          s.chapters.map((ch, idx) => (
                            <div
                              key={ch.id}
                              className="flex items-center justify-between gap-2 rounded-xl border border-border/80 bg-[#FAF9F6] p-2.5 transition hover:border-primary/25 hover:bg-white"
                            >
                              <span
                                className="flex-1 truncate text-sm font-medium text-foreground"
                                title={ch.name || `Chapter ${idx + 1}`}
                              >
                                {ch.name || `Chapter ${idx + 1}`}
                              </span>
                              {ch.url ? (
                                <a
                                  href={formatDownloadUrl(ch.url)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition hover:bg-primary-glow"
                                >
                                  <Download className="h-3 w-3" />
                                  Download
                                </a>
                              ) : (
                                <span className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full border border-dashed border-border bg-white px-3 py-1.5 text-xs font-semibold text-muted-foreground">
                                  <Lock className="h-3 w-3" />
                                  Soon
                                </span>
                              )}
                            </div>
                          ))
                        ) : s.url ? (
                          <a
                            href={formatDownloadUrl(s.url)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-2xs transition hover:bg-primary-glow"
                          >
                            <Download className="h-4 w-4" />
                            Download PDF
                          </a>
                        ) : (
                          <button
                            disabled
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-border bg-[#FAF9F6] px-4 py-2.5 text-sm font-semibold text-muted-foreground"
                          >
                            <Lock className="h-4 w-4" />
                            Material coming soon
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredSubjects.length === 0 && (
                <div className="col-span-full rounded-2xl border border-dashed border-border bg-white p-10 text-center text-sm text-muted-foreground">
                  {loading ? (
                    <div className="flex items-center justify-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin text-primary" /> Loading subjects...
                    </div>
                  ) : query ? (
                    `No subjects or chapters matching "${query}".`
                  ) : (
                    "No subjects added yet."
                  )}
                </div>
              )}
            </div>
          </>
        ) : null}
      </section>

      <SiteFooter />
    </div>
  );
}
