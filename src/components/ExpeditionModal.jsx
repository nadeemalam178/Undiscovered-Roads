import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { CONTACT, formatINR } from '../data/siteData';
import { MithilaBorder } from './MithilaArt';

export default function ExpeditionModal({ expedition, onClose, onReserve }) {
  const [travelers, setTravelers] = useState(2);
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    if (expedition) {
      setTravelers(2);
      setSelectedDate(expedition.nextDates[0]);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [expedition]);

  const waHref = expedition
    ? `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
        `Hi Undiscovered Roads! Interested in ${expedition.title} (${selectedDate}) for ${travelers} traveler(s).`
      )}`
    : '#';

  return (
    <AnimatePresence>
      {expedition && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-950/80 backdrop-blur-md p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
        >
          <div className="min-h-full flex items-end sm:items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[92svh] overflow-y-auto bg-paper-50 shadow-2xl border border-charcoal-300"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close itinerary details"
                className="sticky top-4 float-right mr-4 mt-4 z-20 w-10 h-10 rounded-full bg-charcoal-950/85 text-paper-50 hover:bg-charcoal-950 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Hero Image */}
              <div className="relative h-60 sm:h-72 bg-charcoal-950">
                <img
                  src={expedition.image}
                  alt={expedition.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/92 via-charcoal-950/30 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-paper-50">
                  <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-300">
                    {expedition.code} · {expedition.direction} · {expedition.category}
                  </p>
                  <h3 id="modalTitle" className="mt-1 font-serif text-3xl sm:text-4xl tracking-tight">
                    {expedition.title}
                  </h3>
                </div>
              </div>

              <MithilaBorder variant="light" compact />

              <div className="p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-paper-100 border border-charcoal-200">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-charcoal-500">
                      Duration
                    </span>
                    <span className="text-sm font-semibold text-charcoal-950 mt-0.5 block">
                      {expedition.days} Days ({expedition.pace})
                    </span>
                  </div>
                  <div className="p-3.5 bg-paper-100 border border-charcoal-200">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-charcoal-500">
                      Starting estimate
                    </span>
                    <span className="text-sm font-semibold text-charcoal-950 tabular-nums mt-0.5 block">
                      {formatINR(expedition.price)} / person
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 p-3.5 bg-paper-100 border border-charcoal-200">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-charcoal-500">
                      Pricing Policy
                    </span>
                    <span className="text-sm font-semibold text-charcoal-950 mt-0.5 block">
                      Confirm final quote
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-7">
                    <h4 className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-500 mb-3">
                      Day-by-day plan
                    </h4>
                    <ul className="space-y-2.5 text-sm text-charcoal-700 font-light">
                      {expedition.itinerary.map((step) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-charcoal-950 mt-2 shrink-0" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-5">
                    <h4 className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-500 mb-3">
                      Included
                    </h4>
                    <ul className="space-y-2 text-xs text-charcoal-700">
                      {expedition.inclusions.map((inc) => (
                        <li key={inc} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-charcoal-950 shrink-0" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Live Pricing & Booking Strip */}
                <div className="p-5 sm:p-6 bg-charcoal-950 text-paper-100 mithila-frame-dark flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-3">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-editorial text-charcoal-400 mb-2">
                        Planned departure dates
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {expedition.nextDates.map((d) => {
                          const active = selectedDate === d;
                          return (
                            <button
                              key={d}
                              type="button"
                              onClick={() => setSelectedDate(d)}
                              aria-pressed={active}
                              aria-label={`Select planned departure ${d}; confirm availability with the route desk`}
                              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                                active
                                  ? 'bg-paper-100 text-charcoal-950 font-semibold'
                                  : 'bg-paper-100/10 text-charcoal-200 hover:bg-paper-100/20'
                              }`}
                            >
                              {d}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs text-charcoal-300">Travelers:</span>
                      <div className="inline-flex items-center rounded-full border border-paper-100/20 bg-charcoal-900">
                        <button
                          type="button"
                          onClick={() => setTravelers((t) => Math.max(1, t - 1))}
                          aria-label="Remove one traveler"
                          className="w-8 h-8 flex items-center justify-center text-sm hover:bg-paper-100/10 rounded-l-full"
                        >
                          −
                        </button>
                        <span className="px-3 text-xs font-mono font-semibold tabular-nums">
                          {travelers}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTravelers((t) => Math.min(20, t + 1))}
                          aria-label="Add one traveler"
                          className="w-8 h-8 flex items-center justify-center text-sm hover:bg-paper-100/10 rounded-r-full"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="sm:text-right flex flex-col sm:items-end gap-2.5">
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
                        Estimated Starting Total
                      </span>
                      <span className="font-serif text-3xl text-paper-50 tabular-nums">
                        {formatINR(expedition.price * travelers)}
                      </span>
                    </div>
                    <p className="max-w-xs text-[11px] leading-relaxed text-charcoal-300">
                      Planned dates and prices are not live availability or a final quote. Confirm dates, inclusions,
                      exclusions and total cost with the route desk before booking.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`/trips/${expedition.id}/`}
                        className="px-4 py-2.5 rounded-full border border-paper-100/25 text-paper-50 text-xs font-semibold hover:bg-paper-100/10 transition-colors"
                      >
                        Full Trip Page
                      </a>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full border border-paper-100/25 text-paper-50 text-xs font-semibold hover:bg-paper-100/10 transition-colors"
                      >
                        WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => onReserve(expedition, selectedDate, travelers)}
                        className="px-5 py-2.5 rounded-full bg-paper-100 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors"
                      >
                        Get Full Details →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
