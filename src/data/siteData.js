export const CONTACT = {
  deskLead: 'Purushottam Bihari Sharma',
  city: 'Patna',
  phones: [
    { label: '7903143364', href: 'tel:+917903143364' },
    { label: '9155995944', href: 'tel:+919155995944' },
  ],
  email: 'purshottamkumar66@gmail.com',
  whatsappNumber: '917903143364',
};

export const HERO_CONTENT = {
  inbound: {
    eyebrow: 'Inbound · Curated Bihar Circuits',
    headlineLead: 'Explore Bihar',
    headlineItalic: 'beyond',
    headlineTail: 'the one-day stop.',
    subcopy:
      'Multi-day heritage, spiritual, wildlife, and Kachni craft circuits across Bihar—built with verified homestays, local storytellers, and 100% transparent pricing.',
    ctaText: 'Explore Bihar Circuits',
    image: '/assets/nalanda.jpg',
    imageAlt: 'Ancient Nalanda Mahavihara ruins and misty horizon at dawn',
    coord: '25.1357° N · 85.4430° E — NALANDA',
  },
  outbound: {
    eyebrow: 'Outbound · Patna to the World',
    headlineLead: 'Trusted departures from Bihar to the',
    headlineItalic: 'world.',
    headlineTail: '',
    subcopy:
      'Zero hidden fees and full assistance for Darjeeling, Sikkim, Varanasi, Nepal, Bhutan, Kerala, Himachal, Thailand, Dubai, and Europe.',
    ctaText: 'Explore Outbound Tours',
    image: '/assets/hero.jpg',
    imageAlt: 'Misty mountain ridge road at sunrise',
    coord: '27.4728° N · 89.6393° E — HIMALAYAN CORRIDOR',
  },
};

export const IMPACT_METRICS = [
  { target: 500, suffix: '+', label: 'Local Livelihoods Target' },
  { target: 4, suffix: ' Circuits', label: '3–5 Night Bihar Trails' },
  { target: 100, suffix: '%', label: 'Transparent Pricing' },
  { staticText: '24/7', label: 'On-Ground & Digital Support' },
];

export const EDITORIAL_FRAMES = [
  {
    folio: '01',
    expeditionId: 'buddhist-jain',
    title: 'Nalanda at First Light',
    location: 'Nalanda & Rajgir, Bihar',
    coord: '25.1357° N, 85.4430° E',
    tag: 'Inbound · Heritage',
    caption: 'Walk the fifth-century monastic courtyards before the day buses arrive.',
    image: '/assets/nalanda.jpg',
  },
  {
    folio: '02',
    expeditionId: 'craft-village',
    title: 'Kachni Ink & Tussar Looms',
    location: 'Madhubani & Bhagalpur, Bihar',
    coord: '26.3537° N, 86.0717° E',
    tag: 'Inbound · GI Craft',
    caption: 'Sit beside master Mithila pen-work artists and silk weavers in their courtyards.',
    image: '/assets/craft.jpg',
  },
  {
    folio: '03',
    expeditionId: 'eco-wildlife',
    title: 'Escarpments of Kaimur',
    location: 'Kaimur & Valmiki Reserve, Bihar',
    coord: '24.8559° N, 83.6111° E',
    tag: 'Inbound · Wild Frontier',
    caption: 'Mist-draped plateaus, waterfall gorges, and Terai tiger corridors.',
    image: '/assets/kaimur.jpg',
  },
  {
    folio: '04',
    expeditionId: 'darjeeling-sikkim',
    title: 'Cloud-Line Tea Estates',
    location: 'Darjeeling & Sikkim',
    coord: '27.0410° N, 88.2663° E',
    tag: 'Outbound · Himalaya',
    caption: 'Seamless departures from Patna to high-altitude passes and quiet mountain stays.',
    image: '/assets/meghalaya.jpg',
  },
  {
    folio: '05',
    expeditionId: 'nepal-bhutan',
    title: 'Cross-Border Monasteries',
    location: 'Pokhara, Paro & Thimphu',
    coord: '27.4305° N, 89.4133° E',
    tag: 'Outbound · Overland',
    caption: 'All permits, border logistics, and boutique valley stays handled end-to-end.',
    image: '/assets/spiti.jpg',
  },
  {
    folio: '06',
    expeditionId: 'varanasi-kolkata',
    title: 'River Ghats & Eastern Horizons',
    location: 'Varanasi, Sarnath & Kolkata',
    coord: '25.3176° N, 82.9739° E',
    tag: 'Outbound · Regional',
    caption: 'Dawn boats on the Ganga paired with colonial heritage walks in the East.',
    image: '/assets/kutch.jpg',
  },
];

