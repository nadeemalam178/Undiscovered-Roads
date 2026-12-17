export const CONTACT = {
  deskLead: 'Purushottam Bihari Sharma',
  city: 'Patna',
  phones: [
    { label: '+91 91559 95944', href: 'tel:+919155995944' },
  ],
  email: 'udroads56@gmail.com',
  whatsappNumber: '919155995944',
};

export const HERO_CONTENT = {
  inbound: {
    eyebrow: 'Bihar · Multi-Day Journeys',
    headlineLead: 'Bihar,',
    headlineItalic: 'unhurried.',
    headlineTail: '',
    subcopy:
      'From the rock-cut Mauryan caves of Barabar and the quiet courtyards of Nalanda to sacred Pinddaan at Gaya Ji and the forests of Valmiki—travel with people who know every road.',
    ctaText: 'Explore Destinations',
    image: '/assets/destinations/nalanda.jpg',
    imageAlt: 'Ancient brick monasteries of Nalanda Mahavihara, Bihar',
    coord: '25.1357° N · 85.4430° E — NALANDA, BIHAR',
  },
  outbound: {
    eyebrow: 'East India, Himalaya & Nepal',
    headlineLead: 'From Patna to the',
    headlineItalic: 'mountains & sea.',
    headlineTail: '',
    subcopy:
      'Direct, honestly priced departures to Darjeeling, North & South Sikkim, Puri, Konark, Varanasi, Ayodhya, Kolkata, and Nepal—Kathmandu, Pokhara, and Muktinath.',
    ctaText: 'View All 6 Regions',
    image: '/assets/destinations/north-sikkim.jpg',
    imageAlt: 'High-altitude Gurudongmar Lake in North Sikkim',
    coord: '28.0258° N · 88.7097° E — NORTH SIKKIM',
  },
};

export const IMPACT_METRICS = [
  { target: 22, suffix: ' Places', label: 'Across 6 Regions' },
  { target: 6, suffix: ' Regions', label: 'From Bihar to Nepal' },
  { target: 7, suffix: ' Journeys', label: 'Curated Expeditions' },
  { staticText: 'Patna', label: 'Direct Route Desk' },
];

