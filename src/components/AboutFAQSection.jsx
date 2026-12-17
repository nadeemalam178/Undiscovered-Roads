import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Compass, MapPin, MessageCircle, Route, ShieldCheck } from 'lucide-react';
import { CONTACT } from '../data/siteData';
import { MithilaLotusMark } from './MithilaArt';

const STEPS = [
  { number: '01', title: 'Tell us what matters', body: 'Share your destination, dates, group size, travel pace and any special requirements.' },
  { number: '02', title: 'Shape the route together', body: 'Our Patna desk helps shape a practical itinerary around your priorities and the places you want to see.' },
  { number: '03', title: 'Review the details', body: 'Check the proposed route, inclusions, exclusions and written fare before you confirm anything.' },
  { number: '04', title: 'Travel with a direct contact', body: 'Keep the route desk contact handy for coordination before departure and while planning your journey.' },
];

const FAQS = [
  { q: 'Where do journeys start?', a: 'Most listed journeys are coordinated from Patna. Some routes include onward rail, road or flight connections; the desk will confirm the practical departure and meeting point for your itinerary.' },
  { q: 'Can I request a custom itinerary?', a: 'Yes. Use the trip planner to share your preferred destinations, dates, group size and travel style. The route desk can discuss a custom plan based on your requirements.' },
  { q: 'Are the displayed package prices final?', a: 'Displayed prices are starting estimates per person. The final written quote depends on travel dates, group size, room configuration, availability and the exact inclusions. Confirm the full quote before making a payment.' },
  { q: 'What is included in a journey?', a: 'Each expedition lists its planned inclusions and day-wise itinerary. Ask the route desk to confirm exclusions, taxes, permits, meals and any optional services in writing for your dates.' },
  { q: 'Can you coordinate Gaya Ji Pinddaan?', a: 'The site has a dedicated Gaya Ji Pinddaan section. Share your family requirements and preferred dates so the desk can explain available coordination and seva details.' },
  { q: 'Do you arrange trips to Nepal?', a: 'Nepal journeys are listed on the site. Entry documentation and route requirements depend on each traveller and current rules, so confirm the required documents with the desk before booking.' },
  { q: 'How do I confirm a booking?', a: 'Send your inquiry using the WhatsApp or email draft, or submit it through the website inquiry service when enabled. Review the itinerary and written quote with the route desk. This website does not collect online payments. Confirm official payment instructions directly with the desk before transferring money.' },
];

