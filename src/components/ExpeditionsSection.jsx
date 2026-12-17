import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Bookmark, Compass, Search } from 'lucide-react';
import { CATEGORIES, EXPEDITIONS, formatINR } from '../data/siteData';
import { MithilaCornerAccent, MithilaLotusMark } from './MithilaArt';

const DIRECTIONS = [
  { key: 'all', label: 'All Journeys' },
  { key: 'Inbound', label: 'Bihar Journeys · from Patna' },
  { key: 'Outbound', label: 'Beyond Bihar · East, Himalaya & Nepal' },
];

export default function ExpeditionsSection({
  activeDirection,
  onChangeDirection,
  activeCategory,
  onChangeCategory,
  activeSort,
  onChangeSort,
  searchQuery,
  onChangeSearch,
  onResetFilters,
  savedIds,
  onToggleSave,
  onOpenModal,
}) {
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = EXPEDITIONS.filter((exp) => {
      const matchesDir = activeDirection === 'all' || exp.direction === activeDirection;
      const matchesCat = activeCategory === 'all' || exp.category === activeCategory;
      const matchesSearch =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.region.toLowerCase().includes(q) ||
        exp.category.toLowerCase().includes(q) ||
        exp.tagline.toLowerCase().includes(q);
      return matchesDir && matchesCat && matchesSearch;
    });

    if (activeSort === 'days-asc') {
      return [...list].sort((a, b) => a.days - b.days);
    }
    if (activeSort === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    return list;
  }, [activeDirection, activeCategory, activeSort, searchQuery]);

  const isFiltered =
    activeDirection !== 'all' || activeCategory !== 'all' || searchQuery.trim() !== '';

  return (
    <section id="expeditions" className="py-20 sm:py-28 bg-paper-50 paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Direction Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-charcoal-200">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500">
              <MithilaLotusMark variant="light" />
              <span>Our Journeys</span>
            </div>
            <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-charcoal-950 leading-[1.03]">
              Two-way journeys, <span className="italic">one</span> trusted platform.
            </h2>
          </div>

          <div
            className="inline-flex p-1 rounded-full bg-paper-200 border border-charcoal-200/80 self-start lg:self-auto"
            role="tablist"
            aria-label="Filter by journey direction"
          >
            {DIRECTIONS.map((dir) => {
              const active = activeDirection === dir.key;
              return (
                <button
                  key={dir.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeDirection(dir.key)}
                  className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                    active ? 'text-paper-50' : 'text-charcoal-600 hover:text-charcoal-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="direction-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-charcoal-950"
                    />
                  )}
                  <span className="relative z-10 font-semibold">{dir.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Pills + Sort + Search */}
        <div className="mt-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-nowrap sm:flex-wrap overflow-x-auto no-scrollbar items-center gap-2 pb-1 sm:pb-0 -mx-1 px-1"
            role="group"
            aria-label="Filter journeys by category"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => onChangeCategory(cat.value)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs transition-all duration-300 ${
                    active
                      ? 'bg-charcoal-950 text-paper-50 font-semibold shadow-sm'
                      : 'bg-paper-100 border border-charcoal-200 text-charcoal-700 font-medium hover:border-charcoal-400 hover:text-charcoal-950'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <select
              value={activeSort}
              onChange={(e) => onChangeSort(e.target.value)}
              aria-label="Sort journeys"
              className="px-4 py-2.5 sm:py-2 rounded-full border border-charcoal-200 bg-paper-50 text-xs font-medium text-charcoal-800 focus:outline-none focus:border-charcoal-900"
            >
              <option value="featured">Sort: Featured</option>
              <option value="days-asc">Duration: Shortest First</option>
              <option value="price-asc">Price: Low to High</option>
            </select>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onChangeSearch(e.target.value)}
                placeholder="Search Nalanda, Valmiki, Konark..."
                className="w-full sm:w-64 pl-9 pr-4 py-2.5 sm:py-2 rounded-full border border-charcoal-200 bg-paper-50 text-xs text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-charcoal-900"
              />
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="mt-5 flex items-center justify-between text-xs font-mono text-charcoal-500">
          <span>
            Showing {filtered.length} {filtered.length === 1 ? 'journey' : 'journeys'}
          </span>
          {isFiltered && (
            <button
              type="button"
              onClick={onResetFilters}
              className="text-charcoal-950 font-sans font-semibold underline underline-offset-4 hover:text-charcoal-600"
            >
              Reset filters
            </button>
          )}
        </div>
        <p className="mt-2 text-xs text-charcoal-500">
          Listed prices are starting estimates per person. Planned dates are not live availability; confirm dates,
          inclusions, and the final quote with the route desk.
        </p>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 py-16 text-center mithila-frame bg-paper-100">
            <Compass className="w-8 h-8 text-charcoal-400 mx-auto" />
            <h3 className="mt-3 font-serif text-2xl text-charcoal-950">
              No trips match these filters
            </h3>
            <p className="mt-1 text-sm text-charcoal-500">
              Try clearing your search, or create a custom trip below.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 px-5 py-2.5 rounded-full bg-charcoal-950 text-paper-50 text-xs font-semibold hover:bg-charcoal-800 transition-colors"
            >
              Show All Journeys
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((exp, index) => {
                const isSaved = savedIds.includes(exp.id);
                return (
                  <motion.article
                    key={exp.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(index * 0.04, 0.2),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative bg-white mithila-frame overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(17,18,21,0.08)] transition-all duration-500"
                  >
                    {/* Image Header */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-900">
                      <img
                        src={exp.image}
                        alt={exp.title}
                        decoding="async"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/55 via-transparent to-charcoal-950/25" />

                      <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md ${
                            exp.direction === 'Inbound'
                              ? 'bg-charcoal-950/88 text-paper-50'
                              : 'bg-paper-50/95 text-charcoal-950'
                          }`}
                        >
                          {exp.direction}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-charcoal-950/75 text-paper-100 font-mono text-[10px]">
                          {exp.days}D
                        </span>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.86 }}
                        type="button"
                        onClick={() => onToggleSave(exp.id)}
                        aria-label={isSaved ? 'Remove from saved routes' : 'Save route to shortlist'}
                        className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors ${
                          isSaved
                            ? 'bg-charcoal-950 text-paper-50'
                            : 'bg-paper-50/92 text-charcoal-950 hover:bg-paper-50'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </motion.button>

                      <span className="absolute bottom-3 left-3.5 font-mono text-[10px] tracking-editorial uppercase text-paper-100/85">
                        {exp.code} · {exp.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="relative p-6 flex-1 flex flex-col">
                      <MithilaCornerAccent position="br" variant="light" />
                      <p className="text-[11px] font-mono uppercase tracking-wider text-charcoal-500 truncate">
                        {exp.region}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl sm:text-[1.75rem] leading-tight text-charcoal-950 group-hover:italic transition-all">
                        {exp.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-charcoal-600 font-light leading-relaxed flex-1">
                        {exp.tagline}
                      </p>
                      <a
                        href={`/trips/${exp.id}/`}
                        className="mt-3 self-start text-xs font-semibold text-charcoal-700 underline underline-offset-4 hover:text-charcoal-950"
                      >
                        Full itinerary &amp; planned dates
                      </a>

                      <div className="mt-6 pt-4 border-t border-charcoal-100 flex items-center justify-between gap-3">
                        <div>
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-charcoal-400">
                            Starting from
                          </span>
                          <div className="flex items-baseline gap-1 mt-0.5">
                            <span className="text-lg font-semibold text-charcoal-950 tabular-nums">
                              {formatINR(exp.price)}
                            </span>
                            <span className="text-xs text-charcoal-400">/ person</span>
                          </div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() => onOpenModal(exp.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-charcoal-950 text-paper-50 text-xs font-semibold hover:bg-charcoal-800 transition-colors"
                        >
                          Itinerary
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
