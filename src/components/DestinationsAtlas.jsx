import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, MapPin, X } from 'lucide-react';
import { ALL_DESTINATIONS, CONTACT, DESTINATION_REGIONS } from '../data/siteData';
import { MithilaBorder, MithilaCornerAccent, MithilaLotusMark } from './MithilaArt';

export default function DestinationsAtlas({ onPlanDestination }) {
  const [activeRegionId, setActiveRegionId] = useState('bihar');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const stripRef = useRef(null);

  const activeRegion = useMemo(() => {
    if (activeRegionId === 'all') {
      return {
        id: 'all',
        name: 'All 6 Regions',
        tagline: '22 destinations across Bihar, West Bengal, Odisha, Uttar Pradesh, Sikkim & Nepal',
        places: ALL_DESTINATIONS,
      };
    }
    return DESTINATION_REGIONS.find((r) => r.id === activeRegionId) || DESTINATION_REGIONS[0];
  }, [activeRegionId]);

  const scrollStrip = (dir) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <section id="destinations" className="relative bg-paper-100 text-charcoal-950 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-charcoal-200">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500">
              <MithilaLotusMark variant="light" />
              <span>Our Destinations · 6 Regions · 22 Places</span>
            </div>
            <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal-950 leading-[1.03]">
              Where our roads <span className="italic">actually</span> go.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-charcoal-600 font-light leading-relaxed">
              Every place below is an active route we run—photographed, mapped, and supported directly by our Patna desk.
            </p>
          </div>

          {/* Scroll Arrows */}
          <div className="flex items-center gap-2.5 self-start lg:self-end">
            <span className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-500 mr-1 hidden sm:inline">
              Scroll the photos
            </span>
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              aria-label="Scroll destinations left"
              className="w-10 h-10 rounded-full border border-charcoal-300 bg-paper-50 flex items-center justify-center text-charcoal-900 hover:bg-charcoal-950 hover:text-paper-50 hover:border-charcoal-950 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              aria-label="Scroll destinations right"
              className="w-10 h-10 rounded-full border border-charcoal-300 bg-paper-50 flex items-center justify-center text-charcoal-900 hover:bg-charcoal-950 hover:text-paper-50 hover:border-charcoal-950 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div
          className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 -mx-1 px-1"
          role="tablist"
          aria-label="Select destination region"
        >
          {DESTINATION_REGIONS.map((reg) => {
            const active = activeRegionId === reg.id;
            return (
              <button
                key={reg.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveRegionId(reg.id);
                  if (stripRef.current) stripRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`relative shrink-0 px-4 py-2.5 rounded-full text-xs transition-colors ${
                  active ? 'text-paper-50 font-semibold' : 'text-charcoal-700 hover:text-charcoal-950 font-medium bg-paper-200/70'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="region-atlas-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-charcoal-950"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{reg.name}</span>
                  <span className={`font-mono text-[10px] ${active ? 'text-charcoal-300' : 'text-charcoal-500'}`}>
                    {reg.places.length}
                  </span>
                </span>
              </button>
            );
          })}

          <button
            type="button"
            role="tab"
            aria-selected={activeRegionId === 'all'}
            onClick={() => {
              setActiveRegionId('all');
              if (stripRef.current) stripRef.current.scrollTo({ left: 0, behavior: 'smooth' });
            }}
            className={`relative shrink-0 px-4 py-2.5 rounded-full text-xs transition-colors ${
              activeRegionId === 'all'
                ? 'text-paper-50 font-semibold'
                : 'text-charcoal-700 hover:text-charcoal-950 font-medium border border-charcoal-300'
            }`}
          >
            {activeRegionId === 'all' && (
              <motion.span
                layoutId="region-atlas-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-charcoal-950"
              />
            )}
            <span className="relative z-10">All 22 Places</span>
          </button>
        </div>

        {/* Active Region Tagline */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm text-charcoal-600 font-light">{activeRegion.tagline}</p>
          <span className="font-mono text-[11px] text-charcoal-500">
            Click any photograph to view details &amp; plan
          </span>
        </div>

        {/* Horizontal Scrollable High-Res Photography Strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRegionId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            ref={stripRef}
            className="mt-7 flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
          >
            {activeRegion.places.map((place, idx) => (
              <article
                key={place.id}
                onClick={() => setSelectedPlace(place)}
                className="group snap-start w-[82vw] sm:w-[360px] lg:w-[370px] shrink-0 bg-white mithila-frame p-3.5 cursor-pointer flex flex-col hover:shadow-[0_18px_45px_rgba(17,18,21,0.09)] transition-all duration-500 ease-editorial hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-900">
                  <img
                    src={place.image}
                    alt={`${place.name}, ${place.region}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/65 via-transparent to-charcoal-950/15" />

                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 bg-charcoal-950/85 text-paper-50 font-mono text-[10px] tracking-wider uppercase">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="px-2.5 py-0.5 bg-paper-50/92 text-charcoal-950 font-mono text-[10px] uppercase tracking-wider">
                      {place.region}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-paper-50/95 text-charcoal-950 flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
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
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Destination Lightbox Modal */}
      <AnimatePresence>
        {selectedPlace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPlace(null)}
            className="fixed inset-0 z-50 bg-charcoal-950/80 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPlace.name}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-paper-50 mithila-frame overflow-hidden shadow-2xl"
            >
              <MithilaCornerAccent position="bl" variant="light" />
              <MithilaCornerAccent position="br" variant="light" />

              <button
                type="button"
                onClick={() => setSelectedPlace(null)}
                aria-label="Close destination view"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-charcoal-950/80 text-paper-50 hover:bg-charcoal-950 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative aspect-[16/10] bg-charcoal-950">
                <img
                  src={selectedPlace.image}
                  alt={selectedPlace.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-paper-50">
                  <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-300 flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" />
                    {selectedPlace.region} · {selectedPlace.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-4xl text-paper-50 leading-none">
                    {selectedPlace.name}
                  </h3>
                </div>
              </div>

              <MithilaBorder variant="light" compact />

              <div className="p-6 sm:p-8">
                <p className="text-sm sm:text-base text-charcoal-700 font-light leading-relaxed">
                  {selectedPlace.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-charcoal-200">
                  <div className="flex items-center gap-2 font-mono text-xs text-charcoal-600">
                    <Calendar className="w-3.5 h-3.5 text-charcoal-900" />
                    <span>Best time to visit: {selectedPlace.bestTime}</span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
                        `Hi Undiscovered Roads, I'd like to plan a trip to ${selectedPlace.name} (${selectedPlace.region}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-full border border-charcoal-300 text-xs font-semibold text-charcoal-950 hover:bg-paper-200 transition-colors"
                    >
                      WhatsApp Desk
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const p = selectedPlace;
                        setSelectedPlace(null);
                        onPlanDestination(p);
                      }}
                      className="px-5 py-2.5 rounded-full bg-charcoal-950 text-paper-50 text-xs font-semibold hover:bg-charcoal-800 transition-colors"
                    >
                      Plan Trip to {selectedPlace.name} →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