export const DESTINATION_REGIONS = [
  {
    id: 'bihar',
    name: 'Bihar',
    tagline: 'Ancient universities, Mauryan caves, sacred vedis & wild Terai forests',
    places: [
      {
        id: 'barabar-hills',
        name: 'Barabar Hills',
        region: 'Bihar',
        subtitle: 'Jehanabad · 3rd Century BCE',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/barabar-hills.jpg',
        description:
          'India’s oldest surviving rock-cut caves—mirror-polished granite chambers carved for Ajivika monks during Emperor Ashoka’s reign.',
      },
      {
        id: 'rajgir',
        name: 'Rajgir',
        region: 'Bihar',
        subtitle: 'Nalanda District · Five Hills Valley',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/rajgir.jpg',
        description:
          'Ringed by forested hills, home to the hilltop Vishwa Shanti Stupa, Gridhakuta Peak, ancient massive stone walls, and natural hot springs.',
      },
      {
        id: 'nalanda',
        name: 'Nalanda',
        region: 'Bihar',
        subtitle: 'UNESCO World Heritage Site',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/nalanda.jpg',
        description:
          'Walk the quiet red-brick courtyards and stupas of the world’s earliest residential university at first light before the crowds arrive.',
      },
      {
        id: 'gayaji-bodhgaya',
        name: 'Gaya Ji & Bodh Gaya',
        region: 'Bihar',
        subtitle: 'Vishnupad & Mahabodhi Sacred Twin',
        bestTime: 'Year-round · Pitru Paksha',
        image: '/assets/destinations/bodhgaya.jpg',
        description:
          'Where the Mahabodhi Temple’s silent dawn chants meet the ancient ancestral rites of Vishnupad along the Phalgu River.',
      },
      {
        id: 'vaishali',
        name: 'Vaishali',
        region: 'Bihar',
        subtitle: 'First Republic · Ashokan Pillar',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/vaishali.jpg',
        description:
          'Birthplace of Lord Mahavira and site of the Buddha’s last sermon, marked by the intact single-lion Ashokan pillar and Relic Stupa.',
      },
      {
        id: 'rohtas',
        name: 'Rohtas',
        region: 'Bihar',
        subtitle: 'Kaimur Plateau · Rohtasgarh Fort',
        bestTime: 'Oct – Feb',
        image: '/assets/destinations/rohtas.jpg',
        description:
          'One of India’s largest hilltop forts perched 1,500 feet above the Son River valley, framed by sandstone cliffs and seasonal waterfalls.',
      },
      {
        id: 'valmiki',
        name: 'Valmiki Tiger Reserve',
        region: 'Bihar',
        subtitle: 'West Champaran · Himalayan Foothills',
        bestTime: 'Nov – May',
        image: '/assets/destinations/valmiki.jpg',
        description:
          'Bihar’s only tiger reserve where the Gandak River meets Terai sal forests—jeep safaris, river trails, and quiet forest camps.',
      },
    ],
  },
  {
    id: 'west-bengal',
    name: 'West Bengal',
    tagline: 'Colonial avenues, Himalayan tea ridges & calm Bay of Bengal shores',
    places: [
      {
        id: 'kolkata',
        name: 'Kolkata',
        region: 'West Bengal',
        subtitle: 'Heritage Walks · Hooghly Riverfront',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/kolkata.jpg',
        description:
          'Marble domes, North Kolkata courtyard mansions, dawn flower markets by Howrah Bridge, and unhurried culinary walks.',
      },
      {
        id: 'darjeeling',
        name: 'Darjeeling',
        region: 'West Bengal',
        subtitle: 'Eastern Himalaya · 2,042 m',
        bestTime: 'Mar – May · Oct – Dec',
        image: '/assets/destinations/darjeeling.jpg',
        description:
          'First-light views of Kanchenjunga, heritage tea estates, mountain monasteries, and the UNESCO Himalayan Toy Train.',
      },
      {
        id: 'digha',
        name: 'Digha',
        region: 'West Bengal',
        subtitle: 'Purba Medinipur · Bay of Bengal',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/digha.jpg',
        description:
          'Wide, gentle casuarina-lined shores and relaxed family seaside breaks with easy rail and road links from Patna.',
      },
      {
        id: 'mandarmani',
        name: 'Mandarmani',
        region: 'West Bengal',
        subtitle: 'Quiet Coastal Retreat',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/mandarmani.jpg',
        description:
          'Long, tranquil beachfront stretches, crimson crabs at low tide, fishing boats at dusk, and boutique coastal stays.',
      },
    ],
  },
  {
    id: 'odisha',
    name: 'Odisha',
    tagline: 'Kalinga stone temples, sacred shores & Asia’s largest lagoon',
    places: [
      {
        id: 'bhubaneswar',
        name: 'Bhubaneswar',
        region: 'Odisha',
        subtitle: 'Temple City · Kalinga Architecture',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/bhubaneswar.jpg',
        description:
          'Home to the 11th-century Lingaraj Temple, intricate sandstone shrines of Mukteswara, and the rock-cut caves of Udayagiri.',
      },
      {
        id: 'puri',
        name: 'Puri',
        region: 'Odisha',
        subtitle: 'Char Dham · Shree Jagannath',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/puri.jpg',
        description:
          'One of India’s four sacred dhams—darshan at Shree Jagannath Temple, mahaprasad traditions, and golden sunrise beaches.',
      },
      {
        id: 'konark',
        name: 'Konark',
        region: 'Odisha',
        subtitle: 'UNESCO Sun Temple · 13th Century',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/konark.jpg',
        description:
          'A monumental stone chariot carved with twenty-four sundial wheels along the Chandrabhaga coast, glowing warm at dawn.',
      },
      {
        id: 'chilika',
        name: 'Chilika',
        region: 'Odisha',
        subtitle: 'Lagoon · Irrawaddy Dolphins & Birding',
        bestTime: 'Nov – Feb',
        image: '/assets/destinations/chilika.jpg',
        description:
          'Quiet wooden boat journeys across Asia’s largest lagoon—migratory flocks at Nalabana and dolphin sightings near Satapada.',
      },
    ],
  },
  {
    id: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    tagline: 'Timeless river ghats of Kashi & the sacred banks of the Saryu',
    places: [
      {
        id: 'varanasi',
        name: 'Varanasi',
        region: 'Uttar Pradesh',
        subtitle: 'Kashi · Ganga Ghats & Sarnath',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/varanasi.jpg',
        description:
          'Subah-e-Banaras by wooden rowboat, narrow heritage lanes, evening Ganga Aarti at Dashashwamedh, and Sarnath’s quiet stupas.',
      },
      {
        id: 'ayodhya',
        name: 'Ayodhya',
        region: 'Uttar Pradesh',
        subtitle: 'Shree Ram Janmabhoomi · Saryu Ghat',
        bestTime: 'Oct – Mar',
        image: '/assets/destinations/ayodhya.jpg',
        description:
          'Unhurried darshan at Shree Ram Mandir, evening lamps along Ram Ki Paidi on the Saryu, and historic Hanuman Garhi.',
      },
    ],
  },
  {
    id: 'sikkim',
    name: 'Sikkim',
    tagline: 'Glacial high-altitude lakes, alpine valleys & peaceful ridge monasteries',
    places: [
      {
        id: 'north-sikkim',
        name: 'North Sikkim',
        region: 'Sikkim',
        subtitle: 'Lachen · Lachung · Gurudongmar & Yumthang',
        bestTime: 'Mar – Jun · Oct – Dec',
        image: '/assets/destinations/north-sikkim.jpg',
        description:
          'Snow-fed Gurudongmar Lake at 17,800 ft and the rhododendron meadows of Yumthang Valley; confirm current permit requirements before travel.',
      },
      {
        id: 'south-sikkim',
        name: 'South Sikkim',
        region: 'Sikkim',
        subtitle: 'Ravangla · Namchi · Temi Tea Estate',
        bestTime: 'Mar – May · Oct – Dec',
        image: '/assets/destinations/south-sikkim.jpg',
        description:
          'Misty views from Buddha Park in Ravangla, organic hills of Temi Tea Garden, and serene mountain homestays.',
      },
    ],
  },
  {
    id: 'nepal',
    name: 'Nepal',
    tagline: 'Cross-border overland journeys from Bihar to valleys, lakes & Mustang',
    places: [
      {
        id: 'kathmandu',
        name: 'Kathmandu',
        region: 'Nepal',
        subtitle: 'Pashupatinath · Boudhanath · Durbar Squares',
        bestTime: 'Sep – May',
        image: '/assets/destinations/kathmandu.jpg',
        description:
          'Living brick-and-wood Newari courtyards, prayer flags circling Boudhanath Stupa, and sacred darshan at Pashupatinath.',
      },
      {
        id: 'pokhara',
        name: 'Pokhara',
        region: 'Nepal',
        subtitle: 'Phewa Lake · Annapurna Panorama',
        bestTime: 'Sep – May',
        image: '/assets/destinations/pokhara.jpg',
        description:
          'Still morning reflections of Machhapuchhre over Phewa Lake, Sarangkot sunrises, and lakeside calm.',
      },
      {
        id: 'muktinath',
        name: 'Muktinath',
        region: 'Nepal',
        subtitle: 'Mustang · 3,800 m Sacred Pilgrimage',
        bestTime: 'Mar – Jun · Sep – Nov',
        image: '/assets/destinations/muktinath.jpg',
        description:
          'Revered by both Hindu and Buddhist pilgrims in the dramatic Kali Gandaki valley—arranged with reliable mountain vehicles and altitude pacing.',
      },
    ],
  },
];

