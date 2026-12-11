import React, { useState } from 'react';
import { CONTACT } from '../data/siteData';
import { MithilaBorder, MithilaMandala } from './MithilaArt';

export default function Footer({ onToast }) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    onToast('Subscribed to Undiscovered Roads dispatches');
    setEmail('');
  };

  return (
    <footer className="relative bg-charcoal-950 text-paper-100 overflow-hidden pb-24 md:pb-12">
      <MithilaBorder variant="dark" />

      {/* Subtle Rotating Mandala Watermark */}
      <div className="absolute right-[-120px] bottom-[-140px] w-[380px] h-[380px] opacity-[0.06] pointer-events-none">
        <MithilaMandala variant="dark" className="w-full h-full animate-spin-slow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-paper-100/12">
          {/* Brand Column */}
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
              An integrated two-way travel platform redefining multi-day tourism in Bihar while offering trusted domestic and international journeys.
            </p>

            <div className="mt-6 space-y-1.5 font-mono text-xs text-charcoal-300">
              <p className="font-sans font-medium text-paper-50">{CONTACT.deskLead}</p>
              <p>
                <a href={CONTACT.phones[0].href} className="hover:text-paper-50 transition-colors">
                  {CONTACT.phones[0].label}
                </a>
                <span className="mx-1.5 text-charcoal-600">|</span>
                <a href={CONTACT.phones[1].href} className="hover:text-paper-50 transition-colors">
                  {CONTACT.phones[1].label}
                </a>
              </p>
              <p>
                <a href={`mailto:${CONTACT.email}`} className="hover:text-paper-50 transition-colors">
                  {CONTACT.email}
                </a>
              </p>
            </div>
          </div>

          {/* Navigate Column */}
          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-charcoal-300 font-light">
              <li>
                <a href="#frames" className="hover:text-paper-50 transition-colors">
                  Field Frames
                </a>
              </li>
              <li>
                <a href="#expeditions" className="hover:text-paper-50 transition-colors">
                  Circuits &amp; Tours
                </a>
              </li>
              <li>
                <a href="#builder" className="hover:text-paper-50 transition-colors">
                  Trip Builder
                </a>
              </li>
              <li>
                <a href="#model" className="hover:text-paper-50 transition-colors">
                  Two-Way Model
                </a>
              </li>
              <li>
                <a href="#segments" className="hover:text-paper-50 transition-colors">
                  Who We Serve
                </a>
              </li>
              <li>
                <a href="#plan" className="hover:text-paper-50 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-editorial text-charcoal-400">
              Route Dispatches
            </p>
            <p className="mt-4 text-sm text-charcoal-400 font-light leading-relaxed">
              Receive seasonal Bihar circuit dates, festival departures, and transparent outbound offers.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-charcoal-900 border border-paper-100/15 text-sm text-paper-50 placeholder:text-charcoal-500 focus:outline-none focus:border-paper-100"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-paper-100 text-charcoal-950 text-xs font-semibold hover:bg-paper-200 transition-colors shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="py-8 border-b border-paper-100/10">
          <p className="font-serif text-4xl sm:text-6xl lg:text-7xl tracking-tight text-paper-100/90 leading-none">
            Undiscovered <span className="italic text-charcoal-400">Roads.</span>
          </p>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-charcoal-500">
          <p>&copy; 2026 Undiscovered Roads · Explore the Unexplored</p>
          <a href="#top" className="hover:text-paper-100 transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
