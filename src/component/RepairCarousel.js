import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import services from '../services';
import tv from './images/carousel-tv.webp';
import tvSmall from './images/carousel-tv-small.webp';
import ac from './images/carousel-ac.webp';
import acSmall from './images/carousel-ac-small.webp';
import fridge from './images/carousel-fridge.webp';
import fridgeSmall from './images/carousel-fridge-small.webp';
import './RepairCarousel.css';

const SLIDE_MS = 6000;

const photos = {
  'ac-maintenance': { large: ac, small: acSmall, alt: 'Hands taking the filter out of a wall-mounted air conditioner' },
  'tv-repair': { large: tv, small: tvSmall, alt: 'Hands repairing the circuit board of an opened television' },
  'refrigerator-fixes': { large: fridge, small: fridgeSmall, alt: 'Hands checking the compressor at the back of a refrigerator' },
};
// A service without a photo is left out
const slides = services.filter(({ slug }) => photos[slug]).map((service) => ({ ...service, ...photos[service.slug] }));

const prefersStill = () =>
  Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

export default function RepairCarousel() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersStill());
  const [held, setHeld] = useState(false); // Pointer or keyboard focus is on the controls
  const [loadAll, setLoadAll] = useState(false); // The first photo loads before the others
  const touchStart = useRef(null);

  useEffect(() => {
    if (!playing || held || !loadAll) return undefined;
    const timer = setTimeout(() => setCurrent((index) => (index + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [playing, held, loadAll, current]);

  const choose = (index) => {
    setLoadAll(true);
    setPlaying(false);
    setCurrent((index + slides.length) % slides.length);
  };

  const onTouchEnd = ({ changedTouches }) => {
    if (!touchStart.current) return;
    const x = changedTouches[0].clientX - touchStart.current.x;
    const y = changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) choose(current + (x < 0 ? 1 : -1));
  };

  return (
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Our repair services"
      onTouchStart={({ touches }) => { touchStart.current = { x: touches[0].clientX, y: touches[0].clientY }; }}
      onTouchEnd={onTouchEnd}
    >
      {slides.map(({ slug, large, small, alt }, index) =>
        index === 0 || loadAll ? (
          <img
            key={slug}
            className={index === current ? 'carousel-photo is-current' : 'carousel-photo'}
            srcSet={`${small} 640w, ${large} 1180w`}
            sizes="(max-width: 760px) 100vw, 50vw"
            src={large}
            alt={alt}
            aria-hidden={index !== current}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            onLoad={index === 0 ? () => setLoadAll(true) : undefined}
            onError={index === 0 ? () => setLoadAll(true) : undefined}
          />
        ) : null
      )}
      <div
        className="carousel-bar"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        {slides.map(({ slug, name, short }, index) => (
          <button
            key={slug}
            type="button"
            className="carousel-tab"
            aria-label={`Show ${name}`}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => choose(index)}
          >
            {short}
          </button>
        ))}
        <button type="button" className="carousel-pause" onClick={() => setPlaying(!playing)}>
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 4l13 8-13 8z'} />
          </svg>
          <span className="sr-only">{playing ? 'Pause the pictures' : 'Play the pictures'}</span>
        </button>
        <Link className="carousel-link" to={`/${slides[current].slug}`}>{slides[current].name}</Link>
      </div>
    </div>
  );
}