export const ALL_DESTINATIONS = DESTINATION_REGIONS.flatMap((r) => r.places);

export const EDITORIAL_FRAMES = [
  {
    folio: '01',
    expeditionId: 'buddhist-jain',
    title: 'Barabar’s Mauryan Stone',
    location: 'Barabar Hills, Bihar',
    coord: '25.0056° N, 85.0631° E',
    tag: 'Bihar · 3rd c. BCE',
    caption: 'Mirror-polished granite caves carved more than two thousand years ago.',
    image: '/assets/destinations/barabar-hills.jpg',
  },
  {
    folio: '02',
    expeditionId: 'buddhist-jain',
    title: 'Vishnupad & Bodh Gaya',
    location: 'Gaya Ji, Bihar',
    coord: '24.7779° N, 85.0080° E',
    tag: 'Sacred · Pinddaan & Bodhi',
    caption: 'Quiet ancestral rites on the Phalgu and dawn stillness at Mahabodhi.',
    image: '/assets/destinations/gayaji-pinddaan.jpg',
  },
  {
    folio: '03',
    expeditionId: 'buddhist-jain',
    title: "Nalanda's Red Courtyards",
    location: 'Nalanda, Bihar',
    coord: '25.1357° N, 85.4430° E',
    tag: 'Bihar · 5th c.',
    caption: 'Sunlit brick corridors, 1,500 years after the monks walked here.',
    image: '/assets/nalanda.jpg',
  },
  {
    folio: '04',
    expeditionId: 'eco-wildlife',
    title: 'Rohtas on the Kaimur Plateau',
    location: 'Kaimur, Bihar',
    coord: '24.6233° N, 83.9155° E',
    tag: 'Bihar · Hilltop Fort',
    caption: 'Sandstone walls 450 meters up; waterfall spray in the monsoon months.',
    image: '/assets/kaimur.jpg',
  },
  {
    folio: '05',
    expeditionId: 'eco-wildlife',
    title: 'Gandak Mornings in the Terai',
    location: 'Valmiki Tiger Reserve, West Champaran',
    coord: '27.3317° N, 84.1625° E',
    tag: 'Bihar · Terai Jungle',
    caption: 'Jeep through sal forest, gharials on the riverbank, hornbills at first light.',
    image: '/assets/destinations/valmiki.jpg',
  },
  {
    folio: '06',
    expeditionId: 'bengal-hills-coast',
    title: 'Casuarina Shores of the Bay',
    location: 'Digha & Mandarmani, Purba Medinipur',
    coord: '21.6384° N, 87.5096° E',
    tag: 'West Bengal · Bay of Bengal',
    caption: 'Casuarina-lined sand, crabs at low tide, boats coming in at dusk.',
    image: '/assets/destinations/digha.jpg',
  },
  {
    folio: '07',
    expeditionId: 'odisha-golden-coast',
    title: 'Wheels of the Sun Chariot',
    location: 'Konark & Puri, Odisha',
    coord: '19.8876° N, 86.0945° E',
    tag: 'Odisha · Kalinga Coast',
    caption: 'Thirteenth-century stone craft paired with Chilika’s quiet morning waters.',
    image: '/assets/destinations/konark.jpg',
  },
  {
    folio: '08',
    expeditionId: 'kashi-ayodhya',
    title: 'Evening Lamps in Ayodhya',
    location: 'Ayodhya, Uttar Pradesh',
    coord: '26.7992° N, 82.2044° E',
    tag: 'Uttar Pradesh · Sacred Bank',
    caption: 'Evening lamps flickering along the Saryu Ghat after darshan at the temple.',
    image: '/assets/destinations/ayodhya.jpg',
  },
  {
    folio: '09',
    expeditionId: 'kashi-ayodhya',
    title: 'Dawn on the Ganga',
    location: 'Varanasi & Ayodhya, UP',
    coord: '25.3068° N, 83.0104° E',
    tag: 'Uttar Pradesh · Heritage',
    caption: 'Rowboats along Dashashwamedh Ghat and evening lamps on the Saryu.',
    image: '/assets/destinations/varanasi.jpg',
  },
  {
    folio: '10',
    expeditionId: 'darjeeling-sikkim',
    title: 'High Passes of North Sikkim',
    location: 'North & South Sikkim',
    coord: '28.0258° N, 88.7097° E',
    tag: 'Sikkim · Himalaya',
    caption: 'Gurudongmar’s glacial blue and the quiet monasteries of Ravangla.',
    image: '/assets/destinations/north-sikkim.jpg',
  },
  {
    folio: '11',
    expeditionId: 'nepal-muktinath',
    title: 'Across the Border to Mustang',
    location: 'Kathmandu, Pokhara & Muktinath',
    coord: '28.8167° N, 83.8713° E',
    tag: 'Nepal · Overland',
    caption: 'Lake reflections in Pokhara and the sacred 108 spouts of Muktinath.',
    image: '/assets/destinations/pokhara.jpg',
  },
  {
    folio: '12',
    expeditionId: 'nepal-muktinath',
    title: 'The 108 Spouts of Muktinath',
    location: 'Muktinath, Mustang, Nepal',
    coord: '28.8171° N, 83.8717° E',
    tag: 'Nepal · 3,800 m',
    caption: 'Freezing morning air at 3,800 meters; wind pushes water up through 108 spouts.',
    image: '/assets/destinations/muktinath.jpg',
  },
];

