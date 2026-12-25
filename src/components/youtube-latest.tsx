import { useEffect, useState } from "react";
import { Play, ArrowUpRight, MonitorPlay, ExternalLink } from "lucide-react";

type Video = { id: string; title: string; thumbnail: string; published: string };

const CHANNEL_HANDLE = "nxt-rank";
const CHANNEL_ID = "UCym6sjV5B-6nUaxlV1ZjqbQ";
const CHANNEL_URL = `https://www.youtube.com/@${CHANNEL_HANDLE}`;

const FALLBACK_VIDEOS: Video[] = [
  {
    id: "3j3wWCHzJww",
    title:
      "Class 10 Board Exam | LAST 90 DAYS Strategy | 90 Days Complete Preparation Plan | BSE Odisha",
    thumbnail: "https://i.ytimg.com/vi/3j3wWCHzJww/hqdefault.jpg",
    published: new Date().toISOString(),
  },
  {
    id: "zq5mrCe3Uzg",
    title: "Divisibility Test Tricks in 30 Minutes | Adarsha & Navodaya Entrance",
    thumbnail: "https://i.ytimg.com/vi/zq5mrCe3Uzg/hqdefault.jpg",
    published: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: "9k_LaCX7QM0",
    title: "ଅଷ୍ଟମ Half Yearly ଗଣିତ ପ୍ରଶ୍ନ ଉତ୍ତର | Class 8 Maths Important Questions | Half Yearly Exam",
    thumbnail: "https://i.ytimg.com/vi/9k_LaCX7QM0/hqdefault.jpg",
    published: new Date(Date.now() - 86400000 * 7).toISOString(),
  },
  {
    id: "fSrIaOFaShk",
    title: "ଦଶମ Half Yearly | ମାନବ ଚକ୍ଷୁ ଓ ବର୍ଣ୍ଣଜଗତ | 5 Minutes One Shot | BSE Odisha Class 10",
    thumbnail: "https://i.ytimg.com/vi/fSrIaOFaShk/hqdefault.jpg",
    published: new Date(Date.now() - 86400000 * 14).toISOString(),
  },
];

async function fetchLatestVideos(): Promise<Video[]> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(feedUrl)}`;

    const feedRes = await fetch(proxyUrl, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!feedRes.ok) throw new Error("Proxy error");
    const feedJson = (await feedRes.json()) as { contents: string };
    const xml = feedJson.contents ?? "";

    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
    if (entries.length === 0) throw new Error("No entries");

    return entries.slice(0, 4).map((e) => {
      const idMatch = e.match(/<yt:videoId>(.*?)<\/yt:videoId>/);
      const titleMatch = e.match(/<title>(.*?)<\/title>/);
      const pubMatch = e.match(/<published>(.*?)<\/published>/);
      const id = idMatch ? idMatch[1] : "";
      return {
        id,
        title: titleMatch ? titleMatch[1].replace(/&amp;/g, "&") : "",
        published: pubMatch ? pubMatch[1] : "",
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      };
    });
  } catch {
    return FALLBACK_VIDEOS;
  }
}

export function YoutubeLatest() {
  const [videos, setVideos] = useState<Video[]>(FALLBACK_VIDEOS);

  useEffect(() => {
    let cancelled = false;
    fetchLatestVideos().then((v) => {
      if (!cancelled && v && v.length > 0) {
        setVideos(v);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Watch &amp; Learn
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-primary sm:text-4xl">
            Latest from our YouTube
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Fresh lectures, exam strategies, and rank-boosting sessions.
          </p>
        </div>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-primary shadow-2xs transition hover:border-primary/40 hover:bg-accent sm:text-sm"
        >
          Visit channel
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {videos.map((v) => (
          <a
            key={v.id}
            href={`https://www.youtube.com/watch?v=${v.id}`}
            target="_blank"
            rel="noreferrer"
            className="group overflow-hidden rounded-2xl border border-border bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-elegant"
          >
            <div className="relative aspect-video overflow-hidden bg-secondary">
              <img
                src={v.thumbnail}
                alt={v.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-primary/0 transition group-hover:bg-primary/20">
                <div className="rounded-full bg-white p-3 opacity-0 shadow-lg transition group-hover:opacity-100">
                  <Play className="h-4 w-4 fill-primary text-primary" />
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition group-hover:text-primary">
                {v.title}
              </div>
              <div className="mt-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                {new Date(v.published).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function YoutubeHero() {
  const [videos, setVideos] = useState<Video[]>(FALLBACK_VIDEOS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [inlinePlay, setInlinePlay] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchLatestVideos().then((v) => {
      if (!cancelled && v && v.length > 0) {
        setVideos(v);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const activeVideo = videos[activeIdx] || videos[0];

  const handleSelectVideo = (index: number) => {
    setActiveIdx(index);
    setInlinePlay(false);
  };

  return (
    <div className="relative rounded-3xl border border-border bg-white p-5 shadow-elegant sm:p-6">
      {/* Studio Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600">
            <MonitorPlay className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 font-display text-base font-bold text-primary">
              Lecture Studio
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live Feed
              </span>
            </div>
            <div className="text-[11px] font-medium text-muted-foreground">
              youtube.com/@nxt-rank
            </div>
          </div>
        </div>
        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-border bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
        >
          Channel
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Interactive Player / Preview Frame */}
      <div className="relative mt-4 aspect-video overflow-hidden rounded-2xl border border-border bg-secondary">
        {inlinePlay ? (
          <iframe
            src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
            title={activeVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setInlinePlay(true)}
            className="group relative block h-full w-full cursor-pointer text-left"
          >
            <img
              src={activeVideo.thumbnail}
              alt={activeVideo.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-13 w-13 items-center justify-center rounded-full bg-white text-primary shadow-xl transition duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-primary" />
              </div>
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 text-white">
              <div className="min-w-0">
                <span className="inline-block rounded-md bg-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm">
                  Click to preview lecture
                </span>
                <div className="mt-1 line-clamp-2 text-xs font-semibold leading-snug sm:text-sm">
                  {activeVideo.title}
                </div>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                title="Open on YouTube"
                className="shrink-0 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition hover:bg-white hover:text-primary"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </button>
        )}
      </div>

      {/* Interactive Lecture Selector */}
      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          <span>Select a session</span>
          <span>{videos.slice(0, 3).length} recent</span>
        </div>
        <div className="grid gap-2">
          {videos.slice(0, 3).map((v, i) => {
            const isActive = activeIdx === i;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => handleSelectVideo(i)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border p-2 text-left transition ${
                  isActive
                    ? "border-primary/40 bg-accent/70 shadow-2xs"
                    : "border-border/80 bg-[#FAF9F6] hover:border-border hover:bg-white"
                }`}
              >
                <div className="relative h-11 w-18 shrink-0 overflow-hidden rounded-lg bg-secondary">
                  <img src={v.thumbnail} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <Play className="h-3 w-3 fill-white text-white" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <div
                    className={`truncate text-xs font-semibold ${
                      isActive ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {v.title}
                  </div>
                  <div className="mt-0.5 text-[10px] font-medium text-muted-foreground">
                    BSE Odisha • Class 8–10
                  </div>
                </div>
                {isActive && (
                  <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-primary-foreground">
                    Selected
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
