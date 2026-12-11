import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COMPARISON_ROWS, GI_ARTISANS } from '../data/siteData';
import { MithilaCornerAccent, MithilaLotusMark } from './MithilaArt';

export default function TwoWayModel() {
  const [view, setView] = useState('compare');

  return (
    <section id="model" className="py-20 sm:py-28 bg-paper-100 border-b border-charcoal-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500">
              <MithilaLotusMark variant="light" />
              <span>Innovation &amp; Impact</span>
            </div>
            <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal-950 leading-[1.03]">
              Built for trust. Rooted in <span className="italic">community.</span>
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-full bg-paper-200 border border-charcoal-200 self-start">
            {[
              { key: 'compare', label: 'Why We’re Different' },
              { key: 'artisans', label: 'GI Crafts & Community' },
            ].map((tab) => {
              const active = view === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setView(tab.key)}
                  className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                    active ? 'text-paper-50' : 'text-charcoal-600 hover:text-charcoal-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="model-view-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-charcoal-950"
                    />
                  )}
                  <span className="relative z-10 font-semibold">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'compare' ? (
            <motion.div
              key="compare"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 bg-white mithila-frame overflow-hidden shadow-sm"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-charcoal-950 text-paper-100 font-mono text-[11px] uppercase tracking-editorial">
                      <th className="py-4 px-6 font-medium">Feature</th>
                      <th className="py-4 px-6 font-medium text-charcoal-400">Traditional Agencies</th>
                      <th className="py-4 px-6 font-medium">Undiscovered Roads</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-charcoal-200/80 text-sm">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.feature} className="hover:bg-paper-100/70 transition-colors">
                        <td className="py-4 px-6 font-semibold text-charcoal-950">{row.feature}</td>
                        <td className="py-4 px-6 text-charcoal-500 font-light">{row.traditional}</td>
                        <td className="py-4 px-6 font-medium text-charcoal-950">{row.ours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="artisans"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7"
            >
              {GI_ARTISANS.map((card) => (
                <article key={card.title} className="relative bg-white mithila-frame overflow-hidden flex flex-col">
                  <MithilaCornerAccent position="br" variant="light" />
                  <div className="aspect-[16/10] overflow-hidden bg-charcoal-900">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700 ease-editorial"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-500">
                      {card.tag}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl text-charcoal-950 leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-charcoal-600 font-light leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
