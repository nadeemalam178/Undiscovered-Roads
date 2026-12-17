import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv } from 'vite';
import { ALL_DESTINATIONS, CONTACT, EXPEDITIONS, formatINR } from '../src/data/siteData.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputDir = path.join(root, 'dist');
const baseTemplate = await readFile(path.join(outputDir, 'index.html'), 'utf8');
const stylesheet = baseTemplate.match(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/)?.[1];
const configuredSiteUrl = (
  process.env.VITE_PUBLIC_SITE_URL || loadEnv('production', root, 'VITE_').VITE_PUBLIC_SITE_URL || ''
).trim();
let siteUrl = '';

if (configuredSiteUrl) {
  const parsedUrl = new URL(configuredSiteUrl);
  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error('VITE_PUBLIC_SITE_URL must use HTTP or HTTPS.');
  }
  siteUrl = parsedUrl.origin;
}

if (!stylesheet) throw new Error('Production stylesheet link was not found in dist/index.html.');

function absoluteUrl(value) {
  return siteUrl ? `${siteUrl}${value}` : value;
}

function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

function makeDocument({ title, description, image, pathName, schema, content }) {
  const canonical = siteUrl
    ? `<link rel="canonical" href="${escapeHtml(`${siteUrl}${pathName}`)}" />`
    : '';
  const pageTemplate = `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="theme-color" content="#171714" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Undiscovered Roads" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${escapeHtml(image)}" />
    ${canonical ? `<meta property="og:url" content="${escapeHtml(`${siteUrl}${pathName}`)}" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(image)}" />
    <link rel="icon" type="image/png" href="/assets/logo.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="${stylesheet}" />
    ${canonical}
    <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
    <style>
      body { margin: 0; background: #faf8f4; color: #111215; font-family: Outfit, system-ui, sans-serif; }
      .page { max-width: 860px; margin: 0 auto; padding: 1.5rem 1.25rem 5rem; }
      .topbar { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding: .5rem 0 1.5rem; border-bottom: 1px solid #d6d2cb; }
      .topbar a, .actions a { color: inherit; }
      .brand { font-size: .85rem; letter-spacing: .12em; text-transform: uppercase; text-decoration: none; }
      .eyebrow { margin-top: 2rem; font: 500 .7rem 'JetBrains Mono', monospace; letter-spacing: .12em; text-transform: uppercase; color: #625f58; }
      h1, h2 { font-family: 'Instrument Serif', Georgia, serif; font-weight: 400; }
      h1 { font-size: clamp(2.5rem, 8vw, 4.5rem); line-height: .98; margin: .5rem 0 1rem; }
      h2 { font-size: 2rem; margin: 2rem 0 .75rem; }
      .hero-image { width: 100%; max-height: 460px; object-fit: cover; margin: 1.5rem 0; }
      .copy { line-height: 1.7; color: #42413c; }
      .list { padding-left: 1.25rem; line-height: 1.8; }
      .callout { padding: 1rem 1.25rem; background: #eeece7; border-left: 3px solid #171714; line-height: 1.6; }
      .actions { display: flex; flex-wrap: wrap; gap: .75rem; margin: 1.5rem 0; }
      .actions a, .actions button { padding: .75rem 1rem; border-radius: 999px; border: 1px solid #333; background: transparent; font: inherit; font-size: .9rem; }
      .actions a.primary { background: #171714; color: #fff; text-decoration: none; }
      .muted { color: #625f58; font-size: .9rem; }
      @media print { .no-print, .topbar { display: none !important; } .page { max-width: none; padding: 0; } a { color: inherit; } }
    </style>
  </head>
  <body>
    <main class="page">
      <header class="topbar no-print">
        <a class="brand" href="/">Undiscovered Roads</a>
        <a href="/#destinations">Explore all destinations</a>
      </header>
      ${content}
      <footer class="actions no-print">
        <a class="primary" href="/#plan">Ask the Patna route desk</a>
        <a href="/">Back to the website</a>
      </footer>
    </main>
  </body>
</html>`;
  return pageTemplate;
}

async function writePage(relativePath, html) {
  const destination = path.join(outputDir, relativePath);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, html, 'utf8');
}

for (const place of ALL_DESTINATIONS) {
  const pathName = `/destinations/${place.id}/`;
  const title = `${place.name} Travel Guide | Undiscovered Roads`;
  const description = `${place.description} Best time to visit: ${place.bestTime}. Plan a trip with Undiscovered Roads, coordinated from Patna.`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name: place.name,
    description: place.description,
    image: absoluteUrl(place.image),
    containedInPlace: { '@type': 'AdministrativeArea', name: place.region },
  };
  const whatsappHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hi Undiscovered Roads, I would like to plan a trip to ${place.name} (${place.region}). Please share an itemized written estimate and confirm arrangements for my dates.`
  )}`;
  const content = `
    <p class="eyebrow">${escapeHtml(place.region)} · ${escapeHtml(place.subtitle)}</p>
    <h1>${escapeHtml(place.name)}</h1>
    <img class="hero-image" src="${escapeHtml(place.image)}" alt="${escapeHtml(place.name)}" />
    <p class="copy">${escapeHtml(place.description)}</p>
    <h2>Plan your visit</h2>
    <p class="callout"><strong>Best time to visit:</strong> ${escapeHtml(place.bestTime)}. Confirm current access, weather, local conditions and travel arrangements before departure.</p>
    <div class="actions no-print">
      <a class="primary" href="/#plan">Plan a trip to ${escapeHtml(place.name)}</a>
      <a href="${escapeHtml(whatsappHref)}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
      <a href="/#destinations">Browse destinations</a>
    </div>`;
  await writePage(`destinations/${place.id}/index.html`, makeDocument({
    title, description, image: absoluteUrl(place.image), pathName, schema, content,
  }));
}

for (const expedition of EXPEDITIONS) {
  const pathName = `/trips/${expedition.id}/`;
  const title = `${expedition.title} | Undiscovered Roads`;
  const description = `${expedition.tagline} ${expedition.days}-day journey coordinated from Patna. View the itinerary, planned departures and starting estimate.`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: expedition.title,
    description: expedition.tagline,
    image: absoluteUrl(expedition.image),
  };
  const itinerary = expedition.itinerary.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const inclusions = expedition.inclusions.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  const dates = expedition.nextDates.map((date) => `<li>${escapeHtml(date)}</li>`).join('');
  const whatsappHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    `Hi Undiscovered Roads, I am interested in ${expedition.title}. Please confirm availability for a planned departure and share a written quote for my dates and group size.`
  )}`;
  const content = `
    <p class="eyebrow">${escapeHtml(expedition.code)} · ${escapeHtml(expedition.direction)} · ${escapeHtml(expedition.category)}</p>
    <h1>${escapeHtml(expedition.title)}</h1>
    <p class="copy">${escapeHtml(expedition.region)} · ${expedition.days} days · ${escapeHtml(expedition.pace)}</p>
    <img class="hero-image" src="${escapeHtml(expedition.image)}" alt="${escapeHtml(expedition.title)}" />
    <p class="copy">${escapeHtml(expedition.tagline)}</p>
    <h2>Day-by-day itinerary</h2>
    <ol class="list">${itinerary}</ol>
    <h2>Planned inclusions</h2>
    <ul class="list">${inclusions}</ul>
    <h2>Planned departures</h2>
    <ul class="list">${dates}</ul>
    <p class="callout">Dates are planned departures, not live availability. Starting estimate: <strong>${formatINR(expedition.price)} per person</strong>. Final availability, inclusions, exclusions, permits and price must be confirmed in a written quote with the route desk before booking. This website does not take payment.</p>
    <div class="actions no-print">
      <a class="primary" href="/#plan">Ask about this trip</a>
      <a href="${escapeHtml(whatsappHref)}" target="_blank" rel="noopener noreferrer">Check dates on WhatsApp</a>
      <button type="button" onclick="window.print()">Print / Save as PDF</button>
    </div>`;
  await writePage(`trips/${expedition.id}/index.html`, makeDocument({
    title, description, image: absoluteUrl(expedition.image), pathName, schema, content,
  }));
}

if (siteUrl) {
  const urls = [
    `${siteUrl}/`,
    `${siteUrl}/pinddaan-planning-checklist/`,
    ...ALL_DESTINATIONS.map((place) => `${siteUrl}/destinations/${place.id}/`),
    ...EXPEDITIONS.map((expedition) => `${siteUrl}/trips/${expedition.id}/`),
  ];
  await writeFile(
    path.join(outputDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join('\n')}\n</urlset>\n`,
    'utf8'
  );
  await writeFile(
    path.join(outputDir, 'robots.txt'),
    `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
    'utf8'
  );
}

console.log(`Generated ${ALL_DESTINATIONS.length} destination pages and ${EXPEDITIONS.length} trip pages.`);
