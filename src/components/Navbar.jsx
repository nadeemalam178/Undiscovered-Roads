import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Bookmark, Menu, Phone, X } from 'lucide-react';
import { CONTACT } from '../data/siteData';

const NAV_LINKS = [
  { href: '#frames', label: 'Field Frames' },
  { href: '#expeditions', label: 'Circuits' },
  { href: '#builder', label: 'Trip Builder' },
  { href: '#model', label: 'Craft & Model' },
  { href: '#segments', label: 'Travelers' },
  { href: '#plan', label: 'Route Desk' },
];

export default function Navbar({ savedCount, onOpenShortlist }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-editorial ${
        scrolled
          ? 'bg-charcoal-950/90 backdrop-blur-xl border-b border-paper-100/12 py-0'
          : 'bg-gradient-to-b from-charcoal-950/80 to-transparent py-1.5'
      } text-paper-100`}
    >
      {/* Top hairline scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[2px] bg-paper-100 origin-left z-50"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-3 group focus:outline-none">
            <img
              src="/assets/logo.png"
              alt="Undiscovered Roads Logo"
              className="h-9 sm:h-11 w-auto object-contain transition-transform duration-500 ease-editorial group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="text-sm sm:text-base font-medium tracking-[0.14em] text-paper-50 uppercase">
                Undiscovered Roads
              </span>
              <span className="text-[10px] tracking-widest2 text-charcoal-400 mt-1 hidden sm:inline uppercase font-mono">
                Explore the Unexplored
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-xs tracking-[0.12em] uppercase text-charcoal-300" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-paper-50 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-paper-100 after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={onOpenShortlist}
              aria-label="Open saved routes shortlist"
              className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-paper-100/20 text-xs font-medium text-paper-50 hover:bg-paper-100/10 transition-colors"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Saved</span>
              <motion.span
                key={savedCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-paper-100 text-charcoal-950 text-[11px] font-semibold tabular-nums"
              >
                {savedCount}
              </motion.span>
            </motion.button>

            <a
              href="#builder"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-paper-100 text-charcoal-950 text-xs font-semibold tracking-wide hover:bg-paper-200 transition-colors"
            >
              Build Your Trip
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-paper-100/20 text-paper-50 hover:bg-paper-100/10 transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-paper-100/10 bg-charcoal-950/98 backdrop-blur-xl"
          >
            <div className="px-5 pt-4 pb-6 space-y-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 text-sm font-medium tracking-wide text-charcoal-200 hover:text-paper-50 border-b border-paper-100/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex items-center gap-2.5">
                <a
                  href={CONTACT.phones[0].href}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-full border border-paper-100/20 text-xs font-medium text-paper-50 hover:bg-paper-100/10"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Call Desk
                </a>
                <a
                  href="#builder"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex items-center justify-center px-3 py-2.5 rounded-full bg-paper-100 text-charcoal-950 text-xs font-semibold"
                >
                  Build Your Trip
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
