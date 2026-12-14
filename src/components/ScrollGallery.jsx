import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { EDITORIAL_FRAMES } from '../data/siteData';
import { MithilaBorder, MithilaCornerAccent, MithilaLotusMark } from './MithilaArt';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollGallery({ onSelectExpedition }) {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const mobileScrollRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const pinEl = pinRef.current;
      if (!track || !pinEl) return;

      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: () => `+=${getScrollAmount() * 1.15}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      });

      // Subtle inner-image horizontal parallax while gliding
      const imgs = track.querySelectorAll('.gallery-parallax-img');
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -6, scale: 1.12 },
          {
            xPercent: 6,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: img,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const scrollMobile = (dir) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="frames"
      ref={sectionRef}
      className="relative bg-paper-100 text-charcoal-950 overflow-hidden"
    >
      <MithilaBorder variant="light" />

      {/* Desktop GSAP Pinned Horizontal Scroll Container */}
      <div ref={pinRef} className="hidden lg:flex flex-col justify-center min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-8 w-full mb-10 flex items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-editorial text-charcoal-500">
              <MithilaLotusMark variant="light" />
              <span>Journey Photo Gallery</span>
            </div>
            <h2 className="mt-2 font-serif text-5xl xl:text-6xl tracking-tight leading-[1.02] text-charcoal-950">
              Unexplored <span className="italic">Frames</span> Across the Route.
            </h2>
          </div>

          <div className="flex flex-col items-end gap-2.5 min-w-[220px]">
            <div className="flex items-center justify-between w-full font-mono text-[11px] uppercase tracking-editorial text-charcoal-500">
              <span>Scroll to glide</span>
              <span className="tabular-nums text-charcoal-900">
                {String(Math.min(EDITORIAL_FRAMES.length, Math.max(1, Math.round(progress * (EDITORIAL_FRAMES.length - 1)) + 1))).padStart(2, '0')} / {String(EDITORIAL_FRAMES.length).padStart(2, '0')}
              </span>
            </div>
            <div className="w-full h-[2px] bg-charcoal-200 overflow-hidden">
              <div
                className="h-full bg-charcoal-950 transition-all duration-150"
                style={{ width: `${Math.max(8, progress * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal Track */}
        <div ref={trackRef} className="flex items-stretch gap-8 pl-8 xl:pl-[calc((100vw-80rem)/2+2rem)] pr-24 w-max">
          {EDITORIAL_FRAMES.map((frame) => (
            <article
              key={frame.folio}
              onClick={() => onSelectExpedition(frame.expeditionId)}
              className="group relative w-[430px] xl:w-[480px] shrink-0 bg-paper-50 mithila-frame p-4 cursor-pointer transition-transform duration-500 ease-editorial hover:-translate-y-1.5"
            >
              <MithilaCornerAccent position="tl" variant="light" />
              <MithilaCornerAccent position="tr" variant="light" />

              {/* Framed Archival Print Image */}
              <div className="relative aspect-[16/11] overflow-hidden bg-charcoal-900">
                <img
                  src={frame.image}
                  alt={frame.title}
                  className="gallery-parallax-img w-full h-full object-cover will-change-transform transition-opacity duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/65 via-transparent to-charcoal-950/20" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 bg-charcoal-950/85 text-paper-50 font-mono text-[10px] tracking-editorial uppercase">
                    Photo {frame.folio}
                  </span>
                  <span className="px-2.5 py-1 bg-paper-100/95 text-charcoal-950 text-[10px] font-semibold tracking-wider uppercase">
                    {frame.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-paper-100">
                  <span className="font-mono text-[10px] tracking-wider opacity-90">{frame.coord}</span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium bg-charcoal-950/75 px-2.5 py-1 rounded-full opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Open Circuit
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Editorial Print Caption */}
              <div className="pt-4 pb-1 px-1">
                <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-charcoal-500">
                  <MapPin className="w-3 h-3" />
                  <span>{frame.location}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-3xl text-charcoal-950 leading-tight group-hover:italic transition-all">
                  {frame.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal-600 font-light leading-relaxed">
                  {frame.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Touch-Scrollable Snap Gallery */}
      <div className="lg:hidden py-14 px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-editorial text-charcoal-500">
              <MithilaLotusMark variant="light" />
              <span>Journey Photo Gallery</span>
            </div>
            <h2 className="mt-1.5 font-serif text-4xl sm:text-5xl text-charcoal-950 leading-none">
              Unexplored <span className="italic">Frames</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollMobile(-1)}
              aria-label="Scroll frames left"
              className="w-9 h-9 rounded-full border border-charcoal-300 flex items-center justify-center text-charcoal-800 hover:bg-charcoal-950 hover:text-paper-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollMobile(1)}
              aria-label="Scroll frames right"
              className="w-9 h-9 rounded-full border border-charcoal-300 flex items-center justify-center text-charcoal-800 hover:bg-charcoal-950 hover:text-paper-50 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={mobileScrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6"
        >
          {EDITORIAL_FRAMES.map((frame) => (
            <article
              key={frame.folio}
              onClick={() => onSelectExpedition(frame.expeditionId)}
              className="snap-start w-[82vw] sm:w-[380px] shrink-0 bg-paper-50 mithila-frame p-3.5 cursor-pointer"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-charcoal-900">
                <img
                  src={frame.image}
                  alt={frame.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-charcoal-950/85 text-paper-50 font-mono text-[10px] tracking-editorial uppercase">
                  Photo {frame.folio}
                </span>
              </div>
              <div className="pt-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal-500">
                  {frame.location}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-charcoal-950">{frame.title}</h3>
                <p className="mt-1.5 text-xs text-charcoal-600 leading-relaxed">{frame.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <MithilaBorder variant="light" compact />
    </section>
  );
}
