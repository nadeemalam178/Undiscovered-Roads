import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CONTACT } from '../data/siteData';
import { MithilaBorder, MithilaCornerAccent, MithilaLotusMark, MithilaMandala } from './MithilaArt';

const PINDDAAN_PILLARS = [
  {
    num: '01',
    title: 'Ask about priest coordination',
    detail:
      'If you need help coordinating ritual providers, ask who will be involved, what arrangements are covered, and which details your family should confirm directly.',
  },
  {
    num: '02',
    title: 'Sites & family preferences',
    detail:
      'Share the places and family preferences you would like to discuss. Confirm current access, sequence, and service arrangements with the route desk before travel.',
  },
  {
    num: '03',
    title: 'Plan for comfort and access',
    detail:
      'Tell the desk about travel pace, transfer preferences, rest breaks, and any mobility support you want to discuss. Confirm availability before booking.',
  },
  {
    num: '04',
    title: 'Request a written cost breakdown',
    detail:
      'Ask for separate written amounts for accommodation, transfers, and any ritual or provider fees. Confirm what is included and who receives each payment.',
  },
];

export default function PinddaanSection({ onRequestPinddaan }) {
  const waHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Namaste Undiscovered Roads, our family would like to plan a Gaya Ji visit. Please share guidance and a written breakdown of arrangements and costs.'
  )}`;

  return (
    <section
      id="pinddaan"
      className="relative bg-charcoal-950 text-paper-100 overflow-hidden"
    >
      <MithilaBorder variant="dark" />

      {/* Centered Sacred Mandala Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] opacity-[0.055] pointer-events-none">
        <MithilaMandala variant="dark" className="w-full h-full animate-spin-slow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        {/* Centered Reverent Header */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-widest2 text-paper-200/80">
            <MithilaLotusMark variant="dark" />
            <span>Sacred Ancestral Seva · Phalgu River</span>
            <MithilaLotusMark variant="dark" />
          </div>

          <h2 className="mt-4 font-serif text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.98] text-paper-50">
            Pinddaan at <span className="italic text-paper-200">Gaya Ji.</span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-charcoal-300 font-light leading-relaxed max-w-2xl mx-auto">
            Families travel to Gaya Ji to honour their ancestors. The route desk can discuss transport, stays, and service-coordination needs; confirm arrangements, availability, and costs in writing for your dates.
          </p>
        </div>

        {/* Asymmetric Editorial Split: Archival Photo + 4 Pillars */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Framed Vishnupad Sanctuary Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative bg-charcoal-900 mithila-frame-dark p-4 flex flex-col"
          >
            <MithilaCornerAccent position="tl" variant="dark" />
            <MithilaCornerAccent position="tr" variant="dark" />
            <MithilaCornerAccent position="bl" variant="dark" />
            <MithilaCornerAccent position="br" variant="dark" />

            <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] overflow-hidden bg-charcoal-950">
              <img
                src="/assets/destinations/gayaji-pinddaan.jpg"
                alt="Sacred Vishnupad Temple, Gaya Ji, Bihar"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/15 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-mono text-[10px] uppercase tracking-editorial text-paper-200/80">
                  24.7779° N · 85.0080° E
                </p>
                <p className="font-serif text-2xl text-paper-50 mt-0.5">
                  Vishnupad Mandir &amp; Phalgu Ghat
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-paper-100/10 flex items-center justify-between text-xs font-mono text-charcoal-300">
              <span>1-Day · 2-Day · Seasonal Planning</span>
              <span className="text-paper-100">Ask about dates</span>
            </div>
          </motion.div>

          {/* Right 4 Pillars + Dedicated Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PINDDAAN_PILLARS.map((item) => (
                <div
                  key={item.num}
                  className="p-5 sm:p-6 bg-charcoal-900/85 border border-paper-100/12 hover:border-paper-100/30 transition-colors"
                >
                  <span className="font-mono text-[10px] tracking-editorial text-charcoal-400">
                    {item.num}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl text-paper-50 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-charcoal-300 font-light leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Dedicated Gaya Ji Concierge Callout */}
            <div className="p-6 sm:p-7 bg-paper-100 text-charcoal-950 mithila-frame flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-500">
                  Gaya Ji Family Planning · Patna Desk
                </p>
                <p className="mt-1 font-serif text-2xl sm:text-3xl text-charcoal-950 leading-tight">
                  Plan Gaya Ji with Bodh Gaya or Kashi.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onRequestPinddaan}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-charcoal-950 text-paper-50 text-xs font-semibold hover:bg-charcoal-800 transition-colors"
                >
                  Plan a Gaya Ji Visit
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-charcoal-400 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Desk
                </a>
                <a
                  href="/pinddaan-planning-checklist/"
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-charcoal-400 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors"
                >
                  Family Checklist
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MithilaBorder variant="dark" compact />
    </section>
  );
}
