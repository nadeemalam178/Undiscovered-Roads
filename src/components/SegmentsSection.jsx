import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEGMENTS } from '../data/siteData';
import { MithilaCornerAccent, MithilaLotusMark } from './MithilaArt';

export default function SegmentsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SEGMENTS[activeIdx];

  return (
    <section id="segments" className="py-20 sm:py-28 bg-paper-50 paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500">
            <MithilaLotusMark variant="light" />
            <span>Who We Serve</span>
          </div>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal-950 leading-[1.03]">
            Tailored for four <span className="italic">distinct</span> traveler journeys.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {SEGMENTS.map((seg, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={seg.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left p-5 border transition-all duration-300 ${
                    active
                      ? 'bg-charcoal-950 text-paper-50 border-charcoal-950 shadow-lg'
                      : 'bg-white text-charcoal-950 border-charcoal-200 hover:border-charcoal-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{seg.title}</span>
                    <span
                      className={`font-mono text-[10px] tracking-editorial ${
                        active ? 'text-charcoal-400' : 'text-charcoal-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>
                  <span className="block text-xs opacity-75 mt-1 font-light">{seg.shortDesc}</span>
                </button>
              );
            })}
          </div>

          {/* Detail Folio Card */}
          <div className="lg:col-span-7 relative p-8 sm:p-10 bg-charcoal-950 text-paper-100 mithila-frame-dark min-h-[320px] flex flex-col justify-between">
            <MithilaCornerAccent position="tl" variant="dark" />
            <MithilaCornerAccent position="tr" variant="dark" />
            <MithilaCornerAccent position="bl" variant="dark" />
            <MithilaCornerAccent position="br" variant="dark" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between flex-1"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
                    Traveler Folio 0{activeIdx + 1}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-paper-50 tracking-tight">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-charcoal-300 font-light leading-relaxed">
                    {current.subtitle}
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-paper-200">
                    {current.needs.map((need) => (
                      <li key={need} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-paper-100 mt-0.5 shrink-0" />
                        <span className="font-light">{need}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-paper-100/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
                      Recommended Circuit
                    </span>
                    <span className="text-sm font-semibold text-paper-50">{current.recommended}</span>
                  </div>
                  <a
                    href="#plan"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-paper-100 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors self-start sm:self-auto"
                  >
                    Plan for This Group
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
