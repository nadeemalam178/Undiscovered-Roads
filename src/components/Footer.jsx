import React from 'react';
import { CONTACT } from '../data/siteData';
import { MithilaBorder, MithilaMandala } from './MithilaArt';

export default function Footer({ onToast }) {
  return (
    <footer className="relative bg-charcoal-950 text-paper-100 overflow-hidden pb-24 md:pb-12">
      <MithilaBorder variant="dark" />

      <div className="absolute right-[-120px] bottom-[-140px] w-[380px] h-[380px] opacity-[0.06] pointer-events-none">
        <MithilaMandala variant="dark" className="w-full h-full animate-spin-slow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-paper-100/12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="Undiscovered Roads Logo"
                className="h-11 w-auto object-contain"
              />
              <div className="flex flex-col leading-none">
                <span className="text-base font-medium tracking-[0.16em] text-paper-50 uppercase">
                  Undiscovered Roads
                </span>
                <span className="font-mono text-[10px] tracking-widest2 text-charcoal-400 mt-1 uppercase">
                  Explore the Unexplored
                </span>
              </div>
            </div>

            <p className="mt-5 text-sm text-charcoal-400 max-w-sm font-light leading-relaxed">
              Multi-day journeys across Bihar, West Bengal, Odisha, Uttar Pradesh, Sikkim, and Nepal—plus dignified Pinddaan arrangements at Gaya Ji.
            </p>

            <div className="mt-6 space-y-1.5 font-mono text-xs text-charcoal-300">
              <p className="font-sans font-medium text-paper-50">{CONTACT.deskLead}</p>
              <p>
                <a href={CONTACT.phones[0].href} className="hover:text-paper-50 transition-colors">
                  {CONTACT.phones[0].label}
                </a>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-paper-50 transition-colors">
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal-300 font-light">
              <li>
                <a href="#destinations" className="hover:text-paper-50 transition-colors">
                  Our Destinations (22)
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-paper-50 transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#pinddaan" className="hover:text-paper-50 transition-colors">
                  Pinddaan at Gaya Ji
                </a>
              </li>
              <li>
                <a href="#frames" className="hover:text-paper-50 transition-colors">
                  Photo Gallery
                </a>
              </li>
              <li>
                <a href="#expeditions" className="hover:text-paper-50 transition-colors">
                  Our Trips
                </a>
              </li>
              <li>
                <a href="#builder" className="hover:text-paper-50 transition-colors">
                  Trip Builder
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-paper-50 transition-colors">Frequently Asked Questions</a>
              </li>
              <li>
                <a href="#plan" className="hover:text-paper-50 transition-colors">
                  Patna Route Desk
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
              Trip Updates
            </p>
            <p className="mt-4 text-sm text-charcoal-400 font-light leading-relaxed">
              Ask our Patna desk about new departures, Pitru Paksha dates and seasonal journeys. Updates are shared directly, without pretending a newsletter backend exists.
            </p>
            <a
              href={`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent('Hi Undiscovered Roads, please share updates about upcoming journeys and departure dates.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-paper-100 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors"
            >
              Get Trip Updates on WhatsApp
            </a>
          </div>
        </div>

        <div className="py-8 border-b border-paper-100/10">
          <p className="font-serif text-4xl sm:text-6xl lg:text-7xl tracking-tight text-paper-100/90 leading-none">
            Undiscovered <span className="italic text-charcoal-400">Roads.</span>
          </p>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-charcoal-500">
          <p>&copy; 2026 Undiscovered Roads · Explore the Unexplored</p>
          <div className="flex items-center gap-5"><a href="/photo-credits.html" target="_blank" rel="noopener noreferrer" className="hover:text-paper-100 transition-colors">Photo credits</a><a href="#top" className="hover:text-paper-100 transition-colors">Back to top</a></div>
        </div>
      </div>
    </footer>
  );
}
