import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, Trash2, X } from 'lucide-react';
import { EXPEDITIONS, formatINR } from '../data/siteData';
import { MithilaBorder } from './MithilaArt';

export default function ShortlistDrawer({ open, savedIds, onClose, onRemove, onInquire }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const items = savedIds
    .map((id) => EXPEDITIONS.find((e) => e.id === id))
    .filter(Boolean);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-charcoal-950/65 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved routes shortlist"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-paper-50 h-full flex flex-col shadow-2xl border-l border-charcoal-200"
          >
            <div className="p-6 flex items-center justify-between">
              <div>
                <h3 className="font-serif text-2xl text-charcoal-950">Saved Journeys</h3>
                <p className="text-xs text-charcoal-500 mt-0.5">
                  Compare your shortlisted circuits &amp; tours
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved routes"
                className="w-9 h-9 rounded-full hover:bg-paper-200 flex items-center justify-center text-charcoal-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <MithilaBorder variant="light" compact />

            <div className="flex-1 overflow-y-auto p-6 space-y-3.5">
              {items.length === 0 ? (
                <div className="text-center py-14">
                  <Bookmark className="w-8 h-8 text-charcoal-300 mx-auto" />
                  <p className="mt-3 font-serif text-xl text-charcoal-950">No routes saved yet</p>
                  <p className="mt-1 text-xs text-charcoal-500 max-w-xs mx-auto">
                    Tap the bookmark icon on any circuit or tour to build your shortlist.
                  </p>
                </div>
              ) : (
                items.map((exp) => (
                  <div
                    key={exp.id}
                    className="flex gap-3.5 p-3 bg-white border border-charcoal-200 items-center"
                  >
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-16 h-16 object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-lg text-charcoal-950 truncate leading-tight">
                        {exp.title}
                      </p>
                      <p className="font-mono text-[11px] text-charcoal-500 mt-1 tabular-nums">
                        {exp.direction} · {exp.days}D · {formatINR(exp.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(exp.id)}
                      aria-label={`Remove ${exp.title}`}
                      className="w-8 h-8 rounded-full hover:bg-paper-200 flex items-center justify-center text-charcoal-500 hover:text-charcoal-950 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-charcoal-200 bg-paper-100">
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => onInquire(items.map((i) => i.title))}
                className="w-full py-3.5 px-5 rounded-full bg-charcoal-950 text-paper-50 text-xs font-semibold hover:bg-charcoal-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Inquire About Saved Routes
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
