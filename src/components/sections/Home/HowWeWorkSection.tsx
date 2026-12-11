import { useState } from "react";

interface HowWeWorkSectionProps {
  youtubeId?: string;
  poster?: string;
}

const HowWeWorkSection = ({
  youtubeId = "YOUR_YOUTUBE_VIDEO_ID",
  poster = "/images/office-work-poster.png",
}: HowWeWorkSectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [posterError, setPosterError] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  return (
    <section className="w-full px-6 pt-4 md:px-0">
      <div className="mx-auto max-w-[1500px]">
        <div className="group relative aspect-[1.78/1] w-full overflow-hidden rounded-[24px] bg-[#252522] md:rounded-[32px]">
          {/* YouTube Video */}
          {isPlaying && (
            <iframe
              className="absolute inset-0 z-30 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title="How We Work - Genovix"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}

          {/* Poster Background */}
          {!isPlaying && (
            <>
              {!posterError ? (
                <img
                  src={poster}
                  alt="Genovix How We Work video preview"
                  onError={() => setPosterError(true)}
                  className="absolute inset-[-3%] h-[106%] w-[106%] object-cover blur-[7px] brightness-[0.55]"
                />
              ) : (
                <div className="absolute inset-0 bg-[#252522]" />
              )}

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/30" />

              {/* Genovix Logo */}
              <div className="absolute left-6 top-6 z-10 flex items-center gap-2 text-white md:left-10 md:top-10">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white">
                  <span className="text-sm font-bold text-[#ac7fb9]">✿</span>
                </span>

                <span className="text-xl font-semibold tracking-tight">
                  Genovix<span className="text-xs align-top">™</span>
                </span>
              </div>

              {/* Play Button */}
              <button
                type="button"
                onClick={handlePlay}
                aria-label="Play How We Work video"
                className="absolute left-1/2 top-1/2 z-20 flex h-[66px] w-[66px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/30 text-white shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white/50 md:h-[72px] md:w-[72px]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="ml-1 h-7 w-7 fill-current"
                  aria-hidden="true"
                >
                  <path d="M7 4.8c0-.8.9-1.3 1.6-.9l11 7.1a1.2 1.2 0 0 1 0 2L8.6 20.1c-.7.4-1.6-.1-1.6-.9V4.8Z" />
                </svg>
              </button>

              {/* Bottom Content */}
              <div className="absolute bottom-7 left-6 z-10 text-white md:bottom-10 md:left-10">
                <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/30 px-3 py-1 text-[10px] font-medium backdrop-blur-md md:text-xs">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3 w-3"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  1:25
                </span>

                <h2 className="text-[clamp(32px,3.5vw,54px)] font-medium leading-none tracking-[-0.065em]">
                  How we work
                </h2>

                <p className="mt-2 text-[11px] font-medium text-white/80 md:text-xs">
                  See our process in under 90 seconds
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default HowWeWorkSection;
