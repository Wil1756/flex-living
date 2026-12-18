import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './SpaceShowcase.css';

const AUTO_MS = 4200;

const SLIDES = [
  {
    src: '/spaces/living.jpg',
    label: 'Living room',
    detail: 'Open lounge with warm evening light and a tropical view.',
  },
  {
    src: '/spaces/bedroom.jpg',
    label: 'Bedroom',
    detail: 'Quiet beds, soft linen, and light that wakes you gently.',
  },
  {
    src: '/spaces/bathroom.jpg',
    label: 'Bathroom',
    detail: 'Rain shower, stone basin, and hot water that keeps its promise.',
  },
  {
    src: '/spaces/flex-space.jpg',
    label: 'Flex space',
    detail: 'A place to work, meet, or rest between adventures.',
  },
];

/**
 * Short, calm photo reel for rooms, beds, bathrooms, and flex spaces.
 * It crossfades and slowly zooms like the SpaceX homepage.
 * It pauses on hover or focus and shows a still frame when the user prefers less motion.
 */
const SpaceShowcase: React.FC = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goNext = useCallback(() => {
    setActive((current) => (current + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActive((current) => (current - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(goNext, AUTO_MS);
    return () => window.clearInterval(timer);
  }, [paused, goNext]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setPaused(true);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const slide = SLIDES[active];

  return (
    <section
      className="space-showcase"
      data-reveal="fade"
      aria-label="Space showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="space-showcase__header">
        <div>
          <p className="space-showcase__eyebrow">Space showcase · concept visuals</p>
          <h2>The spaces guests remember.</h2>
        </div>
        <span className="space-showcase__counter" aria-live="polite">
          {String(active + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </span>
      </div>

      <div className="space-showcase__stage">
        {SLIDES.map((item, index) => (
          <div
            key={item.src}
            className={`space-showcase__slide ${index === active ? 'is-active' : ''}`}
            aria-hidden={index !== active}
          >
            <img
              src={item.src}
              alt={`${item.label}: ${item.detail}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              draggable={false}
            />
          </div>
        ))}

        <div className="space-showcase__scrim" aria-hidden="true" />

        <div className="space-showcase__caption">
          <span className="space-showcase__label">{slide.label}</span>
          <span className="space-showcase__detail">{slide.detail}</span>
        </div>

        <div className="space-showcase__controls">
          <button
            type="button"
            className="space-showcase__arrow"
            onClick={goPrev}
            aria-label="Previous space"
          >
            <ChevronLeft aria-hidden="true" />
          </button>
          <div className="space-showcase__dots">
            {SLIDES.map((item, index) => (
              <button
                key={item.src}
                type="button"
                className={`space-showcase__dot ${index === active ? 'is-active' : ''}`}
                onClick={() => setActive(index)}
                aria-label={`Show ${item.label}`}
                aria-current={index === active ? 'true' : undefined}
              />
            ))}
          </div>
          <button
            type="button"
            className="space-showcase__arrow"
            onClick={goNext}
            aria-label="Next space"
          >
            <ChevronRight aria-hidden="true" />
          </button>
        </div>

        <div
          className={`space-showcase__progress ${paused ? 'is-paused' : ''}`}
          aria-hidden="true"
        >
          <span key={active} style={{ animationDuration: `${AUTO_MS}ms` }} />
        </div>
      </div>
    </section>
  );
};

export default SpaceShowcase;
