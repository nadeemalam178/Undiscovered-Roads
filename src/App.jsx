import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, MessageCircle, SlidersHorizontal } from 'lucide-react';
import { CONTACT, EXPEDITIONS } from './data/siteData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DestinationsAtlas from './components/DestinationsAtlas';
import PinddaanSection from './components/PinddaanSection';
import ScrollGallery from './components/ScrollGallery';
import ExpeditionsSection from './components/ExpeditionsSection';
import TripBuilder from './components/TripBuilder';
import TwoWayModel from './components/TwoWayModel';
import SegmentsSection from './components/SegmentsSection';
import PlanSection from './components/PlanSection';
import Footer from './components/Footer';
import AboutFAQSection from './components/AboutFAQSection';
import ExpeditionModal from './components/ExpeditionModal';
import ShortlistDrawer from './components/ShortlistDrawer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [heroMode, setHeroMode] = useState('inbound');
  const [activeDirection, setActiveDirection] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSort, setActiveSort] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const stored = localStorage.getItem('ur_saved_routes');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [modalExpId, setModalExpId] = useState(null);
  const [prefillData, setPrefillData] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const handleAnchor = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -20 });
      }
    };
    document.addEventListener('click', handleAnchor);

    return () => {
      document.removeEventListener('click', handleAnchor);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ur_saved_routes', JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalExpId(null);
        setShortlistOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 3200);
  }, []);

  const handleHeroModeChange = (mode) => {
    setHeroMode(mode);
    setActiveDirection(mode === 'inbound' ? 'Inbound' : 'Outbound');
  };

  const handleToggleSave = (id) => {
    const exp = EXPEDITIONS.find((e) => e.id === id);
    if (!exp) return;
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(
        exists
          ? `Removed "${exp.title}" from saved routes`
          : `Saved "${exp.title}" to your shortlist`
      );
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handleResetFilters = () => {
    setActiveDirection('all');
    setActiveCategory('all');
    setActiveSort('featured');
    setSearchQuery('');
  };

  const scrollToPlan = () => {
    const el = document.getElementById('plan');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlanDestination = (place) => {
    setPrefillData({
      route: place.name.toLowerCase().includes('gaya') ? 'Pinddaan' : place.region,
      notes: `Interested in visiting ${place.name} (${place.region}). Please share a custom itinerary and itemized written estimate.`,
      _ts: Date.now(),
    });
    scrollToPlan();
    showToast(`Pre-filled inquiry for ${place.name}`);
  };

  const handleRequestPinddaan = () => {
    setPrefillData({
      route: 'Pinddaan at Gaya Ji',
      segment: 'Gaya Ji Pinddaan',
      notes:
        'Family inquiry for Pinddaan at Gaya Ji (Vishnupad Temple & Phalgu River). Please explain any priest/provider coordination, accommodation and transport options, accessibility needs, and itemized costs for our dates.',
      _ts: Date.now(),
    });
    scrollToPlan();
    showToast('Gaya Ji Pinddaan Seva loaded in inquiry form');
  };

  const handleApplyBlueprint = ({ title, days, guests, total, addons }) => {
    setPrefillData({
      route: 'Custom Route',
      groupSize: guests,
      notes: `Configured Blueprint: ${title} (${days} days, ${guests} traveler(s), est. ${total}).${
        addons.length ? ' Add-ons: ' + addons.join(', ') + '.' : ''
      }`,
      _ts: Date.now(),
    });
    scrollToPlan();
    showToast('Trip blueprint loaded into inquiry form');
  };

  const handleReserveFromModal = (exp, selectedDate, travelers) => {
    setModalExpId(null);
    setPrefillData({
      route: exp.title.split(' ')[0],
      groupSize: travelers,
      notes: `Interested in ${exp.title} (${selectedDate}) for ${travelers} traveler(s).`,
      _ts: Date.now(),
    });
    scrollToPlan();
    showToast(`Pre-filled inquiry for ${exp.title}`);
  };

  const handleInquireShortlist = (names) => {
    setShortlistOpen(false);
    if (names.length > 0) {
      setPrefillData({
        route: 'Custom Route',
        notes: `Shortlisted journeys: ${names.join(', ')}. Please share an itemized written quote and confirm availability.`,
        _ts: Date.now(),
      });
      scrollToPlan();
      showToast('Shortlist added to your inquiry');
    }
  };

  const activeModalExpedition = modalExpId
    ? EXPEDITIONS.find((e) => e.id === modalExpId) || null
    : null;

  return (
    <div className="min-h-screen bg-paper-100 text-charcoal-950">
      <Navbar savedCount={savedIds.length} onOpenShortlist={() => setShortlistOpen(true)} />

      <main className="pb-20 md:pb-0">
        <Hero mode={heroMode} onChangeMode={handleHeroModeChange} />

        <DestinationsAtlas onPlanDestination={handlePlanDestination} />

        <PinddaanSection onRequestPinddaan={handleRequestPinddaan} />

        <ScrollGallery onSelectExpedition={(id) => setModalExpId(id)} />

        <ExpeditionsSection
          activeDirection={activeDirection}
          onChangeDirection={setActiveDirection}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          activeSort={activeSort}
          onChangeSort={setActiveSort}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          onResetFilters={handleResetFilters}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onOpenModal={(id) => setModalExpId(id)}
        />

        <TripBuilder onApplyBlueprint={handleApplyBlueprint} />

        <TwoWayModel />

        <AboutFAQSection />

        <SegmentsSection />

        <PlanSection prefillData={prefillData} onToast={showToast} />
      </main>

      <Footer onToast={showToast} />

      <ExpeditionModal
        expedition={activeModalExpedition}
        onClose={() => setModalExpId(null)}
        onReserve={handleReserveFromModal}
      />

      <ShortlistDrawer
        open={shortlistOpen}
        savedIds={savedIds}
        onClose={() => setShortlistOpen(false)}
        onRemove={handleToggleSave}
        onInquire={handleInquireShortlist}
      />

      <nav
        aria-label="Mobile quick actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-charcoal-950/95 backdrop-blur-md border-t border-paper-100/15 px-3 py-2.5 flex items-center justify-between gap-2 text-paper-50"
      >
        <a
          href="#destinations"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-paper-100/10 text-xs font-medium text-paper-50 active:bg-paper-100/20"
        >
          <Compass className="w-4 h-4" />
          Places
        </a>
        <a
          href={`https://wa.me/${CONTACT.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-paper-100/10 text-xs font-medium text-paper-50 active:bg-paper-100/20"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
        <a
          href="#pinddaan"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-paper-100 text-charcoal-950 text-xs font-semibold active:bg-paper-200"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Gaya Ji
        </a>
      </nav>

      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 max-w-sm px-4 py-3 rounded-full bg-charcoal-950 text-paper-50 text-xs font-medium shadow-2xl border border-paper-100/15 flex items-center gap-2.5"
          >
            <span className="w-2 h-2 rounded-full bg-paper-100 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