function FaqItem({ item, index, open, onToggle }) {
  return (
    <div className="border-b border-charcoal-200 last:border-b-0">
      <button type="button" onClick={onToggle} aria-expanded={open} className="w-full py-5 flex items-center justify-between gap-5 text-left">
        <span className="flex items-start gap-4">
          <span className="font-mono text-[10px] text-charcoal-400 pt-1">{String(index + 1).padStart(2, '0')}</span>
          <span className="font-serif text-xl sm:text-2xl text-charcoal-950">{item.q}</span>
        </span>
        <ChevronDown className={open ? 'w-4 h-4 shrink-0 rotate-180 transition-transform' : 'w-4 h-4 shrink-0 transition-transform'} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="pl-8 sm:pl-10 pb-5 pr-8 text-sm text-charcoal-600 font-light leading-relaxed max-w-3xl">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AboutFAQSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <section id="about" className="relative py-20 sm:py-28 bg-paper-50 paper-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500">
                <MithilaLotusMark variant="light" /><span>About Undiscovered Roads</span>
              </div>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-charcoal-950">
                Travel with <span className="italic">context.</span><br />Not just checklists.
              </h2>
              <p className="mt-5 text-sm sm:text-base text-charcoal-600 font-light leading-relaxed">
                Undiscovered Roads is a Patna-coordinated travel desk focused on thoughtful journeys across Bihar and neighbouring regions, from heritage and sacred routes to the Eastern Himalaya, coastlines and Nepal.
              </p>
              <p className="mt-4 text-sm sm:text-base text-charcoal-600 font-light leading-relaxed">
                The aim is simple: make the route, inclusions and expected costs easier to understand before a traveller commits. Every journey starts with a conversation, not a payment button.
              </p>
              <a href="#plan" className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-charcoal-950 text-paper-50 text-xs font-semibold hover:bg-charcoal-800 transition-colors">
                Speak to the Patna desk <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <article className="sm:col-span-2 relative min-h-[230px] p-7 sm:p-9 bg-charcoal-950 text-paper-50 overflow-hidden">
                <div className="absolute -right-12 -bottom-16 w-64 h-64 rounded-full border border-paper-100/10" />
                <div className="absolute -right-2 -bottom-6 w-44 h-44 rounded-full border border-paper-100/10" />
                <MapPin className="w-5 h-5 text-charcoal-300" />
                <p className="mt-7 font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">Based in {CONTACT.city}</p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl">A direct route desk.</h3>
                <p className="mt-3 max-w-md text-sm text-charcoal-300 font-light leading-relaxed">Talk to a real contact about your route, timing and practical travel needs before confirming your plan.</p>
              </article>
              <article className="p-6 sm:p-7 bg-white mithila-frame">
                <Route className="w-5 h-5 text-charcoal-700" />
                <h3 className="mt-5 font-serif text-2xl text-charcoal-950">Routes with purpose</h3>
                <p className="mt-2 text-sm text-charcoal-600 font-light leading-relaxed">Heritage, pilgrimage, nature, mountains and coastlines across six regions.</p>
              </article>
              <article className="p-6 sm:p-7 bg-white mithila-frame">
                <ShieldCheck className="w-5 h-5 text-charcoal-700" />
                <h3 className="mt-5 font-serif text-2xl text-charcoal-950">Clarity before booking</h3>
                <p className="mt-2 text-sm text-charcoal-600 font-light leading-relaxed">Review the itinerary, inclusions and final written quote before making a commitment.</p>
              </article>
            </div>
          </div>

          <div className="mt-20 sm:mt-24 pt-8 border-t border-charcoal-200">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500"><Compass className="w-3.5 h-3.5" /><span>A simple planning process</span></div>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-charcoal-950">From first message to open road.</h3>
              </div>
              <p className="max-w-sm text-sm text-charcoal-500 font-light leading-relaxed">A clear sequence helps you know what happens next, without pretending a website form is a confirmed reservation.</p>
            </div>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STEPS.map((step) => (
                <article key={step.number} className="border-t-2 border-charcoal-950 pt-4">
                  <span className="font-mono text-[11px] text-charcoal-400">{step.number}</span>
                  <h4 className="mt-4 font-serif text-2xl text-charcoal-950">{step.title}</h4>
                  <p className="mt-2 text-sm text-charcoal-600 font-light leading-relaxed">{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 sm:py-28 bg-paper-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500"><MithilaLotusMark variant="light" /><span>Useful Details</span></div>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-charcoal-950 leading-[1.02]">Before you <span className="italic">set out.</span></h2>
            <p className="mt-4 text-sm text-charcoal-600 font-light leading-relaxed">Straight answers to common planning questions. For date-specific availability and a final quote, contact the route desk directly.</p>
            <a href={'https://wa.me/' + CONTACT.whatsappNumber + '?text=' + encodeURIComponent('Hi Undiscovered Roads, I have a question about planning a journey.')} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-charcoal-950 underline underline-offset-4">
              <MessageCircle className="w-4 h-4" /> Ask the route desk
            </a>
          </div>
          <div className="lg:col-span-8 bg-white mithila-frame px-5 sm:px-8">
            {FAQS.map((item, index) => <FaqItem key={item.q} item={item} index={index} open={openFaq === index} onToggle={() => setOpenFaq(openFaq === index ? -1 : index)} />)}
          </div>
        </div>
      </section>
    </>
  );
}
