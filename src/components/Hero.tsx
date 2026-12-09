import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { HERO_METRICS, HERO_POSTER_SRC, HERO_VIDEO_SRC } from '../data/catalog';

export function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <>
      <section className="relative -mt-4 pt-4 bg-pgp-darker text-white overflow-hidden min-h-[560px] h-[calc(100vh-48px)] max-h-[880px] flex flex-col justify-center items-center">
        {/* Dark Plastic Manufacturing Video Background */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          {!videoError ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              poster={HERO_POSTER_SRC}
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover object-center opacity-80"
            >
              <source src={HERO_VIDEO_SRC} type="video/mp4" />
            </video>
          ) : (
            <img
              src={HERO_POSTER_SRC}
              alt="Automated PET plastic blow molding line at A.A. Plastics"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-75"
            />
          )}

          {/* Mild dark atmospheric scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#232222]/50 via-[#232222]/30 to-[#232222]/60" />
        </div>

        {/* Centered Editorial Headline */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-10 xl:px-14 flex flex-col items-center text-center">
          <h1 className="font-serif font-normal text-5xl sm:text-7xl lg:text-[96px] xl:text-[104px] leading-[1.04] tracking-[-0.02em] text-white drop-shadow-[0_4px_28px_rgba(0,0,0,0.75)] text-balance">
            Fired by Imagination,
            <br />
            Molded to Perfection
          </h1>
        </div>

        {/* Bottom-Center Crimson Scroll Anchor */}
        <a
          href="#about"
          aria-label="Scroll to explore"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 w-9 h-9 rounded-full bg-pgp-accent text-white flex items-center justify-center hover:bg-pgp-orange-dark hover:scale-105 transition-all shadow-[0_8px_24px_rgba(156,35,39,0.45)]"
        >
          <ArrowDown className="w-4 h-4" aria-hidden="true" />
        </a>

        {/* Bottom-Right Video Playback Control */}
        {!videoError && (
          <button
            type="button"
            onClick={handleTogglePlayback}
            aria-pressed={!isPlaying}
            className="absolute bottom-5 left-5 z-20 hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 text-xs font-mono text-white/90 hover:bg-black/80 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause Video</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Play Video</span>
              </>
            )}
          </button>
        )}
      </section>

      {/* Full-Width KPI Proof Strip */}
      <div className="bg-white border-b border-pgp-border">
        <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-pgp-border">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="py-6 px-4 flex flex-col items-center lg:items-start text-center lg:text-left gap-1"
            >
              <span className="font-serif text-3xl sm:text-4xl text-pgp-ink tabular-nums">
                {metric.value}
              </span>
              <span className="font-mono text-xs text-pgp-muted uppercase tracking-wider">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
