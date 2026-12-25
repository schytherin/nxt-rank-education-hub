import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Lock, ArrowUpRight } from "lucide-react";

const logo = { url: "/nxtranklogo.png" };

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/faculty", label: "Faculty" },
  { to: "/downloads", label: "Study Vault" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-[#FAF9F6]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex min-w-0 items-center gap-3">
          <img
            src={logo.url}
            alt="NXT Rank"
            className="h-10 w-10 shrink-0 rounded-full border border-border object-cover shadow-xs transition group-hover:scale-105"
          />
          <div className="min-w-0">
            <div className="truncate font-display text-lg font-bold leading-none text-primary">
              NXT Rank
            </div>
            <div className="mt-1 truncate text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Academic Academy
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border bg-white p-1 shadow-2xs md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-muted-foreground transition hover:text-primary"
              activeProps={{
                className:
                  "rounded-full px-4 py-1.5 text-sm font-semibold bg-primary text-primary-foreground shadow-xs",
              }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/downloads"
            className="hidden items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-primary shadow-2xs transition hover:border-primary/40 hover:bg-accent sm:inline-flex"
          >
            Get Notes
            <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
          </Link>
          <a
            href="https://nxtrank.vercel.app/admin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Admin"
            title="Admin Portal"
            className="rounded-full border border-transparent p-2 text-muted-foreground/60 transition hover:border-border hover:bg-white hover:text-primary"
          >
            <Lock className="h-4 w-4" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border border-border bg-white p-2 text-foreground shadow-2xs md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-white md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-primary"
                activeProps={{
                  className:
                    "rounded-xl px-3.5 py-2.5 text-sm font-semibold bg-primary text-primary-foreground",
                }}
                activeOptions={{ exact: n.to === "/" }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