export const EXPEDITIONS = [
  {
    id: 'buddhist-jain',
    code: 'UR-01',
    direction: 'Inbound',
    category: 'Buddhist & Jain',
    title: 'Buddhist & Jain Circuit',
    region: 'Bodh Gaya · Rajgir · Nalanda · Vaishali · Pawapuri',
    days: 4,
    pace: '3–5 Nights',
    price: 16500,
    nextDates: ['12 Jan 2027', '02 Feb 2027', '15 Mar 2027'],
    image: '/assets/nalanda.jpg',
    tagline:
      'Meditation retreats, ancient Nalanda Mahavihara ruins, and international monasteries without the 1-day rush.',
    inclusions: [
      'AC Transport & Verified Stays',
      'Multilingual Heritage Guide',
      'Litti Chokha & Local Culinary Walk',
      '24/7 On-Ground Support',
    ],
    itinerary: [
      'Day 1: Bodh Gaya Mahabodhi Temple & international monastery walk',
      'Day 2: Rajgir Vishwa Shanti Stupa, Venu Vana & meditation session',
      'Day 3: Ancient Nalanda University ruins & Pawapuri Jal Mandir',
      'Day 4: Vaishali Ashokan Pillar & Relic Stupa departure',
    ],
  },
  {
    id: 'ramayana-sufi',
    code: 'UR-02',
    direction: 'Inbound',
    category: 'Spiritual & Sufi',
    title: 'Ramayana, Sikh & Sufi Trail',
    region: 'Patna · Maner Sharif · Sitamarhi · Buxar',
    days: 4,
    pace: '3–4 Nights',
    price: 14800,
    nextDates: ['19 Jan 2027', '09 Feb 2027', '23 Mar 2027'],
    image: '/assets/hero.jpg',
    tagline:
      'Takht Sri Harmandir Sahib, Maner Sharif’s Sufi heritage, langar visits, and traditional regional cuisine.',
    inclusions: [
      'Intercity Private Vehicle',
      'Certified Cultural Storyteller',
      'Sufi Music & Heritage Walk',
      'Transparent All-Inclusive Fare',
    ],
    itinerary: [
      'Day 1: Patna — Takht Sri Harmandir Sahib, langar & Ganga ghat',
      'Day 2: Maner Sharif Sufi dargah & traditional culinary trail',
      'Day 3: Sitamarhi Janaki Sthan & Mithila cultural stop',
      'Day 4: Buxar heritage circuit & evening return',
    ],
  },
  {
    id: 'eco-wildlife',
    code: 'UR-03',
    direction: 'Inbound',
    category: 'Eco & Wildlife',
    title: 'Eco & Wildlife Circuit',
    region: 'Valmiki Tiger Reserve · Kakolat · Kaimur · Telhar Kund',
    days: 5,
    pace: '4–5 Nights',
    price: 19500,
    nextDates: ['25 Jan 2027', '16 Feb 2027', '10 Apr 2027'],
    image: '/assets/kaimur.jpg',
    tagline:
      'Jungle safaris, forest nature treks, bird watching, waterfalls, and eco-stay camping across Bihar’s wild frontiers.',
    inclusions: [
      'Safari Permits & 4x4 Transfers',
      'Eco-Stays & Forest Camps',
      'Naturalist & Birding Guide',
      'All Breakfasts & Camp Meals',
    ],
    itinerary: [
      'Day 1–2: Valmiki Tiger Reserve jungle safari & Gandak river trail',
      'Day 3: Kaimur Hills ridge drive & Telhar Kund overlook',
      'Day 4: Kakolat Waterfalls nature trek & forest eco-camp',
      'Day 5: Bird watching morning & return to Patna',
    ],
  },
  {
    id: 'craft-village',
    code: 'UR-04',
    direction: 'Inbound',
    category: 'Craft & Village',
    title: 'Craft, Handloom & Village Circuit',
    region: 'Madhubani · Bhagalpur · Sitab Diara · Rohtas',
    days: 4,
    pace: '3–4 Nights',
    price: 15500,
    nextDates: ['05 Feb 2027', '26 Feb 2027', '19 Mar 2027'],
    image: '/assets/craft.jpg',
    tagline:
      'Hands-on Madhubani painting workshops, Bhagalpuri silk weaving looms, lac bangle making, and village homestays.',
    inclusions: [
      'Verified Artisan Homestays',
      'Madhubani & Silk Loom Workshops',
      'Direct GI-Craft Access',
      'Folk Music Evening & Village Meals',
    ],
    itinerary: [
      'Day 1: Bhagalpur Tussar silk weaving ateliers & artisan lunch',
      'Day 2: Madhubani painting workshop & Makhana pond visit',
      'Day 3: Sitab Diara village immersion & folk music evening',
      'Day 4: Rohtas heritage fort stop & return',
    ],
  },
  {
    id: 'darjeeling-sikkim',
    code: 'UR-05',
    direction: 'Outbound',
    category: 'Regional & Global',
    title: 'Darjeeling & Sikkim Mist Escape',
    region: 'Departing from Patna · Darjeeling · Gangtok · Lachung',
    days: 6,
    pace: '5 Nights',
    price: 24500,
    nextDates: ['10 Mar 2027', '07 Apr 2027', '12 May 2027'],
    image: '/assets/meghalaya.jpg',
    tagline:
      'Tea estates, Himalayan passes, and verified boutique stays—built with zero hidden charges for Bihar travelers.',
    inclusions: [
      'Patna Departure Assistance',
      'Verified Mountain Hotels',
      'All Inner-Line Sikkim Permits',
      '24/7 Trip Desk Support',
    ],
    itinerary: [
      'Day 1: Patna to NJP/Bagdogra & drive to Darjeeling tea hills',
      'Day 2: Tiger Hill sunrise, Batasia Loop & heritage town walk',
      'Day 3–4: Gangtok monasteries & Tsomgo Lake high-altitude drive',
      'Day 5–6: Lachung valley views & return transfer',
    ],
  },
  {
    id: 'nepal-bhutan',
    code: 'UR-06',
    direction: 'Outbound',
    category: 'Regional & Global',
    title: 'Nepal & Bhutan Cultural Overland',
    region: 'Kathmandu · Pokhara · Paro · Thimphu',
    days: 7,
    pace: '6 Nights',
    price: 36000,
    nextDates: ['18 Feb 2027', '20 Mar 2027', '16 Apr 2027'],
    image: '/assets/spiti.jpg',
    tagline:
      'Seamless cross-border itineraries from Bihar with complete documentation, verified hotels, and local captains.',
    inclusions: [
      'Border & Permit Documentation',
      'Verified 3★/4★ Stays',
      'Private Sightseeing Transfers',
      '24/7 On-Trip Concierge',
    ],
    itinerary: [
      'Day 1–2: Kathmandu heritage squares & Swayambhunath',
      'Day 3: Pokhara lakeside & Annapurna sunrise viewpoint',
      'Day 4–5: Thimphu & Paro valley monasteries in Bhutan',
      'Day 6–7: Tiger’s Nest trail & return departure',
    ],
  },
  {
    id: 'varanasi-kolkata',
    code: 'UR-07',
    direction: 'Outbound',
    category: 'Regional & Global',
    title: 'Varanasi & Kolkata Heritage East',
    region: 'Patna Departure · Varanasi · Sarnath · Kolkata',
    days: 4,
    pace: '3 Nights',
    price: 13900,
    nextDates: ['22 Jan 2027', '13 Feb 2027', '06 Mar 2027'],
    image: '/assets/kutch.jpg',
    tagline:
      'Reliable short regional getaways for families and groups with transparent inclusions and curated stays.',
    inclusions: [
      'Intercity Travel & Transfers',
      'Verified Boutique Hotels',
      'Guided Ghat & Heritage Walks',
      'Transparent Fixed Pricing',
    ],
    itinerary: [
      'Day 1: Patna to Varanasi — evening Ganga Aarti & ghat boat',
      'Day 2: Dawn river walk, Kashi alleys & Sarnath stupas',
      'Day 3: Kolkata colonial heritage & culinary walk',
      'Day 4: Victoria Memorial, riverfront & return',
    ],
  },
  {
    id: 'global-escapes',
    code: 'UR-08',
    direction: 'Outbound',
    category: 'Regional & Global',
    title: 'Kerala, Himachal, Dubai & Thailand',
    region: 'Domestic & International Packages from Bihar',
    days: 7,
    pace: '6–7 Nights',
    price: 42000,
    nextDates: ['01 Feb 2027', '01 Mar 2027', '15 Apr 2027'],
    image: '/assets/hero.jpg',
    tagline:
      'Hassle-free family, honeymoon, and group holidays—complete with visa documentation, flights, and verified stays.',
    inclusions: [
      'Visa & Flight Documentation',
      'Verified Resort & Hotel Stays',
      'Transparent Day-by-Day Costing',
      '24/7 WhatsApp & Phone Support',
    ],
    itinerary: [
      'Day 1: Seamless departure from Patna / Delhi / Kolkata hub',
      'Day 2–3: Curated sightseeing with verified local partners',
      'Day 4–5: Leisure, local cuisine & signature experiences',
      'Day 6–7: Shopping, airport transfers & return home',
    ],
  },
];