export const EXPEDITIONS = [
  {
    id: 'buddhist-jain',
    code: 'UR-01',
    direction: 'Inbound',
    category: 'Bihar Heritage',
    title: 'Nalanda, Rajgir, Bodh Gaya & Vaishali',
    region: 'Bodh Gaya · Rajgir · Nalanda · Barabar · Vaishali',
    days: 4,
    pace: '3–5 Nights',
    price: 16500,
    nextDates: ['12 Jan 2027', '02 Feb 2027', '15 Mar 2027'],
    image: '/assets/destinations/bodhgaya.jpg',
    tagline:
      'Ancient Nalanda ruins, Barabar’s Mauryan caves, Rajgir’s hilltop stupa, Vaishali’s Ashokan pillar, and calm mornings at Bodh Gaya.',
    inclusions: [
      'Private AC vehicle & planned stay options',
      'Local Heritage Storyteller',
      'Regional Bihar Culinary Stops',
      'Patna route desk contact for planning',
    ],
    itinerary: [
      'Day 1: Patna to Barabar Hills rock-cut caves & onward to Bodh Gaya',
      'Day 2: Mahabodhi Temple dawn visit, Vishnupad & international monasteries',
      'Day 3: Rajgir Vishwa Shanti Stupa, Venu Vana & Nalanda Mahavihara ruins',
      'Day 4: Vaishali Ashokan Pillar & Relic Stupa before evening return',
    ],
  },
  {
    id: 'eco-wildlife',
    code: 'UR-02',
    direction: 'Inbound',
    category: 'Eco & Wildlife',
    title: 'Valmiki Tiger Reserve & Rohtas Fort',
    region: 'Valmiki Tiger Reserve · Rohtasgarh · Kaimur',
    days: 5,
    pace: '4–5 Nights',
    price: 19500,
    nextDates: ['25 Jan 2027', '16 Feb 2027', '10 Apr 2027'],
    image: '/assets/destinations/valmiki.jpg',
    tagline:
      'Terai jungle safaris along the Gandak riverfront paired with the dramatic cliffside battlements of Rohtasgarh Fort.',
    inclusions: [
      'Safari Permits & 4x4 Transfers',
      'Forest lodge and eco-stay options',
      'Naturalist & Local Fort Guide',
      'All Breakfasts & Camp Meals',
    ],
    itinerary: [
      'Day 1–2: Valmiki Tiger Reserve morning & evening jungle safaris',
      'Day 3: Gandak riverfront birding & scenic drive south',
      'Day 4: Rohtasgarh Fort plateau exploration & Son valley overlooks',
      'Day 5: Morning heritage walk & comfortable transfer to Patna',
    ],
  },
  {
    id: 'kashi-ayodhya',
    code: 'UR-03',
    direction: 'Outbound',
    category: 'Sacred Trails',
    title: 'Varanasi & Ayodhya Sacred Circuit',
    region: 'Patna Departure · Varanasi · Sarnath · Ayodhya',
    days: 4,
    pace: '3 Nights',
    price: 14500,
    nextDates: ['19 Jan 2027', '09 Feb 2027', '23 Mar 2027'],
    image: '/assets/destinations/varanasi.jpg',
    tagline:
      'Dawn boats on the Ganga, Sarnath’s monastic ruins, and unhurried darshan at Shree Ram Mandir and Saryu Ghat in Ayodhya.',
    inclusions: [
      'Door-to-Door Private AC Transport',
      'Boutique stay options',
      'Private Sunrise Boat & Ghat Guide',
      'Easy pace for elders at darshan',
    ],
    itinerary: [
      'Day 1: Patna to Varanasi — evening Ganga Aarti at Dashashwamedh Ghat',
      'Day 2: Sunrise boat ride, Kashi Vishwanath corridor & Sarnath stupas',
      'Day 3: Drive to Ayodhya — Shree Ram Mandir & evening Saryu Aarti',
      'Day 4: Hanuman Garhi, Kanak Bhawan & return transfer',
    ],
  },
  {
    id: 'odisha-golden-coast',
    code: 'UR-04',
    direction: 'Outbound',
    category: 'Coast & Temples',
    title: 'Bhubaneswar, Puri, Konark & Chilika',
    region: 'Bhubaneswar · Puri · Konark · Chilika Lagoon',
    days: 5,
    pace: '4 Nights',
    price: 21500,
    nextDates: ['05 Feb 2027', '26 Feb 2027', '19 Mar 2027'],
    image: '/assets/destinations/konark.jpg',
    tagline:
      'Kalinga sandstone architecture, Shree Jagannath darshan, the Sun Temple at Konark, and wooden boat mornings across Chilika Lake.',
    inclusions: [
      'Private AC Transfers Across Odisha',
      'Heritage and coastal hotel options',
      'Chilika Boat Excursion Permits',
      'Local costs confirmed in the written quote',
    ],
    itinerary: [
      'Day 1: Bhubaneswar — Lingaraj Temple, Mukteswara & Udayagiri caves',
      'Day 2: Drive via Pipili craft village to Konark Sun Temple & Puri',
      'Day 3: Shree Jagannath Temple darshan & quiet evening by Puri shore',
      'Day 4: Full-day Chilika Lake boat excursion for dolphins & birdlife',
      'Day 5: Leisure morning & departure transfer',
    ],
  },
  {
    id: 'bengal-hills-coast',
    code: 'UR-05',
    direction: 'Outbound',
    category: 'Coast & Temples',
    title: 'Kolkata, Digha & Mandarmani Escape',
    region: 'Kolkata · Digha · Mandarmani Beach',
    days: 4,
    pace: '3 Nights',
    price: 15200,
    nextDates: ['22 Jan 2027', '13 Feb 2027', '06 Mar 2027'],
    image: '/assets/destinations/kolkata.jpg',
    tagline:
      'Victoria Memorial, Howrah’s morning flower market, and slow seaside evenings along the quiet beaches of Digha and Mandarmani.',
    inclusions: [
      'Patna Rail/Flight Coordination',
      'City and beachfront stay options',
      'Guided Kolkata Heritage Walk',
      'Local charges itemized before confirmation',
    ],
    itinerary: [
      'Day 1: Arrive Kolkata — Victoria Memorial, Park Street & riverfront',
      'Day 2: Morning heritage walk & coastal drive to Mandarmani',
      'Day 3: Relaxed beachfront day in Mandarmani & Digha Marine Drive',
      'Day 4: Sunrise shore walk & return to Kolkata / Patna',
    ],
  },
  {
    id: 'darjeeling-sikkim',
    code: 'UR-06',
    direction: 'Outbound',
    category: 'Himalaya',
    title: 'Darjeeling, North & South Sikkim',
    region: 'Darjeeling · Gangtok · North Sikkim · Ravangla',
    days: 7,
    pace: '6 Nights',
    price: 28500,
    nextDates: ['10 Mar 2027', '07 Apr 2027', '12 May 2027'],
    image: '/assets/destinations/north-sikkim.jpg',
    tagline:
      'Kanchenjunga sunrises in Darjeeling, high-altitude Gurudongmar Lake in North Sikkim, and the tranquil monasteries of South Sikkim.',
    inclusions: [
      'Patna Departure & NJP/Bagdogra Pickup',
      'Permit requirements reviewed before travel',
      'Mountain hotel and SUV options',
      'Patna desk contact for route coordination',
    ],
    itinerary: [
      'Day 1–2: Darjeeling tea gardens, Tiger Hill sunrise & Batasia Loop',
      'Day 3: Scenic drive to Ravangla Buddha Park & Temi Tea Estate (South Sikkim)',
      'Day 4–5: Lachen, Gurudongmar Lake & Yumthang Valley (North Sikkim)',
      'Day 6–7: Gangtok monasteries & comfortable descent to NJP / Bagdogra',
    ],
  },
  {
    id: 'nepal-muktinath',
    code: 'UR-07',
    direction: 'Outbound',
    category: 'Himalaya',
    title: 'Kathmandu, Pokhara & Muktinath Overland',
    region: 'Patna Departure · Kathmandu · Pokhara · Muktinath',
    days: 7,
    pace: '6 Nights',
    price: 34500,
    nextDates: ['18 Feb 2027', '20 Mar 2027', '16 Apr 2027'],
    image: '/assets/destinations/pokhara.jpg',
    tagline:
      'Seamless overland pilgrimage and Himalayan journey from Bihar—Pashupatinath, Boudhanath, Phewa Lake, and sacred Muktinath in Mustang.',
    inclusions: [
      'Guidance on border and permit requirements',
      'Hotel and 4WD vehicle options',
      'Pashupatinath & Muktinath Assistance',
      'Route contact for cross-border planning',
    ],
    itinerary: [
      'Day 1–2: Kathmandu — Pashupatinath, Boudhanath Stupa & Durbar Square',
      'Day 3: Drive to Pokhara — evening boat ride on Phewa Lake',
      'Day 4–5: Jomsom & Muktinath Temple darshan (3,800 m) with altitude pacing',
      'Day 6–7: Sarangkot sunrise over Annapurna & return transfer to Patna',
    ],
  },
];

