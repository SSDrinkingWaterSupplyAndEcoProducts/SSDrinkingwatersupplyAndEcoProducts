/**
 * Category 12: Event Management Services (11 distinct service lines).
 * No invented celebrity names, past clients, venues, or unverified service cities.
 * Illustrative photography is labeled transparently.
 */

export const eventServices = [
  {
    id: 'marriage-functions',
    name: 'Marriage Functions',
    slug: 'marriage-functions',
    route: '/event-management/marriage-functions/',
    categoryLabel: 'Traditional & Family Weddings',
    heroImage: '/images/events/wedding-dining-arrangement.jpg',
    galleryImages: [
      '/images/events/wedding-dining-arrangement.jpg',
      '/images/events/reception-stage-decor.jpg',
      '/images/events/catering-setup-buffet.jpg',
    ],
    shortDescription:
      'Coordinated arrangements for marriage functions, combining guest hospitality, dining disposables, decoration, and catering support.',
    detailedDescription:
      'Marriage functions bring together multi-session ceremonies, traditional dining halls, and large guest movements. We assist families and event coordinators by aligning celebration arrangements with practical dining-hall supplies | from areca plates and water bottles to structured decor and catering coordination.',
    scopeItems: [
      'Stage, mandapam, and dining-hall table layout coordination',
      'Coordinated supply of dining plates, bowls, cups, and bottled water',
      'Guest welcome, seating flow, and function logistics planning',
      'Editable regional coverage confirmed directly during consultation',
    ],
    faqs: [
      {
        q: 'Can we combine marriage function arrangements with eco-friendly dining supplies?',
        a: 'Yes. Many families pair event planning and decoration enquiries with bulk areca leaf plates, paper products, and packaged drinking water bottles.',
      },
      {
        q: 'Which locations are covered for marriage function services?',
        a: 'Event management coverage is confirmed on enquiry based on your function venue and schedule.',
      },
    ],
  },
  {
    id: 'wedding-reception',
    name: 'Wedding & Reception',
    slug: 'wedding-reception',
    route: '/event-management/wedding-reception/',
    categoryLabel: 'Evening Receptions & Ceremonies',
    heroImage: '/images/events/reception-stage-decor.jpg',
    galleryImages: [
      '/images/events/reception-stage-decor.jpg',
      '/images/events/catering-setup-buffet.jpg',
      '/images/events/dj-party-lighting-setup.jpg',
    ],
    shortDescription:
      'Refined reception stage styling, buffet presentation, ambient lighting, and hospitality coordination for wedding receptions.',
    detailedDescription:
      'Evening receptions require cohesive stage framing, clear guest pathways, reliable buffet turnover, and welcoming table settings. Our reception coordination aligns aesthetic presentation with smooth food and beverage service.',
    scopeItems: [
      'Stage backdrop, floral framing, and reception entrance styling',
      'Buffet counter planning with coordinated tableware and beverage stations',
      'Ambient lighting and music/entertainment coordination',
      'Dedicated single-point enquiry from initial concept to function day',
    ],
    faqs: [
      {
        q: 'How do we begin planning a wedding reception?',
        a: 'Share your expected guest count, venue location, and preferred date through the Event Enquiry form so we can confirm availability and requirements.',
      },
    ],
  },
  {
    id: 'birthday-parties',
    name: 'Birthday Parties',
    slug: 'birthday-parties',
    route: '/event-management/birthday-parties/',
    categoryLabel: 'Milestone & Family Celebrations',
    heroImage: '/images/events/birthday-party-decor.jpg',
    galleryImages: [
      '/images/events/birthday-party-decor.jpg',
      '/images/bakery/cake-cupcake-bakery-boxes.jpg',
      '/images/events/catering-setup-buffet.jpg',
    ],
    shortDescription:
      'Complete birthday celebration planning including themed backdrops, dessert table setups, snack service, and party disposables.',
    detailedDescription:
      'Whether hosting an intimate family dinner or a large hall celebration, we help organize birthday backdrops, seating setups, catering counters, cake-cutting stations, and convenient disposable tableware.',
    scopeItems: [
      'Backdrop, balloon/floral styling, and cake table setup',
      'Snack serving tableware, cups, cake boxes, and takeaway packs',
      'Music, host, or activity coordination based on event scale',
    ],
    faqs: [
      {
        q: 'Can we order party tableware and cake boxes alongside event setup?',
        a: 'Yes, birthday event enquiries can include bagasse plates, paper bowls, juice glasses, tissues, and bakery boxes.',
      },
    ],
  },
  {
    id: 'kids-parties',
    name: 'Kids Parties',
    slug: 'kids-parties',
    route: '/event-management/kids-parties/',
    categoryLabel: 'Young Celebrations',
    heroImage: '/images/events/birthday-party-decor.jpg',
    galleryImages: [
      '/images/events/birthday-party-decor.jpg',
      '/images/cups-glasses/juice-glasses-parcel-counter.jpg',
      '/images/bakery/cake-cupcake-bakery-boxes.jpg',
    ],
    shortDescription:
      'Playful, organized kids party themes, safe snack-serving tableware, treat boxes, and family-friendly entertainment arrangements.',
    detailedDescription:
      'Kids celebrations thrive on bright visual styling, easy-to-handle snack portions, and smooth activity timing. We coordinate decor, dessert counters, child-friendly beverage cups, and engaging entertainment options.',
    scopeItems: [
      'Themed party styling and photo corner setup',
      'Compact snack boxes, juice glasses, straws, and cupcake packaging',
      'Games, activity corners, and music arrangements',
    ],
    faqs: [
      {
        q: 'What tableware works best for kids birthday parties?',
        a: 'Lightweight paper plates, snack boxes, 300ml water bottles, juice glasses with dome lids, and wooden spoons are commonly selected.',
      },
    ],
  },
  {
    id: 'new-home-warming',
    name: 'New Home Warming',
    slug: 'new-home-warming',
    route: '/event-management/new-home-warming/',
    categoryLabel: 'Grihapravesam & Family Milestones',
    heroImage: '/images/events/new-home-warming-setup.jpg',
    galleryImages: [
      '/images/events/new-home-warming-setup.jpg',
      '/images/areca/areca-meal-serving-scene.jpg',
      '/images/events/catering-setup-buffet.jpg',
    ],
    shortDescription:
      'Traditional flower decor, seating arrangements, and complete meal-serving disposables for housewarming ceremonies.',
    detailedDescription:
      'Housewarming ceremonies combine early-morning rituals with continuous guest dining across the day. We assist with traditional entrance decoration, organized seating, catering coordination, and natural areca leaf dining supplies.',
    scopeItems: [
      'Traditional floral doorway and pooja-space styling',
      'Continuous dining support with areca leaf plates, bowls, and drinking water',
      'Return-gift packing covers and sweet-box coordination',
    ],
    faqs: [
      {
        q: 'Do you supply 20L water cans and bottled water for Palani housewarmings?',
        a: 'Yes, for housewarmings within Palani and surrounding ~10 km areas, both 20L water cans and 300ml/500ml bottles can be arranged.',
      },
    ],
  },
  {
    id: 'catering-arrangements',
    name: 'Catering Arrangements',
    slug: 'catering-arrangements',
    route: '/event-management/catering-arrangements/',
    categoryLabel: 'Dining & Hospitality',
    heroImage: '/images/events/catering-setup-buffet.jpg',
    galleryImages: [
      '/images/events/catering-setup-buffet.jpg',
      '/images/bagasse/bagasse-catering-meal-served.jpg',
      '/images/areca/areca-meal-serving-scene.jpg',
    ],
    shortDescription:
      'Structured buffet setup, dining service coordination, and full disposable tableware pairing for small and large gatherings.',
    detailedDescription:
      'Smooth catering relies on well-organized buffet lines, timely replenishment, and clean dining presentation. We help coordinate catering arrangements paired seamlessly with the required serving tableware, cups, and hygiene supplies.',
    scopeItems: [
      'Buffet counter layout, table rolls, and service station flow',
      'Complete pairing of plates, compartment trays, bowls, cutlery, and tissues',
      'Guest dining logistics tailored to seated banana-leaf/areca or standing buffets',
    ],
    faqs: [
      {
        q: 'Can you supply disposables even if we already have our own caterer?',
        a: 'Yes. We supply catering disposables independently across India, or alongside broader event arrangements.',
      },
    ],
  },
  {
    id: 'decorations',
    name: 'Decorations',
    slug: 'decorations',
    route: '/event-management/decorations/',
    categoryLabel: 'Stage, Entrance & Venue Styling',
    heroImage: '/images/events/reception-stage-decor.jpg',
    galleryImages: [
      '/images/events/reception-stage-decor.jpg',
      '/images/events/new-home-warming-setup.jpg',
      '/images/events/birthday-party-decor.jpg',
    ],
    shortDescription:
      'Thoughtful floral, fabric, lighting, and stage decoration concepts tailored to weddings, home ceremonies, and corporate events.',
    detailedDescription:
      'Every venue benefits from balanced proportion, natural foliage or floral accents, and cohesive lighting. Our decoration arrangements adapt to indoor banquet halls, outdoor lawns, and home courtyards.',
    scopeItems: [
      'Stage backdrops, mandapam styling, and welcome arches',
      'Floral garlands, table centrepieces, and ambient pathway lighting',
      'Theme coordination matched to ceremony type and colour preferences',
    ],
    faqs: [
      {
        q: 'Can decoration styles be customized to indoor halls or outdoor spaces?',
        a: 'Yes, share venue dimensions or photos during your enquiry so arrangements can be planned to fit cleanly.',
      },
    ],
  },
  {
    id: 'corporate-events',
    name: 'Corporate Events',
    slug: 'corporate-events',
    route: '/event-management/corporate-events/',
    categoryLabel: 'Conferences, Launches & Team Gatherings',
    heroImage: '/images/events/corporate-event-hall.jpg',
    galleryImages: [
      '/images/events/corporate-event-hall.jpg',
      '/images/bagasse/bagasse-catering-meal-served.jpg',
      '/images/cups-glasses/paper-ripple-bamboo-cups.jpg',
    ],
    shortDescription:
      'Organized corporate event setups, conference refreshment stations, audio-visual support, and eco-conscious catering tableware.',
    detailedDescription:
      'Corporate gatherings require punctuality, clean spatial branding, and professional refreshment service. We support conferences, dealer meets, inaugurations, and team celebrations with structured setups and modern bagasse/paper serviceware.',
    scopeItems: [
      'Stage, podium, seating, and lighting coordination',
      'Coffee/tea break counters with ripple cups, snack boxes, and water bottles',
      'Working lunch logistics using crisp 3CP/4CP bagasse trays and wooden cutlery',
    ],
    faqs: [
      {
        q: 'Do you support recurring corporate pantry or event disposable supply?',
        a: 'Yes. Businesses can enquire for ongoing bulk eco-packaging orders across India alongside event-specific setups.',
      },
    ],
  },
  {
    id: 'celebrity-film-arrangements',
    name: 'Celebrity / Film Arrangements',
    slug: 'celebrity-film-arrangements',
    route: '/event-management/celebrity-film-arrangements/',
    categoryLabel: 'Stage Appearances & Production Support',
    heroImage: '/images/events/corporate-event-hall.jpg',
    galleryImages: [
      '/images/events/corporate-event-hall.jpg',
      '/images/events/dj-party-lighting-setup.jpg',
      '/images/events/reception-stage-decor.jpg',
    ],
    shortDescription:
      'Discreet hospitality, green-room catering supplies, stage setups, and crowd-flow logistics for special appearances and film events.',
    detailedDescription:
      'Special guest appearances, audio launches, and on-location shoots demand dependable backstage hospitality, stage readiness, and coordinated crew catering. Enquiries are handled directly to match specific schedule and security requirements.',
    scopeItems: [
      'Stage, sound, lighting, and VIP enclosure coordination',
      'On-set & green-room meal boxes, bottled water, and refreshment service',
      'Direct private consultation for timeline and venue logistics',
    ],
    faqs: [
      {
        q: 'Are past celebrity appearances listed on the website?',
        a: 'No. Out of respect for privacy and strict accuracy, we only share illustrative setup visuals and confirm arrangements directly on enquiry.',
      },
    ],
  },
  {
    id: 'dj-parties',
    name: 'DJ Parties',
    slug: 'dj-parties',
    route: '/event-management/dj-parties/',
    categoryLabel: 'Sound, Lighting & Celebration Nights',
    heroImage: '/images/events/dj-party-lighting-setup.jpg',
    galleryImages: [
      '/images/events/dj-party-lighting-setup.jpg',
      '/images/events/reception-stage-decor.jpg',
      '/images/cups-glasses/juice-glasses-parcel-counter.jpg',
    ],
    shortDescription:
      'Professional sound systems, dynamic stage lighting, DJ console setups, and evening refreshment service for sangeets and parties.',
    detailedDescription:
      'From sangeet nights and post-wedding parties to college or milestone celebrations, our DJ party arrangements pair balanced acoustics and lighting rigs with organized beverage and snack service.',
    scopeItems: [
      'Sound system sizing calibrated to indoor hall or open-air grounds',
      'Stage wash lighting, moving heads, and DJ console setup',
      'Evening mocktail/juice glasses, snack trays, and clean-up disposables',
    ],
    faqs: [
      {
        q: 'What venue details help when enquiring for a DJ setup?',
        a: 'Knowing whether the venue is indoor or open-air, approximate guest count, and event timing helps us propose the right sound and lighting plan.',
      },
    ],
  },
  {
    id: 'dance-shows',
    name: 'Dance Shows',
    slug: 'dance-shows',
    route: '/event-management/dance-shows/',
    categoryLabel: 'Cultural & Stage Performances',
    heroImage: '/images/events/dj-party-lighting-setup.jpg',
    galleryImages: [
      '/images/events/dj-party-lighting-setup.jpg',
      '/images/events/corporate-event-hall.jpg',
      '/images/events/catering-setup-buffet.jpg',
    ],
    shortDescription:
      'Stage flooring, performance lighting, audio cues, and backstage catering logistics for cultural evenings and dance showcases.',
    detailedDescription:
      'Cultural programmes, school/college showcases, and celebratory dance performances need clear stage visibility, reliable audio playback, and coordinated backstage hospitality for performers and guests.',
    scopeItems: [
      'Stage framing, lighting cues, and audio setup coordination',
      'Performer refreshment and backstage meal-box supply',
      'Audience seating and hospitality service support',
    ],
    faqs: [
      {
        q: 'Can dance show arrangements be booked alongside wedding or corporate functions?',
        a: 'Yes, performance stage setups can be combined into reception, sangeet, or corporate annual-day event enquiries.',
      },
    ],
  },
];

export function getEventServiceBySlug(slug) {
  return eventServices.find((e) => e.slug === slug);
}
