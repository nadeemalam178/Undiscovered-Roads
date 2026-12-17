import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { BUILDER_ADDONS, CONTACT, formatINR } from '../data/siteData';
import { calculateTripEstimate } from '../lib/tripPricing';
import { MithilaBorder, MithilaCornerAccent, MithilaLotusMark, MithilaMandala } from './MithilaArt';

const SEG_OPTIONS = [
  { key: 'Spiritual & Cultural', label: 'Spiritual & Heritage' },
  { key: 'Bihar Diaspora / NRI', label: 'NRIs & Family Abroad' },
  { key: 'Family & Youth', label: 'Family / Couple' },
  { key: 'Institutional & Group', label: 'College / Corporate' },
];

const TITLE_MAP = {
  inbound: {
    'Spiritual & Cultural': 'Bihar Spiritual & Heritage Circuit',
    'Bihar Diaspora / NRI': 'Roots & Village Visit',
    'Family & Youth': 'Bihar Eco, Falls & Craft Escape',
    'Institutional & Group': 'Bihar Educational & Field Circuit',
  },
  outbound: {
    'Spiritual & Cultural': 'Varanasi, Nepal & Bhutan Heritage Trail',
    'Bihar Diaspora / NRI': 'Custom Pan-India & Global Reunion Tour',
    'Family & Youth': 'Darjeeling, Sikkim & Global Holiday',
    'Institutional & Group': 'Corporate & Campus Group Tour',
  },
};

const STOPS_MAP = {
  inbound: 'Bodh Gaya · Rajgir · Nalanda · Madhubani · Kaimur',
  outbound: 'Patna Departure · Darjeeling · Sikkim · Nepal · Bhutan',
};