export const CATEGORIES = [
  { value: 'all', label: 'All Circuits' },
  { value: 'Bihar Heritage', label: 'Bihar Heritage' },
  { value: 'Eco & Wildlife', label: 'Eco & Wildlife' },
  { value: 'Sacred Trails', label: 'Sacred Trails' },
  { value: 'Coast & Temples', label: 'Coast & Temples' },
  { value: 'Himalaya', label: 'Himalaya & Nepal' },
];

export const BUILDER_ADDONS = [
  { name: 'Gaya Ji Pinddaan Seva Coordination', cost: 2500 },
  { name: 'Madhubani Kachni Art Workshop', cost: 1200 },
  { name: 'Bhagalpuri Silk Loom Visit', cost: 900 },
  { name: 'Litti Chokha & Local Food Walk', cost: 800 },
  { name: 'Sikkim / Mustang Permit Help', cost: 1400 },
];

export const COMPARISON_ROWS = [
  {
    feature: 'Travel Pace',
    traditional: 'Rushed bus tours & 1-day checklist stops',
    ours: 'Unhurried 3–7 day regional routes with local context',
  },
  {
    feature: 'Gaya Ji & Pilgrimages',
    traditional: 'Unclear responsibilities and itemized costs before departure',
    ours: 'Discuss service coordination and costs with the Patna desk before booking',
  },
  {
    feature: 'Pricing Clarity',
    traditional: 'Costs or inclusions that need clarification before travel',
    ours: 'Request written inclusions and itemized costs before confirming',
  },
  {
    feature: 'Community Share',
    traditional: 'Middlemen take most of the money',
    ours: 'Direct partnerships with local drivers, artisans & hosts',
  },
  {
    feature: 'On-Trip Support',
    traditional: 'Unclear contact arrangements after booking',
    ours: 'Confirm the route desk contact and support arrangements before departure',
  },
];

