import React, { useId } from 'react';

/**
 * Repeating monochrome Madhubani (Kachni) architectural border frieze
 * Inspired by traditional Mithila double-line diamond, beaded circle, and lotus-bud borders.
 */
export function MithilaBorder({ variant = 'light', compact = false, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const stroke = variant === 'dark' ? '#FAF8F4' : '#111215';
  const height = compact ? 18 : 28;
  const patternId = `mithila-frieze-${uid}`;

  return (
    <div className={`w-full overflow-hidden select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        width="100%"
        height={height}
        className="block w-full"
        preserveAspectRatio="none"
      >
        <defs>
          {compact ? (
            <pattern id={patternId} width="32" height="18" patternUnits="userSpaceOnUse">
              {/* Top & bottom double hairlines */}
              <line x1="0" y1="1.5" x2="32" y2="1.5" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.45" />
              <line x1="0" y1="4" x2="32" y2="4" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.28" />
              <line x1="0" y1="14" x2="32" y2="14" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.28" />
              <line x1="0" y1="16.5" x2="32" y2="16.5" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.45" />
              {/* Alternating filled diamond & open beaded diamond */}
              <polygon points="8,5.5 13.5,9 8,12.5 2.5,9" fill={stroke} fillOpacity="0.72" />
              <polygon points="24,5.5 29.5,9 24,12.5 18.5,9" fill="none" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.65" />
              <circle cx="24" cy="9" r="1.1" fill={stroke} fillOpacity="0.75" />
              {/* Fine Kachni separator ticks */}
              <line x1="16" y1="5" x2="16" y2="13" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.3" />
            </pattern>
          ) : (
            <pattern id={patternId} width="64" height="28" patternUnits="userSpaceOnUse">
              {/* Outer double ink lines */}
              <line x1="0" y1="1.5" x2="64" y2="1.5" stroke={stroke} strokeWidth="1" strokeOpacity="0.42" />
              <line x1="0" y1="4.5" x2="64" y2="4.5" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.25" />
              <line x1="0" y1="23.5" x2="64" y2="23.5" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.25" />
              <line x1="0" y1="26.5" x2="64" y2="26.5" stroke={stroke} strokeWidth="1" strokeOpacity="0.42" />

              {/* Center Kachni Lotus & Diamond motif */}
              {/* Left diamond (solid ink) */}
              <polygon points="10,9 17,14 10,19 3,14" fill={stroke} fillOpacity="0.75" />
              {/* Fine parallel hatching next to diamond */}
              <line x1="20" y1="7" x2="20" y2="21" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.35" />
              <line x1="22.5" y1="7" x2="22.5" y2="21" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.35" />

              {/* Stylized Mithila lotus bud */}
              <path
                d="M26,18.5 C26,11.5 32,7.5 32,7.5 C32,7.5 38,11.5 38,18.5 Z"
                fill="none"
                stroke={stroke}
                strokeWidth="1"
                strokeOpacity="0.72"
              />
              <path
                d="M29,18.5 C29,13.5 32,10.5 32,10.5 C32,10.5 35,13.5 35,18.5"
                fill="none"
                stroke={stroke}
                strokeWidth="0.75"
                strokeOpacity="0.55"
              />
              <circle cx="32" cy="15.5" r="1.2" fill={stroke} fillOpacity="0.75" />

              {/* Parallel hatching right */}
              <line x1="41.5" y1="7" x2="41.5" y2="21" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.35" />
              <line x1="44" y1="7" x2="44" y2="21" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.35" />

              {/* Beaded circle motif */}
              <circle cx="54" cy="14" r="4.5" fill="none" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.65" />
              <circle cx="54" cy="14" r="1.6" fill={stroke} fillOpacity="0.78" />
              <circle cx="47.5" cy="14" r="0.9" fill={stroke} fillOpacity="0.5" />
              <circle cx="60.5" cy="14" r="0.9" fill={stroke} fillOpacity="0.5" />
            </pattern>
          )}
        </defs>
        <rect width="100%" height={height} fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Concentric Madhubani Kachni Sun-Lotus Mandala
 * Used as a refined, slowly rotating architectural ink watermark.
 */
export function MithilaMandala({ variant = 'dark', className = '' }) {
  const stroke = variant === 'dark' ? '#FAF8F4' : '#111215';
  const petals16 = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const petals24 = Array.from({ length: 24 }, (_, i) => i * 15);
  const beads32 = Array.from({ length: 32 }, (_, i) => i * 11.25);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      className={`select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Concentric ink guide rings */}
      <circle cx="200" cy="200" r="188" stroke={stroke} strokeWidth="1" strokeOpacity="0.55" />
      <circle cx="200" cy="200" r="182" stroke={stroke} strokeWidth="0.75" strokeDasharray="3 4" strokeOpacity="0.5" />
      <circle cx="200" cy="200" r="138" stroke={stroke} strokeWidth="1.1" strokeOpacity="0.65" />
      <circle cx="200" cy="200" r="132" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.45" />
      <circle cx="200" cy="200" r="92" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.7" />
      <circle cx="200" cy="200" r="56" stroke={stroke} strokeWidth="1" strokeOpacity="0.65" />
      <circle cx="200" cy="200" r="24" stroke={stroke} strokeWidth="1" strokeOpacity="0.75" />

      {/* Outer 16 pointed lotus petals with Kachni hatching */}
      {petals16.map((deg) => (
        <g key={`outer-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 18 C212 38 214 50 214 62 L186 62 C186 50 188 38 200 18 Z"
            stroke={stroke}
            strokeWidth="1"
            strokeOpacity="0.72"
          />
          <line x1="200" y1="22" x2="200" y2="62" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.5" />
          {/* Left Kachni parallel hatches */}
          <line x1="191" y1="45" x2="200" y2="39" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.45" />
          <line x1="189" y1="53" x2="200" y2="47" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.45" />
          <line x1="188" y1="60" x2="200" y2="54" stroke={stroke} strokeWidth="0.65" strokeOpacity="0.45" />
          {/* Right dot-work */}
          <circle cx="205" cy="44" r="1.1" fill={stroke} fillOpacity="0.65" />
          <circle cx="207" cy="52" r="1.1" fill={stroke} fillOpacity="0.65" />
          <circle cx="204" cy="57" r="1.1" fill={stroke} fillOpacity="0.65" />
        </g>
      ))}

      {/* Middle 24 scalloped Kachni arches */}
      {petals24.map((deg) => (
        <g key={`mid-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M194 108 C194 90 200 72 200 72 C200 72 206 90 206 108"
            stroke={stroke}
            strokeWidth="1.05"
            strokeOpacity="0.7"
          />
          <circle cx="200" cy="96" r="1.5" fill={stroke} fillOpacity="0.6" />
        </g>
      ))}

      {/* Inner beaded ring */}
      {beads32.map((deg) => (
        <g key={`bead-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <circle cx="200" cy="118" r="1.6" fill={stroke} fillOpacity="0.65" />
        </g>
      ))}

      {/* Core 16 lotus rays */}
      {petals16.map((deg) => (
        <g key={`core-${deg}`} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 144 C205 156 205 168 200 176 C195 168 195 156 200 144 Z"
            stroke={stroke}
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />
        </g>
      ))}

      <circle cx="200" cy="200" r="8" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.8" />
      <circle cx="200" cy="200" r="3" fill={stroke} fillOpacity="0.85" />
    </svg>
  );
}

/**
 * Minimal Kachni diamond & lotus emblem for section eyebrow headers
 */
export function MithilaLotusMark({ variant = 'light', className = '' }) {
  const stroke = variant === 'dark' ? '#FAF8F4' : '#111215';
  return (
    <svg
      width="22"
      height="14"
      viewBox="0 0 22 14"
      fill="none"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <polygon points="11,1 16,7 11,13 6,7" stroke={stroke} strokeWidth="1.1" />
      <circle cx="11" cy="7" r="1.6" fill={stroke} />
      <line x1="0" y1="7" x2="4" y2="7" stroke={stroke} strokeWidth="1" strokeOpacity="0.6" />
      <line x1="18" y1="7" x2="22" y2="7" stroke={stroke} strokeWidth="1" strokeOpacity="0.6" />
    </svg>
  );
}

/**
 * Architectural corner ornament for archival folio cards
 */
export function MithilaCornerAccent({ position = 'tl', variant = 'light' }) {
  const stroke = variant === 'dark' ? '#FAF8F4' : '#111215';
  const posClass = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5 rotate-90',
    br: 'bottom-2.5 right-2.5 rotate-180',
    bl: 'bottom-2.5 left-2.5 -rotate-90',
  }[position];

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className={`absolute pointer-events-none select-none opacity-45 ${posClass}`}
      aria-hidden="true"
    >
      <path d="M1 17V1H17" stroke={stroke} strokeWidth="1.1" />
      <path d="M4.5 13.5V4.5H13.5" stroke={stroke} strokeWidth="0.75" strokeOpacity="0.7" />
      <circle cx="4.5" cy="4.5" r="1.4" fill={stroke} />
    </svg>
  );
}
