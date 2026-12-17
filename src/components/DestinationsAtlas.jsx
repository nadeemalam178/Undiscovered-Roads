import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, MapPin, X } from 'lucide-react';
import { ALL_DESTINATIONS, CONTACT, DESTINATION_REGIONS } from '../data/siteData';
import { MithilaBorder, MithilaCornerAccent, MithilaLotusMark } from './MithilaArt';
import DestinationPhotoCard from './DestinationPhotoCard';
import DESTINATION_GALLERY from '../data/destinationGallery.json';

export default function DestinationsAtlas({ onPlanDestination }) {
  const [activeRegionId, setActiveRegionId] = useState('bihar');
  const [destinationQuery, setDestinationQuery] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const touchStartX = useRef(null);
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

  const galleryPlaces = useMemo(() => {
    const query = destinationQuery.trim().toLowerCase();
    return activeRegion.places
      .map((place) => ({
        ...place,
        images: [place.image, ...(DESTINATION_GALLERY[place.id] || [])],
      }))
      .filter((place) => !query || [place.name, place.region, place.subtitle].some((value) => value.toLowerCase().includes(query)));
  }, [activeRegion, destinationQuery]);

  useEffect(() => {
    if (!selectedPlace) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      const imageCount = selectedPlace.images?.length || 1;
      if (event.key === 'Escape') setSelectedPlace(null);
      if (event.key === 'ArrowRight') setSelectedImageIndex((current) => (current + 1) % imageCount);
      if (event.key === 'ArrowLeft') setSelectedImageIndex((current) => (current - 1 + imageCount) % imageCount);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPlace]);

  const scrollStrip = (dir) => {
    const el = stripRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  const handleGalleryTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleGalleryTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    const imageCount = selectedPlace?.images?.length || 1;
    if (Math.abs(delta) > 45) {
      setSelectedImageIndex((current) => (current + (delta < 0 ? 1 : -1) + imageCount) % imageCount);
    }
    touchStartX.current = null;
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
            Browse the region or search for a place
          </span>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-500">
            {galleryPlaces.length} {galleryPlaces.length === 1 ? 'destination' : 'destinations'} | Hover to preview the photo set
          </p>
          <label className="relative block w-full sm:w-72">
            <span className="sr-only">Search destinations</span>
            <input
              type="search"
              value={destinationQuery}
              onChange={(event) => setDestinationQuery(event.target.value)}
              placeholder="Search all places in this region..."
              className="w-full rounded-full border border-charcoal-300 bg-paper-50 px-4 py-2.5 text-xs text-charcoal-950 placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal-950"
            />
          </label>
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
            {galleryPlaces.length === 0 ? (
              <div className="w-full py-14 text-center bg-paper-50 mithila-frame">
                <p className="font-serif text-2xl text-charcoal-950">No places match that search.</p>
                <button type="button" onClick={() => setDestinationQuery('')} className="mt-3 text-xs font-semibold text-charcoal-700 underline underline-offset-4">Clear search</button>
              </div>
            ) : (
              galleryPlaces.map((place, idx) => (
                <DestinationPhotoCard
                  key={place.id}
                  place={place}
                  index={idx}
                  onClick={() => { setSelectedPlace(place); setSelectedImageIndex(0); }}
                />
              ))
            )}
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
              className="relative w-full max-w-2xl max-h-[90vh] bg-paper-50 mithila-frame overflow-y-auto shadow-2xl"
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

              <div className="relative aspect-[16/10] bg-charcoal-950" onTouchStart={handleGalleryTouchStart} onTouchEnd={handleGalleryTouchEnd}>
                <img
                  src={(selectedPlace.images?.[selectedImageIndex] || selectedPlace.image)}
                  alt={selectedPlace.name + " photograph " + (selectedImageIndex + 1)}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-transparent to-transparent pointer-events-none" />
                {(selectedPlace.images?.length || 0) > 1 && (
                  <>
                    <button type="button" aria-label="Previous destination photo" onClick={() => setSelectedImageIndex((current) => (current - 1 + selectedPlace.images.length) % selectedPlace.images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-charcoal-950/75 text-paper-50 flex items-center justify-center hover:bg-charcoal-950 transition-colors"><ArrowLeft className="w-4 h-4" /></button>
                    <button type="button" aria-label="Next destination photo" onClick={() => setSelectedImageIndex((current) => (current + 1) % selectedPlace.images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-charcoal-950/75 text-paper-50 flex items-center justify-center hover:bg-charcoal-950 transition-colors"><ArrowRight className="w-4 h-4" /></button>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-charcoal-950/75 text-paper-50 font-mono text-[10px]">{selectedImageIndex + 1} / {selectedPlace.images.length}</span>
                  </>
                )}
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

              {(selectedPlace.images?.length || 0) > 1 && (
                <div className="flex gap-2.5 overflow-x-auto no-scrollbar px-5 py-3 bg-paper-100" aria-label="Choose a destination photograph">
                  {selectedPlace.images.map((image, imageIndex) => (
                    <button key={image} type="button" onClick={() => setSelectedImageIndex(imageIndex)} aria-label={'Show photo ' + (imageIndex + 1)} aria-pressed={selectedImageIndex === imageIndex} className={'shrink-0 w-16 h-12 overflow-hidden border-2 transition-colors ' + (selectedImageIndex === imageIndex ? 'border-charcoal-950' : 'border-transparent opacity-65 hover:opacity-100')}>
                      <img src={image} alt="" loading="lazy" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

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
                      href={`/destinations/${selectedPlace.id}/`}
                      className="px-4 py-2.5 rounded-full border border-charcoal-300 text-xs font-semibold text-charcoal-950 hover:bg-paper-200 transition-colors"
                    >
                      Destination guide
                    </a>
                    <a
                      href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(selectedPlace.name + ', ' + selectedPlace.region)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-full border border-charcoal-300 text-xs font-semibold text-charcoal-950 hover:bg-paper-200 transition-colors"
                    >
                      View Map
                    </a>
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