export const GI_ARTISANS = [
  {
    tag: 'Famous Bihar Crafts (GI-certified)',
    title: 'Madhubani Kachni & Bhagalpuri Silk',
    body: 'Sit with Madhubani artists & Bhagalpur silk weavers—buy directly and fairly.',
    image: '/assets/craft.jpg',
  },
  {
    tag: 'Living Heritage',
    title: 'Stone Caves, Stupas & Temples',
    body: 'Walk Barabar, Nalanda, Konark, and Pashupatinath with knowledgeable local storytellers rather than scripted guides.',
    image: '/assets/destinations/barabar-hills.jpg',
  },
  {
    tag: 'Practical Trip Planning',
    title: 'Discuss family and access needs',
    body: 'Share transfer, accommodation, travel-pace, and service-coordination preferences with the Patna desk, and confirm availability before booking.',
    image: '/assets/destinations/rajgir.jpg',
  },
];

export const SEGMENTS = [
  {
    title: 'Families Performing Gaya Ji Pinddaan',
    shortDesc: 'Ancestral journey planning with family needs in mind',
    subtitle:
      'Indian and NRI families travelling to Gaya Ji who want to discuss dates, transport, accommodation, and service-coordination needs.',
    needs: [
      'Ask about priest/provider coordination and confirm all details in writing',
      'Discuss accommodation and meal preferences before confirming a stay',
      'Discuss Patna / Gaya transfers and optional Bodh Gaya or Varanasi extensions',
    ],
    recommended: 'Pinddaan at Gaya Ji + Bodh Gaya (2–3 Days)',
  },
  {
    title: 'Heritage & Spiritual Travellers',
    shortDesc: 'Buddhist, Jain, Kashi–Ayodhya & Odisha temple seekers',
    subtitle:
      'Domestic and international travellers exploring Nalanda, Barabar, Bodh Gaya, Varanasi, Ayodhya, Puri, and Konark.',
    needs: [
      'Unhurried itineraries built around dawn temple & stupa timings',
      'Knowledgeable heritage storytellers and reliable AC transport',
      'Hotel options and standards confirmed for the travel dates',
    ],
    recommended: 'Nalanda, Rajgir, Bodh Gaya & Vaishali (4 Days)',
  },
  {
    title: 'Bihar Families & Outbound Groups',
    shortDesc: 'Darjeeling, Sikkim, Nepal, Odisha & Bengal Coast',
    subtitle:
      'Families, couples, and friend groups departing from Patna for mountains, beaches, or cross-border Nepal holidays.',
    needs: [
      'Request itemized costs for permits, tolls, stays, and other charges',
      'Confirm current North Sikkim and Nepal permit requirements and assistance',
      'Direct phone & WhatsApp support from our Patna desk',
    ],
    recommended: 'Darjeeling, North & South Sikkim (7 Days)',
  },
  {
    title: 'Institutions, Colleges & Retreats',
    shortDesc: 'Educational circuits, Valmiki eco-trips & off-sites',
    subtitle:
      'Schools, universities, and corporate groups planning field visits to Nalanda, Rohtasgarh, Valmiki Tiger Reserve, or the hills.',
    needs: [
      'Structured educational and eco-wildlife group itineraries',
      'Discuss group accommodation and request an itemized written quote',
      'Custom dates aligned with academic or corporate calendars',
    ],
    recommended: 'Valmiki Tiger Reserve & Rohtas Fort (5 Days)',
  },
];

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(amount) || 0);
}
