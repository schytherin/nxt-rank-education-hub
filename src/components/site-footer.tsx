import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const logo = { url: "/nxtranklogo.png" };

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={logo.url}
              alt="NXT Rank"
              className="h-10 w-10 rounded-full border border-border object-cover"
            />
            <div>
              <span className="font-display text-lg font-bold text-primary">NXT Rank</span>
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Excellence in Learning
              </div>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            An academic coaching institute guiding students across Classes 8–10 and entrance
            tracks with structured mentorship and exam-ready notes.
          </p>
          <p className="mt-4 text-xs font-medium text-foreground">
            Founder & Director — <span className="text-primary">Pruthwiraj Behera</span>
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Navigation
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-foreground/80">
            <li>
              <Link to="/" className="transition hover:text-primary">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link to="/faculty" className="transition hover:text-primary">
                Faculty
              </Link>
            </li>
            <li>
              <Link to="/downloads" className="transition hover:text-primary">
                Study Vault (PDFs)
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Connect
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-foreground/80">
            <li>
              <a
                href="https://www.youtube.com/@nxt-rank"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-primary"
              >
                YouTube — @nxt-rank
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
            </li>
            <li>
              <Link to="/admin" className="transition hover:text-primary">
                Admin Portal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} NXT Rank. All rights reserved.</span>
          <span>BSE Odisha • Classes 8–10 • Adarsha & Navodaya</span>
        </div>
      </div>
    </footer>
  );
}
