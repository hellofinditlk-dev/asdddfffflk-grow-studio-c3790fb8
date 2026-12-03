import { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { portfolioVideos } from "@/data/portfolio-videos";

interface PortfolioVideoShowcaseProps {
  variant?: "preview" | "full";
}

const PortfolioVideoShowcase = ({ variant = "preview" }: PortfolioVideoShowcaseProps) => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  return (
    <div className={variant === "full" ? "mb-8 md:mb-10" : "mb-5 md:mb-6"} aria-labelledby={`latest-videos-${variant}`}>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3
            id={`latest-videos-${variant}`}
            className={`${variant === "full" ? "font-heading text-base md:text-lg" : "text-[11px] uppercase tracking-wider"} font-bold text-foreground flex items-center gap-2`}
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary">
              <Play className="w-3 h-3" />
            </span>
            Latest campaign shoot videos
          </h3>
          {variant === "full" && (
            <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
              Tap a video to watch real moments from our corporate, social content and fashion shoots.
            </p>
          )}
        </div>
        <span className="text-[11px] font-medium text-muted-foreground">Tap to watch</span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-3 snap-x snap-mandatory sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0">
        {portfolioVideos.map((video) => {
          const isPlaying = activeVideoId === video.id;

          return (
            <article
              key={video.id}
              className="group min-w-[78vw] max-w-[320px] snap-center overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md sm:min-w-0 sm:max-w-none"
            >
              <div className="relative aspect-[9/16] overflow-hidden bg-secondary">
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                    title={video.title}
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveVideoId(video.id)}
                    className="absolute inset-0 h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                    aria-label={`Play video: ${video.title}`}
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
                      onError={(event) => {
                        const image = event.currentTarget;
                        if (!image.dataset.fallback) {
                          image.dataset.fallback = "true";
                          image.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                        }
                      }}
                      alt={`Video preview: ${video.title}`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-foreground/20 transition-colors group-hover:bg-foreground/10" aria-hidden="true" />
                    <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                    </span>
                    <span className="absolute inset-x-3 bottom-3 rounded-lg bg-background/90 px-3 py-2 text-center text-xs font-semibold text-foreground backdrop-blur-sm">
                      Watch video
                    </span>
                  </button>
                )}
              </div>
              <div className="p-3 md:p-4">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-primary">{video.category}</p>
                <h4 className="text-sm font-semibold leading-snug text-foreground">{video.title}</h4>
                <a
                  href={video.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  Open on YouTube <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default PortfolioVideoShowcase;