export default function TripBuilder({ onApplyBlueprint }) {
  const [dir, setDir] = useState('inbound');
  const [seg, setSeg] = useState('Spiritual & Cultural');
  const [days, setDays] = useState(5);
  const [guests, setGuests] = useState(2);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.name === addon.name)
        ? prev.filter((a) => a.name !== addon.name)
        : [...prev, addon]
    );
  };

  const pricing = useMemo(() => {
    const isInbound = dir === 'inbound';
    const estimate = calculateTripEstimate({
      direction: dir,
      days,
      travelers: guests,
      addonCosts: selectedAddons.map((addon) => addon.cost),
    });
    const title = TITLE_MAP[dir][seg] || 'Custom Undiscovered Roads Trip';
    const waMsg = `Hi Undiscovered Roads! I built a ${days}-day ${
      isInbound ? 'Inbound Bihar' : 'Outbound'
    } trip for ${guests} traveler(s) (${seg}).${
      selectedAddons.length ? ' Add-ons: ' + selectedAddons.map((a) => a.name).join(', ') + '.' : ''
    } Estimated budget: ${formatINR(estimate.total)}.`;
    return {
      isInbound,
      ...estimate,
      title,
      stops: STOPS_MAP[dir],
      waHref: `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(waMsg)}`,
    };
  }, [dir, seg, days, guests, selectedAddons]);

  return (
    <section id="builder" className="relative bg-charcoal-950 text-paper-100 overflow-hidden">
      <MithilaBorder variant="dark" />

      {/* Subtle rotating Kachni Mandala Watermark */}
      <div className="absolute -left-32 bottom-8 w-[420px] h-[420px] opacity-[0.06] pointer-events-none">
        <MithilaMandala variant="dark" className="w-full h-full animate-spin-reverse-slow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-400">
            <MithilaLotusMark variant="dark" />
            <span>Interactive Trip Builder</span>
          </div>
          <h2 className="mt-2.5 font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-paper-50 leading-[1.03]">
            Build your trip &amp; <span className="italic">clear</span> estimate live.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-charcoal-300 font-light leading-relaxed">
            Build an illustrative budget from trip length, group size, and selected add-ons. Our route desk will
            confirm availability, inclusions, and a written final quote before you book.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-charcoal-900 mithila-frame-dark space-y-8">
            {/* Step 1: Journey Type */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-editorial text-charcoal-400 mb-3">
                01 · Journey Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { key: 'inbound', title: 'Inbound · Bihar', sub: 'Multi-day trips & village life' },
                  { key: 'outbound', title: 'Beyond Bihar · East, Himalaya & Nepal', sub: 'India, Nepal, Bhutan & global' },
                ].map((opt) => {
                  const active = dir === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setDir(opt.key)}
                      className={`p-4 text-left border transition-all duration-300 ${
                        active
                          ? 'bg-paper-100 text-charcoal-950 border-paper-100'
                          : 'bg-charcoal-850 text-paper-100 border-paper-100/12 hover:border-paper-100/35'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{opt.title}</span>
                      <span className="block text-xs opacity-75 mt-0.5">{opt.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Traveler Profile */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-editorial text-charcoal-400 mb-3">
                02 · Traveler Profile
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SEG_OPTIONS.map((opt) => {
                  const active = seg === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setSeg(opt.key)}
                      className={`px-3 py-2.5 border text-xs transition-all duration-300 ${
                        active
                          ? 'bg-paper-100 text-charcoal-950 border-paper-100 font-semibold'
                          : 'bg-charcoal-850 text-charcoal-200 border-paper-100/12 hover:border-paper-100/35 font-medium'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 & 4: Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-mono uppercase tracking-editorial text-charcoal-400">
                    03 · Duration
                  </span>
                  <span className="font-mono font-semibold text-paper-50 tabular-nums">
                    {days - 1}N / {days}D
                  </span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={10}
                  value={days}
                  aria-valuetext={`${days} days`}
                  onChange={(e) => setDays(Number(e.target.value))}
                  aria-label="Trip duration in days"
                  className="editorial-range"
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-mono uppercase tracking-editorial text-charcoal-400">
                    04 · Travelers
                  </span>
                  <span className="font-mono font-semibold text-paper-50 tabular-nums">
                    {guests} {guests === 1 ? 'Traveler' : 'Travelers'}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={15}
                  value={guests}
                  aria-valuetext={`${guests} ${guests === 1 ? 'traveler' : 'travelers'}`}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  aria-label="Number of travelers"
                  className="editorial-range"
                />
              </div>
            </div>

            {/* Step 5: Authentic Add-ons */}
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-editorial text-charcoal-400 mb-3">
                05 · Authentic Add-On Experiences
              </label>
              <div className="flex flex-wrap gap-2">
                {BUILDER_ADDONS.map((addon) => {
                  const active = selectedAddons.some((a) => a.name === addon.name);
                  return (
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      key={addon.name}
                      type="button"
                      onClick={() => toggleAddon(addon)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs transition-colors ${
                        active
                          ? 'bg-paper-100 text-charcoal-950 border-paper-100 font-semibold'
                          : 'bg-charcoal-850 text-charcoal-200 border-paper-100/15 hover:border-paper-100/40'
                      }`}
                    >
                      {active ? <Check className="w-3.5 h-3.5" /> : <span>+</span>}
                      <span>{addon.name}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Archival Paper Folio */}
          <div className="lg:col-span-5 relative bg-paper-100 text-charcoal-950 mithila-frame p-6 sm:p-8 shadow-2xl">
            <MithilaCornerAccent position="tl" variant="light" />
            <MithilaCornerAccent position="tr" variant="light" />
            <MithilaCornerAccent position="bl" variant="light" />
            <MithilaCornerAccent position="br" variant="light" />

            <div className="flex items-start justify-between gap-4 border-b border-charcoal-200 pb-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-500">
                  Your Trip Plan
                </p>
                <h3 className="mt-1.5 font-serif text-3xl text-charcoal-950 leading-tight">
                  {pricing.title}
                </h3>
              </div>
              <span className="shrink-0 px-3 py-1 rounded-full bg-charcoal-950 text-paper-50 font-mono text-[10px] uppercase tracking-wider">
                {pricing.isInbound ? 'Inbound' : 'Outbound'}
              </span>
            </div>

            <div className="mt-5 space-y-3.5 text-sm">
              <div className="flex justify-between gap-4 text-charcoal-600">
                <span className="shrink-0">Recommended Stops</span>
                <span className="font-medium text-charcoal-950 text-right">{pricing.stops}</span>
              </div>
              <div className="flex justify-between gap-4 text-charcoal-600">
                <span className="shrink-0">Duration &amp; Group</span>
                <span className="font-medium text-charcoal-950 text-right tabular-nums">
                  {days} Days · {guests} {guests === 1 ? 'Traveler' : 'Travelers'}
                </span>
              </div>
              <div className="flex justify-between gap-4 text-charcoal-600">
                <span className="shrink-0">Selected Add-Ons</span>
                <span className="font-medium text-charcoal-950 text-right">
                  {selectedAddons.length > 0
                    ? selectedAddons.map((a) => a.name).join(', ')
                    : 'None selected'}
                </span>
              </div>
            </div>

            <div className="mt-6 p-5 bg-paper-200/80 border border-charcoal-200 kachni-hatch">
              <div className="mb-3 space-y-1.5 text-xs text-charcoal-600">
                <div className="flex justify-between gap-3">
                  <span>Base estimate ({days} days × {guests} {guests === 1 ? 'traveler' : 'travelers'})</span>
                  <span className="font-mono tabular-nums">{formatINR(pricing.baseTotal)}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span>Selected add-ons ({guests} {guests === 1 ? 'traveler' : 'travelers'})</span>
                  <span className="font-mono tabular-nums">{formatINR(pricing.addonsTotal)}</span>
                </div>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-600">
                  Estimated Total
                </span>
                <motion.span
                  key={pricing.total}
                  initial={{ opacity: 0.4, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif text-4xl text-charcoal-950 tabular-nums"
                >
                  {formatINR(pricing.total)}
                </motion.span>
              </div>
              <p className="text-xs font-mono text-charcoal-600 mt-1 text-right tabular-nums">
                Approx. {formatINR(pricing.perPerson)} / traveler
              </p>
              <p className="mt-3 text-xs leading-relaxed text-charcoal-600">
                Planning estimate only. Confirm what is included, any additional costs, and the final price with
                the route desk before booking.
              </p>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={() =>
                  onApplyBlueprint({
                    title: pricing.title,
                    days,
                    guests,
                    total: formatINR(pricing.total),
                    addons: selectedAddons.map((a) => a.name),
                  })
                }
                className="flex-1 py-3 px-5 rounded-full bg-charcoal-950 text-paper-50 text-xs font-semibold hover:bg-charcoal-800 transition-colors inline-flex items-center justify-center gap-1.5"
              >
                Use This Plan
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
              <a
                href={pricing.waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-5 rounded-full border border-charcoal-400 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Desk
              </a>
            </div>
          </div>
        </div>
      </div>

      <MithilaBorder variant="dark" compact />
    </section>
  );
}