export const CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: 'Buddhist & Jain', label: 'Buddhist & Jain' },
  { value: 'Spiritual & Sufi', label: 'Ramayana, Sikh & Sufi' },
  { value: 'Eco & Wildlife', label: 'Eco & Wildlife' },
  { value: 'Craft & Village', label: 'Craft & Village' },
  { value: 'Regional & Global', label: 'Regional & Global' },
];

export const BUILDER_ADDONS = [
  { name: 'Madhubani Art Workshop', cost: 1200 },
  { name: 'Bhagalpuri Silk Loom Visit', cost: 900 },
  { name: 'Litti Chokha & Makhana Trail', cost: 800 },
  { name: 'Sufi & Folk Music Evening', cost: 1100 },
  { name: 'Visa & Flight Concierge', cost: 1500 },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Travel Style',
    traditional: 'Standard bus tours & rushed sightseeing',
    ours: 'Immersive storytelling, food & craft walks',
  },
  {
    feature: 'Bihar Stays',
    traditional: '1–2 day limited trips (Bodh Gaya / Rajgir)',
    ours: '3–5 day interconnected multi-circuit journeys',
  },
  {
    feature: 'Pricing Clarity',
    traditional: 'Hidden fees & variable on-spot costs',
    ours: '100% transparent pricing & clear inclusions',
  },
  {
    feature: 'Community Share',
    traditional: 'Intermediaries capture majority margins',
    ours: 'Direct revenue sharing with local artisans & hosts',
  },
  {
    feature: 'Support Level',
    traditional: 'Basic booking assistance',
    ours: '24/7 on-ground & digital trip support',
  },
];

