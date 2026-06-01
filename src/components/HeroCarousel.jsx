import { useEffect, useState } from "react";

export default function HeroCarousel({ slides, className = "" }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = slides.length;

  useEffect(() => {
    if (total <= 1 || paused) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 4500);

    return () => window.clearInterval(intervalId);
  }, [paused, total]);

  const goTo = (index) => setCurrentIndex(index);
  const goNext = () => setCurrentIndex((prev) => (prev + 1) % total);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + total) % total);

  return (
    <div
      className={`relative overflow-hidden shadow-lift ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.src}
            className={`relative w-full flex-shrink-0 h-[360px] md:h-[480px] lg:h-[520px] ${
              slide.frameClassName ?? ""
            }`}
          >
            <img
              className={`h-full w-full object-cover ${slide.imgClassName ?? ""}`}
              style={slide.position ? { objectPosition: slide.position } : undefined}
              src={slide.src}
              alt={slide.alt}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent" />
            {slide.label ? (
              <div className="absolute bottom-5 left-5 rounded-full bg-white/85 px-4 py-2 text-xs font-semibold text-slate-700">
                {slide.label}
              </div>
            ) : null}
          </div>
        ))}
      </div>

      {total > 1 ? (
        <>
          <button
            type="button"
            className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow-soft transition hover:bg-white"
            onClick={goPrev}
            aria-label="Previous slide"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-slate-700 shadow-soft transition hover:bg-white"
            onClick={goNext}
            aria-label="Next slide"
          >
            <span aria-hidden="true">›</span>
          </button>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-white/80 px-3 py-2">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                className={`h-2.5 w-2.5 rounded-full transition ${
                  index === currentIndex ? "bg-brand-600" : "bg-slate-300"
                }`}
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
