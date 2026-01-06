import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export interface Slide {
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  badge?: string;
  ctaText?: string;
  ctaHref?: string;
  bgClass?: string;
}

interface Props {
  slides: Slide[];
  autoPlayMs?: number;
}

export default function Carousel({ slides, autoPlayMs = 3000 }: Props) {
  const [index, setIndex] = useState(0); // visible index for dots
  const [internalIndex, setInternalIndex] = useState(0); // includes clone for seamless loop
  const [paused, setPaused] = useState(false);
  const animatingRef = useRef(false);
  const total = slides.length;
  const navigate = useNavigate();

  const trackSlides = useMemo(() => (total > 0 ? [...slides, slides[0]] : []), [slides, total]);

  const next = () => {
    if (animatingRef.current) return;
    animatingRef.current = true;
    setInternalIndex((i) => i + 1);
    setIndex((i) => (i + 1) % total);
    setTimeout(() => (animatingRef.current = false), 800);
  };
  const prev = () => {
    if (animatingRef.current) return;
    animatingRef.current = true;
    // Move left but avoid reverse wrap animations; do not wrap when at first
    setInternalIndex((i) => Math.max(0, i - 1));
    setIndex((i) => Math.max(0, i - 1));
    setTimeout(() => (animatingRef.current = false), 800);
  };

  useEffect(() => {
    if (total === 0) return;
    const timer = setInterval(() => {
      if (!paused) next();
    }, autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, autoPlayMs, total]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  };

  const trackStyle = useMemo(
    () => ({
      transform: `translate3d(-${internalIndex * 100}%, 0, 0)`,
    }),
    [internalIndex]
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Promotions"
      className="relative overflow-hidden rounded-2xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={handleKey}
      tabIndex={0}
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
        style={trackStyle}
        onTransitionEnd={(e) => {
          // When we reach the clone slide, jump back to the real first slide without visible reverse
          if (total > 0 && internalIndex === total) {
            const el = e.currentTarget as HTMLElement;
            // Temporarily disable transition to snap back
            const prev = el.style.transition;
            el.style.transition = 'none';
            setInternalIndex(0);
            // Re-enable transition on the next frame
            requestAnimationFrame(() => {
              el.style.transition = prev || '';
            });
          }
        }}
      >
        {trackSlides.map((s, i) => (
          <div
            key={i}
            className={`min-w-full ${s.bgClass ?? 'bg-gradient-to-r from-[#0b1220] to-[#1e3a8a]'} text-white`}
          >
            <div className="p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div
                onClick={() => s.ctaHref && navigate(s.ctaHref)}
                className="cursor-pointer"
              >
                {s.badge && (
                  <span className="inline-block mb-3 text-xs font-semibold bg-red-100 text-red-600 px-2 py-1 rounded">
                    {s.badge}
                  </span>
                )}
                <h2 className="text-3xl md:text-5xl font-extrabold">{s.title}</h2>
                {s.subtitle && <p className="text-lg md:text-xl mt-2 font-semibold text-blue-300">{s.subtitle}</p>}
                {s.description && <p className="mt-4 text-gray-200 max-w-xl">{s.description}</p>}
                {s.ctaText && s.ctaHref && (
                  <button
                    onClick={() => s.ctaHref && navigate(s.ctaHref)}
                    className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition-opacity duration-300"
                  >
                    {s.ctaText}
                  </button>
                )}
              </div>
              <div
                className="flex justify-end cursor-pointer"
                onClick={() => s.ctaHref && navigate(s.ctaHref)}
              >
                <img
                  src={s.image}
                  alt={s.title}
                  className="h-40 md:h-56 rounded-lg shadow-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        aria-label="Previous slide"
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        aria-label="Next slide"
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute left-0 right-0 bottom-3 flex items-center justify-center space-x-2">
        {slides.map((_, i) => {
          const active = i === index;
          return (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => {
                setIndex(i);
                setInternalIndex(i);
              }}
              className={`rounded-full transition-all ${
                active ? 'bg-orange-500 w-3 h-3' : 'bg-gray-400/70 w-2 h-2'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