export const GI_ARTISANS = [
  {
    tag: 'GI-Tagged Craft',
    title: 'Bhagalpuri Silk & Madhubani Art',
    body: 'Visit master weavers in Bhagalpur and Mithila Kachni painting studios in Madhubani with direct, fair-margin craft purchases.',
    image: '/assets/craft.jpg',
  },
  {
    tag: 'Culinary Heritage',
    title: 'Makhana, Litti Chokha & Lac',
    body: 'Experience authentic culinary trails, fox-nut harvesting stories, traditional lac bangle making, and evening folk music.',
    image: '/assets/nalanda.jpg',
  },
  {
    tag: 'Verified Network',
    title: 'Certified Guides & Homestays',
    body: 'Every driver, local storyteller, and stone or village homestay is vetted for safety, warmth, and cultural authenticity.',
    image: '/assets/kaimur.jpg',
  },
];

export const SEGMENTS = [
  {
    title: 'Spiritual & Cultural Tourists',
    shortDesc: 'SE Asia (Japan, Sri Lanka, Thailand) & domestic pilgrims',
    subtitle:
      'Pilgrims & cultural enthusiasts from SE Asia (Japan, Sri Lanka, Thailand) and domestic states.',
    needs: [
      'Premium verified stays near heritage circuits',
      'Multilingual guides & serene pace',
      'Seamless intercity transport across Bodh Gaya, Rajgir & Nalanda',
    ],
    recommended: 'Buddhist & Jain Circuit (4 Days)',
  },
  {
    title: 'Bihar Diaspora & NRIs',
    shortDesc: 'Rooted heritage & safe village reconnection trips',
    subtitle:
      'Non-resident Biharis returning to reconnect with family roots, language, and regional heritage.',
    needs: [
      'Curated village immersions (Madhubani, Sitab Diara)',
      'Safe, reliable logistics & concierge care',
      'Personalized multi-generational itineraries',
    ],
    recommended: 'Craft, Handloom & Village Circuit (4 Days)',
  },
  {
    title: 'Outbound Families & Youth',
    shortDesc: 'Transparent domestic & international holidays from Bihar',
    subtitle:
      'Families, young professionals, and newlyweds from Bihar seeking reliable vacations.',
    needs: [
      '100% transparent pricing with zero hidden fees',
      'Visa documentation & departure assistance from Bihar',
      'Verified hotels across Darjeeling, Sikkim, Kerala, Dubai & Thailand',
    ],
    recommended: 'Darjeeling & Sikkim Mist Escape (6 Days)',
  },
  {
    title: 'Institutional & Student Groups',
    shortDesc: 'Schools, universities & corporate heritage retreats',
    subtitle:
      'Schools, universities, and corporate teams planning educational tours or off-site retreats.',
    needs: [
      'Structured educational heritage & eco circuits',
      'Dedicated safety coordinator & group logistics',
      'Fixed-retainer, transparent billing',
    ],
    recommended: 'Eco & Wildlife Circuit (5 Days)',
  },
];

export function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}
