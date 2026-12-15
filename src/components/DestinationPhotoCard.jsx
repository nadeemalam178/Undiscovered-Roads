import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function DestinationPhotoCard({ place, index, onClick }) {
  const photos = place.images?.length ? place.images : [place.image];
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!hovered || photos.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % photos.length);
    }, 1650);
    return () => window.clearInterval(timer);
  }, [hovered, photos.length]);

  const activate = () => {
    if (onClick) onClick();
  };

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={activate}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          activate();
        }
      }}
      onMouseEnter={() => { if (window.matchMedia('(hover: hover)').matches) setHovered(true); }}
      onMouseLeave={() => {
        setHovered(false);
        setActiveIndex(0);
      }}
      className="group snap-start w-[82vw] sm:w-[360px] lg:w-[370px] shrink-0 bg-white mithila-frame p-3.5 cursor-pointer flex flex-col hover:shadow-[0_18px_45px_rgba(17,18,21,0.09)] transition-all duration-500 ease-editorial hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal-950"
      aria-label={'View photos and details for ' + place.name}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-900">
        <AnimatePresence mode="sync">
          <motion.img
            key={photos[activeIndex]}
            src={photos[activeIndex]}
            alt={place.name + ' destination photograph ' + (activeIndex + 1)}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/65 via-transparent to-charcoal-950/15 pointer-events-none" />

        <div className="absolute top-3 left-3 flex items-center gap-1.5 pointer-events-none">
          <span className="px-2.5 py-0.5 bg-charcoal-950/85 text-paper-50 font-mono text-[10px] tracking-wider uppercase">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="px-2.5 py-0.5 bg-paper-50/92 text-charcoal-950 font-mono text-[10px] uppercase tracking-wider">
            {place.region}
          </span>
        </div>

        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 pointer-events-none" aria-hidden="true">
          {photos.map((photo, photoIndex) => (
            <span key={photo} className={'h-1 rounded-full transition-all duration-300 ' + (photoIndex === activeIndex ? 'w-5 bg-paper-50' : 'w-1.5 bg-paper-50/55')} />
          ))}
        </div>
        <span className="absolute bottom-3 right-3 text-[10px] font-mono text-paper-50/90 pointer-events-none">
          {photos.length} PHOTOS
        </span>
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-paper-50/95 text-charcoal-950 flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      <div className="pt-4 pb-1.5 px-1 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-charcoal-500">
          <span className="truncate">{place.subtitle}</span>
          <span className="shrink-0 text-charcoal-700">{place.bestTime}</span>
        </div>
        <h3 className="mt-1.5 font-serif text-3xl text-charcoal-950 leading-tight group-hover:italic transition-all">
          {place.name}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-charcoal-600 font-light leading-relaxed flex-1">
          {place.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-charcoal-500">
          Explore photo gallery <ArrowUpRight className="w-3 h-3" />
        </span>
      </div>
    </article>
  );
}
