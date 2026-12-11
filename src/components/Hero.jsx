import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Compass } from 'lucide-react';
import { HERO_CONTENT, IMPACT_METRICS } from '../data/siteData';
import { MithilaMandala, MithilaLotusMark } from './MithilaArt';

function AnimatedCounter({ target, suffix = '' }) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    let rafId;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.max(1, Math.round(target * eased)));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  return (
    <span className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

export default function Hero({ mode, onChangeMode }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const mandalaRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const data = HERO_CONTENT[mode] || HERO_CONTENT.inbound;

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[94svh] flex items-end bg-charcoal-950 text-paper-100 pt-28 pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Parallax Crossfading Background Photography */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={data.image}
            src={data.image}
            alt={data.imageAlt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>
      </motion.div>

      <div className="hero-vignette absolute inset-0" />

      {/* Rotating Madhubani Kachni Mandala Watermark */}
      <motion.div
        style={{ rotate: mandalaRotate }}
        className="absolute -right-28 -top-24 sm:-right-20 sm:-top-16 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] opacity-[0.11] pointer-events-none"
      >
        <MithilaMandala variant="dark" className="w-full h-full animate-spin-slow" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            {/* Two-Way Mode Switcher with Framer Motion layoutId */}
            <div
              className="inline-flex p-1 rounded-full bg-charcoal-950/75 border border-paper-100/20 backdrop-blur-md mb-7"
              role="tablist"
              aria-label="Travel focus mode"
            >
              {[
                { key: 'inbound', label: 'Inbound · Discover Bihar' },
                { key: 'outbound', label: 'Outbound · India & Global' },
              ].map((tab) => {
                const active = mode === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onChangeMode(tab.key)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active ? 'text-charcoal-950' : 'text-charcoal-300 hover:text-paper-50'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-mode-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-paper-100"
                      />
                    )}
                    <span className="relative z-10 font-semibold">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Editorial Eyebrow */}
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-paper-200/80 mb-3">
              <MithilaLotusMark variant="dark" />
              <span>{data.eyebrow}</span>
            </div>

            {/* Masked Editorial Serif Headline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.25rem] font-normal tracking-[-0.02em] leading-[0.98] text-paper-50">
                  {data.headlineLead}{' '}
                  <span className="italic font-normal text-paper-200">{data.headlineItalic}</span>{' '}
                  {data.headlineTail}
                </h1>
                <p className="mt-6 text-base sm:text-lg text-charcoal-200 max-w-xl leading-relaxed font-light">
                  {data.subcopy}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#expeditions"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-paper-100 text-charcoal-950 text-sm font-semibold hover:bg-paper-200 transition-colors"
              >
                {data.ctaText}
                <ArrowDownRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#frames"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-paper-100/30 bg-charcoal-950/45 backdrop-blur-md text-paper-50 text-sm font-medium hover:bg-paper-100/10 transition-colors"
              >
                <Compass className="w-4 h-4" />
                Scroll Field Frames
              </motion.a>
            </div>
          </div>

          {/* Right Archival Coordinate Stamp */}
          <div className="hidden lg:flex lg:col-span-4 flex-col items-end justify-end text-right pb-2">
            <div className="mithila-frame-dark px-5 py-4 bg-charcoal-950/60 backdrop-blur-md max-w-xs">
              <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
                Active Dispatch Folio
              </p>
              <p className="mt-1.5 font-mono text-xs text-paper-100">{data.coord}</p>
              <p className="mt-2 text-xs text-charcoal-300 font-light leading-relaxed">
                Monochrome Kachni heritage meets slow, community-owned multi-day travel.
              </p>
            </div>
          </div>
        </div>

        {/* Impact Metrics Strip */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-paper-100/15 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {IMPACT_METRICS.map((item) => (
            <div key={item.label}>
              <p className="font-serif text-3xl sm:text-4xl tracking-tight text-paper-50">
                {item.staticText ? (
                  <span className="tabular-nums">{item.staticText}</span>
                ) : (
                  <AnimatedCounter target={item.target} suffix={item.suffix} />
                )}
              </p>
              <p className="text-[11px] font-mono uppercase tracking-editorial text-charcoal-400 mt-1.5">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
