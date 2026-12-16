import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import FaqAccordion from '../components/ui/FaqAccordion';
import ConversionBand from '../components/ui/ConversionBand';
import ProductCard from '../components/ui/ProductCard';
import { categories, cateringRequirementsCategory } from '../data/categories';
import { allProducts } from '../data/products';
import { eventServices } from '../data/eventServices';
import { galleryItems } from '../data/galleryData';
import { waterServiceAreas } from '../data/waterServiceAreas';
import { IconArrowRight, IconBox, IconDrop, IconMapPin, IconShield } from '../components/ui/Icons';

const homeFaqs = [
  {
    q: 'Where is SS Water Supply & Eco Products located, and where do you deliver drinking water?',
    a: 'Our base address is Palani Rd, New, Ayakudi East, Tamil Nadu 624613. Drinking water delivery (20L RO + UV water cans and 1L, 500ml, and 300ml water bottles) serves Palani, Ayakudi East, and 25 local town wards and villages within an approximate 10 km radius.',
  },
  {
    q: 'Can businesses outside Palani and Tamil Nadu order eco-friendly tableware and food packaging?',
    a: 'Yes. Areca leaf plates and bowls, sugarcane bagasse trays, biodegradable plates, paper products, cups, food packing containers, bakery boxes, wooden cutlery, and household disposables are supplied across India against bulk enquiries.',
  },
  {
    q: 'What sizes are available in drinking water cans and bottles?',
    a: 'We supply 20L RO + UV water cans for home and office dispensers alongside sealed 1 litre, 500ml, and 300ml drinking water bottles.',
  },
  {
    q: 'How do bulk quotes work when prices are not listed on product pages?',
    a: 'Carton counts, specifications, and pan-India transport charges vary by selected product mix, order volume, and destination city. Submit your required items and location via our Bulk Enquiry form for a clear, tailored quotation.',
  },
  {
    q: 'What is the practical difference between standard sugarcane bagasse plates and 3CP / 4CP plates?',
    a: 'Standard bagasse plates (9, 10, 11, and 12 inch) provide an open flat surface for general plating, while 3CP (9 and 10 inch) and 4CP (11 and 12 inch) trays feature moulded divider walls to separate rice, chapatis, curries, and chutneys.',
  },
  {
    q: 'Do you cover pizza boxes, chutney cups, and bakery cake boxes in bulk?',
    a: 'Yes. Our Food Packing and Bakery categories include 25ml & 50ml chutney containers, 650ml meal boxes, big & small snack boxes, 7x7, 8x8, and 9x9 inch pizza boxes, burger & sandwich boxes, cake boxes, cupcake boxes, and bakery boxes.',
  },
  {
    q: 'Is event management also available across all of India?',
    a: 'Unlike eco-product shipping, event management coverage is editable and confirmed directly per function venue, event type, and date during consultation.',
  },
  {
    q: 'Can we combine catering disposables, drinking water (locally), and event services in one enquiry?',
    a: 'Yes. Local Palani functions and families can request coordinated water supply, dining disposables, catering arrangements, decoration, and DJ party setups together.',
  },
];

const divisionShowcases = [
  {
    eyebrow: '01 · Local Drinking Water · Palani & 25 Surrounding Zones',
    title: '20L RO + UV Water Cans & Sealed Bottles',
    body: 'Dispatched from Palani Rd, New, Ayakudi East (624613) across Palani town, Adivaram, Ayakudi, Kalayamputhur, Neikarapatti, and ~10 km villages. Available in 20L dispenser cans plus sealed 1L, 500ml, and 300ml bottles.',
    image: '/images/areas/water-cans-depot-row.jpg',
    alt: 'Rows of clean 20L mineral drinking water cans staged for Palani local distribution',
    ctaLabel: 'Explore Drinking Water Range',
    to: '/products/drinking-water/',
    secondaryLabel: 'See All 25 Local Areas',
    secondaryTo: '/service-areas/',
  },
  {
    eyebrow: '02 · Natural Palm Tableware · All India Supply',
    title: 'Areca Leaf Plates (4" to 12") & Bowls',
    body: 'Pressed natural areca palm sheath (pakku mattai) plates in six exact round sizes from 4-inch tasting plates to 12-inch grand feast plates, paired with deep Areca Leaf Bowls for traditional weddings, temples, and caterers across India.',
    image: '/images/areca/areca-plates-size-stack.jpg',
    alt: 'Graduated natural areca palm leaf round plates stacked from 4 inch to 12 inch',
    ctaLabel: 'Explore Areca Leaf Products',
    to: '/products/areca-leaf/',
    secondaryLabel: 'View All-India Bulk Info',
    secondaryTo: '/eco-products-all-india/',
  },
  {
    eyebrow: '03 · Moulded Pulp Dining · All India Supply',
    title: 'Sugarcane Bagasse Plates, 3CP/4CP Trays & Cups',
    body: 'Crisp off-white moulded bagasse dinnerware spanning 9 to 12 inch flat plates, 3-compartment (9" & 10" 3CP) and 4-compartment (11" & 12" 4CP) thali trays, 350ml bowls, and sugarcane cups with or without lids.',
    image: '/images/bagasse/bagasse-standard-plates.jpg',
    alt: 'Off-white moulded sugarcane bagasse plates on stone surface',
    ctaLabel: 'Explore Sugarcane Bagasse',
    to: '/products/sugarcane-bagasse/',
    secondaryLabel: 'Request Bagasse Bulk Quote',
    secondaryTo: '/contact/?type=bulk',
  },
  {
    eyebrow: '04 · Takeaway & Bakery Cartons · All India Supply',
    title: '650ml Meal Boxes, Pizza Cartons & Bakery Boxes',
    body: 'Engineered for pizzerias, cloud kitchens, restaurants, and patisseries: 25ml & 50ml chutney cups, 650ml meal boxes, 7x7, 8x8, and 9x9 inch pizza boxes, burger & sandwich boxes, cake boxes, cupcake boxes, and wooden cutlery.',
    image: '/images/areas/eco-tableware-flatlay.jpg',
    alt: 'Assorted eco-friendly plates, bagasse compartment trays, kraft boxes, and wooden cutlery',
    ctaLabel: 'Explore Food & Bakery Packing',
    to: '/products/food-packaging/',
    secondaryLabel: 'View Bakery Packaging',
    secondaryTo: '/products/bakery-packaging/',
  },
];

const featuredSectorCards = [
  {
    tag: 'Homes & Workplaces (~10 km)',
    title: 'Daily 20L RO + UV Exchange',
    desc: 'Scheduled can replenishment across Palani, Ayakudi East, Anna Nagar, Housing Board, and rural Panchayats.',
    image: '/images/water/water-hero-cans-bottles.jpg',
    to: '/products/drinking-water/',
  },
  {
    tag: 'Hotels & Cloud Kitchens (All India)',
    title: '650ml Meal & Pizza Packaging',
    desc: 'Leak-conscious chutney cups, snack boxes, burger cartons, and 7x7–9x9 inch corrugated pizza boxes.',
    image: '/images/food-packaging/restaurant-parcel-counter.jpg',
    to: '/products/food-packaging/',
  },
  {
    tag: 'Weddings & Mandapams',
    title: 'Areca Plates, 300ml Bottles & Decor',
    desc: 'Complete marriage function tableware paired with sealed water bottles and dedicated event planning.',
    image: '/images/events/wedding-dining-arrangement.jpg',
    to: '/catering-event-requirements/',
  },
  {
    tag: 'Bakeries & Juice Bars',
    title: 'Cake Boxes & Ripple Beverage Cups',
    desc: 'Pastel & kraft cake/cupcake cartons, bamboo/ripple paper hot cups, dome lids, and thick parcel juice glasses.',
    image: '/images/bakery/cake-cupcake-bakery-boxes.jpg',
    to: '/products/bakery-packaging/',
  },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const discoveryProducts = useMemo(() => {
    if (activeFilter === 'all') {
      return [
        allProducts.find((p) => p.id === '20l-ro-uv-water-cans'),
        allProducts.find((p) => p.id === 'areca-10-inch-plates'),
        allProducts.find((p) => p.id === 'bagasse-11-inch-4cp-plates'),
        allProducts.find((p) => p.id === '650ml-meal-boxes'),
        allProducts.find((p) => p.id === 'pizza-boxes-8x8-inch'),
        allProducts.find((p) => p.id === 'cake-boxes'),
        allProducts.find((p) => p.id === 'ripple-cups'),
        allProducts.find((p) => p.id === 'wooden-spoons'),
      ].filter(Boolean);
    }
    return allProducts.filter((p) => p.categoryId === activeFilter).slice(0, 8);
  }, [activeFilter]);

  return (
    <>
      <SeoHead
        title="SS Water Supply &amp; Eco Products | Palani Drinking Water &amp; All-India Eco Packaging"
        description="Located at Palani Rd, New, Ayakudi East, Tamil Nadu 624613. Local 20L RO + UV water cans and bottled water across 25 Palani areas (~10 km), All-India eco tableware &amp; packaging, and event management."
        canonicalPath="/"
        ogImage="/images/areas/palani-hills-hero.jpg"
        schemaData={[
          {
            '@type': 'FAQPage',
            mainEntity: homeFaqs.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
          {
            '@type': 'ItemList',
            name: 'Core Product Categories Supplied by SS Water Supply & Eco Products',
            numberOfItems: categories.length + 1,
            itemListElement: [
              ...categories.map((cat, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: cat.fullName,
                url: cat.route,
              })),
              {
                '@type': 'ListItem',
                position: categories.length + 1,
                name: cateringRequirementsCategory.name,
                url: cateringRequirementsCategory.route,
              },
            ],
          },
        ]}
      />

      {/* BAND 1: FULL-BLEED CENTERED HERO OVER PALANI SKYLINE */}
      <CenteredHero
        bgImage="/images/areas/palani-hills-hero.jpg"
        bgAlt="Palani Hill Temple and surrounding towns supplied from Ayakudi East 624613"
        eyebrow="Palani Rd, New, Ayakudi East, Tamil Nadu 624613"
        titleWhite="Everyday Essentials."
        titleAccent="Thoughtfully Supplied."
        description="Dependable 20L RO + UV water cans and bottles across 25 Palani locations (~10 km), nationwide bulk eco-friendly tableware &amp; food packaging, and coordinated event services."
        primaryCta={{ label: 'Explore Full Catalogue', to: '/products/' }}
        secondaryCta={{ label: '25 Palani Water Areas', to: '/service-areas/' }}
        bottomStrip={[
          {
            num: '01',
            title: '25 Palani Water Areas',
            subtitle: '20L RO + UV cans & 1L, 500ml, 300ml bottles (~10 km)',
            to: '/service-areas/',
          },
          {
            num: '02',
            title: 'All-India Eco Tableware',
            subtitle: 'Areca leaf, sugarcane bagasse, bio & paper plates',
            to: '/eco-products-all-india/',
          },
          {
            num: '03',
            title: 'Food & Bakery Boxes',
            subtitle: '650ml meals, pizza, cake, cups & wooden cutlery',
            to: '/products/food-packaging/',
          },
          {
            num: '04',
            title: 'Event Management',
            subtitle: 'Weddings, receptions, catering, decor & DJ setups',
            to: '/event-management/',
          },
        ]}
      />

      {/* BAND 2: #1C1C1C FLOODMASTERS-STYLE OPEN 4-COLUMN ASSURANCE BAR */}
      <section className="bg-obsidian-elevated border-b border-white/10 py-10 md:py-12">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              Icon: IconMapPin,
              title: 'Ayakudi East Hub · 624613',
              desc: 'Operating directly from Palani Rd, New, Ayakudi East, Tamil Nadu for local dispatch and trade pickup.',
            },
            {
              Icon: IconDrop,
              title: '25 Palani Water Zones (~10 km)',
              desc: 'Reliable 20L RO + UV cans and sealed 1L, 500ml & 300ml bottles for homes, clinics, and halls.',
            },
            {
              Icon: IconBox,
              title: 'All-India Eco Packaging',
              desc: 'Areca leaf plates, sugarcane bagasse 3CP/4CP trays, paper bowls, cups, pizza & bakery boxes.',
            },
            {
              Icon: IconShield,
              title: 'Transparent Direct Quotes',
              desc: 'Separate water, bulk carton, and event coordination routes with zero fabricated metrics.',
            },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 text-cobalt shrink-0" />
                <h2 className="font-display text-sm sm:text-[15px] font-bold text-white leading-snug">
                  {title}
                </h2>
              </div>
              <p className="pl-6 text-xs text-[#A3A3A3] leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 3: #DBDBDB IMAGE-LEFT / COPY-RIGHT OVERVIEW SPLIT (Matches FloodMasters Section 3) */}
      <section className="bg-silver-light text-ink-dark py-20 md:py-24 border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 bg-silver-paper border border-silver-line overflow-hidden aspect-[16/9] rounded-[2px]">
              <img
                src="/images/water/water-hero-cans-bottles.jpg"
                alt="20L water cans alongside 1L, 500ml, and 300ml water bottles"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-silver-paper border border-silver-line overflow-hidden aspect-[4/3] rounded-[2px]">
              <img
                src="/images/areca/areca-round-plate-closeup.jpg"
                alt="Pressed natural areca palm leaf plate grain detail"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-silver-paper border border-silver-line overflow-hidden aspect-[4/3] rounded-[2px]">
              <img
                src="/images/bagasse/bagasse-3cp-4cp-plates.jpg"
                alt="Compartment sugarcane bagasse meal tray setup"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Business Architecture
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark leading-tight">
              Clear coverage. Complete food-service &amp; hydration range.
            </h2>
            <p className="text-base text-ink-secondaryDark leading-relaxed">
              Operating from <strong>Palani Rd, New, Ayakudi East, Tamil Nadu 624613</strong>, SS Water Supply &amp; Eco Products keeps local drinking water delivery completely distinct from national eco-packaging wholesale so every customer receives accurate routing and pricing.
            </p>
            <ul className="space-y-2.5 text-sm text-ink-dark font-medium">
              <li className="flex items-start gap-2.5">
                <span className="text-cobalt font-extrabold">01.</span>
                <span>25 dedicated Palani &amp; ~10 km village water routes for 20L RO + UV cans and bottles</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-cobalt font-extrabold">02.</span>
                <span>60+ catalogued eco-friendly tableware, food carton, bakery box, cup &amp; cutlery SKUs nationwide</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-cobalt font-extrabold">03.</span>
                <span>Separate marriage, reception, decor, catering, and DJ coordination enquiries</span>
              </li>
            </ul>
            {/* AEO Structured Quick-Facts Grid */}
            <dl className="grid grid-cols-2 gap-3 bg-silver-paper border border-silver-line p-4 rounded-[2px] text-xs">
              <div>
                <dt className="font-bold uppercase tracking-wider text-cobalt">Dispatch Address</dt>
                <dd className="mt-0.5 font-semibold text-ink-dark">Palani Rd, Ayakudi East 624613</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-cobalt">Local Water Scope</dt>
                <dd className="mt-0.5 font-semibold text-ink-dark">25 Palani Zones (~10 km)</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-cobalt">Eco Supply Scope</dt>
                <dd className="mt-0.5 font-semibold text-ink-dark">All India Wholesale Cartons</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-cobalt">Event Coordination</dt>
                <dd className="mt-0.5 font-semibold text-ink-dark">Confirmed Per Venue &amp; Date</dd>
              </div>
            </dl>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/about/"
                className="px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
              >
                About Our Operations →
              </Link>
              <Link
                to="/service-areas/"
                className="px-6 py-3.5 border border-ink-dark/30 bg-silver-paper hover:border-cobalt text-ink-dark text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
              >
                Explore 25 Water Areas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: #111111 CENTERED HEADER + ZIG-ZAG SPECIALIZED SUPPLY SHOWCASE */}
      <section className="bg-obsidian text-ink-light py-20 md:py-24 border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-16 pb-8 border-b border-white/10">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              Core Supply Scope
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Engineered supply for every commercial &amp; domestic need.
            </h2>
            <p className="text-sm sm:text-base text-ink-mutedLight">
              Explore our four primary product pillars before reviewing exact diameters, capacities, and carton formats.
            </p>
          </div>

          <div className="space-y-20">
            {divisionShowcases.map((block, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={block.title}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[16/10] bg-obsidian-elevated border border-white/10 overflow-hidden rounded-[2px]">
                      <img
                        src={block.image}
                        alt={block.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
                      {block.eyebrow}
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                      {block.title}
                    </h3>
                    <p className="text-base text-ink-mutedLight leading-relaxed">
                      {block.body}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-4 items-center">
                      <Link
                        to={block.to}
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
                      >
                        <span>{block.ctaLabel}</span>
                        <IconArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to={block.secondaryTo}
                        className="text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white transition-colors"
                      >
                        {block.secondaryLabel} →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 5: #DBDBDB UNIFORM 4-COL SECTOR CARDS + UNIFORM 3-COL COMPLETE 11-CATEGORY DIRECTORY (ZERO EMPTY GAPS!) */}
      <section className="bg-silver-light text-ink-dark py-20 md:py-24 border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          <div>
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                Industry &amp; Domestic Match
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
                Focused Formats Built Around Real Daily Buyers
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredSectorCards.map((card) => (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group bg-white border border-silver-line hover:border-cobalt rounded-[2px] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] bg-silver-surface overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-ink-dark group-hover:text-cobalt transition-colors leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-ink-secondaryDark leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cobalt">
                      <span>Explore</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-silver-line">
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                Complete Category Directory
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
                All 11 Product &amp; Function Lines in Clean Order
              </h2>
              <p className="text-sm text-ink-secondaryDark">
                Every photo card follows a strict uniform frame with zero vertical spacing voids.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={cat.route}
                  className="group bg-silver-paper border border-silver-line hover:border-cobalt transition-colors flex flex-col overflow-hidden rounded-[2px]"
                >
                  <div className="aspect-[16/10] bg-silver-surface overflow-hidden border-b border-silver-line">
                    <img
                      src={cat.heroImage}
                      alt={cat.fullName}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-cobalt">
                        {cat.number} / {cat.distributionLabel}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-extrabold text-ink-dark group-hover:text-cobalt transition-colors">
                        {cat.name}
                      </h3>
                      <p className="mt-2 text-sm text-ink-secondaryDark line-clamp-2 leading-relaxed">
                        {cat.shortDescription}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-silver-line flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ink-dark group-hover:text-cobalt transition-colors">
                      <span>Open Category</span>
                      <span className="w-8 h-8 bg-obsidian text-white group-hover:bg-cobalt flex items-center justify-center rounded-[2px] transition-colors">
                        <IconArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}

              <Link
                to={cateringRequirementsCategory.route}
                className="sm:col-span-2 bg-silver-paper border border-silver-line hover:border-cobalt transition-colors grid grid-cols-1 md:grid-cols-12 overflow-hidden rounded-[2px]"
              >
                <div className="md:col-span-5 aspect-[16/10] md:aspect-auto bg-silver-surface overflow-hidden border-b md:border-b-0 md:border-r border-silver-line">
                  <img
                    src={cateringRequirementsCategory.heroImage}
                    alt={cateringRequirementsCategory.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-cobalt">
                      11 / Function &amp; Bulk Pairing
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl font-extrabold text-ink-dark">
                      Catering &amp; Event Requirements
                    </h3>
                    <p className="mt-2.5 text-sm text-ink-secondaryDark leading-relaxed">
                      Integrated catering disposables, food serving items, marriage function kits, decoration requirements, and DJ/party arrangements under one structured checklist.
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cobalt">
                    <span>Explore Catering Requirements</span>
                    <IconArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6: #111111 DARK 4-MILESTONE ORDERING WORKFLOW */}
      <section className="bg-obsidian text-ink-light py-20 md:py-24 border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              Ordering Workflow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              One enquiry. Four clear steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01',
                title: 'Choose Supply Path',
                desc: 'Select Local Palani Water (~10 km), All-India Eco Bulk Enquiry, or Event Management consultation.',
              },
              {
                num: '02',
                title: 'Confirm Exact Sizes',
                desc: 'Specify 20L cans or bottle sizes, plate inches (4" to 12"), 3CP/4CP trays, pizza dimensions, or box formats.',
              },
              {
                num: '03',
                title: 'Location & Quantity',
                desc: 'Share your Palani locality or pan-India city alongside expected daily refills or bulk carton counts.',
              },
              {
                num: '04',
                title: 'Direct Dispatch Quote',
                desc: 'Receive clear pricing, transport details, or event availability without hidden assumptions.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-obsidian-elevated border border-white/10 p-6 flex flex-col justify-between rounded-[2px]"
              >
                <div>
                  <span className="font-display text-2xl font-extrabold text-cobalt">{step.num}</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 7: FULL-WIDTH SCRIMMED MANIFESTO QUOTE */}
      <section className="relative bg-obsidian text-white py-20 md:py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src="/images/backgrounds/catering-spread-bg.jpg"
            alt="Clean tableware and water setup background"
            loading="lazy"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-obsidian/80" />
        </div>
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.16em] text-cobalt-soft font-bold">
            Operational Principle
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
            &ldquo;Consistent water supply and dependable food-service packaging bring calm, order, and reliability to every kitchen and event.&rdquo;
          </h2>
          <p className="text-sm font-bold text-cobalt-soft">
            SS Water Supply &amp; Eco Products · Palani Rd, New, Ayakudi East, Tamil Nadu 624613
          </p>
        </div>
      </section>

      {/* BAND 8: #DBDBDB TEXT-LEFT / PHOTO-RIGHT EVENT & CATALOGUE SPLIT + INTERACTIVE FILTER */}
      <section className="bg-silver-light text-ink-dark py-20 md:py-24 border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                Event &amp; Bulk Readiness
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark leading-tight">
                Structured Event Management &amp; Dining Disposables Together
              </h2>
              <p className="text-base text-ink-secondaryDark leading-relaxed">
                Separate from trade wholesaling, our events team helps hosts coordinate marriage functions, receptions, birthdays, housewarmings, stage lighting, DJ setups, and dining kits cleanly.
              </p>
              <div className="flex flex-wrap gap-2">
                {eventServices.slice(0, 8).map((ev) => (
                  <Link
                    key={ev.id}
                    to={ev.route}
                    className="px-3 py-1.5 text-xs border border-silver-line bg-silver-paper hover:border-cobalt text-ink-dark font-semibold rounded-[2px] transition-colors"
                  >
                    {ev.name}
                  </Link>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/event-management/"
                  className="px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
                >
                  Explore Event Management
                </Link>
                <Link
                  to="/contact/?type=event"
                  className="px-6 py-3.5 border border-ink-dark/30 bg-silver-paper hover:border-cobalt text-ink-dark text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
                >
                  Discuss Your Event
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img src="/images/events/wedding-dining-arrangement.jpg" alt="Illustrative wedding dining table setup" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img src="/images/events/reception-stage-decor.jpg" alt="Illustrative reception stage decoration" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img src="/images/events/catering-setup-buffet.jpg" alt="Illustrative catering buffet arrangement" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img src="/images/events/dj-party-lighting-setup.jpg" alt="Illustrative DJ lighting setup" loading="lazy" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-silver-line">
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                Quick Product Explorer
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
                Filter Featured Products Across Categories
              </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-2 pb-8 border-b border-silver-line">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider border rounded-[2px] transition-colors ${
                  activeFilter === 'all'
                    ? 'bg-cobalt text-white border-cobalt'
                    : 'bg-silver-paper text-ink-secondaryDark border-silver-line hover:border-cobalt'
                }`}
              >
                Featured Mix
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider border rounded-[2px] transition-colors ${
                    activeFilter === cat.id
                      ? 'bg-cobalt text-white border-cobalt'
                      : 'bg-silver-paper text-ink-secondaryDark border-silver-line hover:border-cobalt'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {discoveryProducts.map((product) => (
                <ProductCard key={product.id} product={product} compact theme="light" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 9: #111111 DARK 25-LOCATION PALANI SERVICE AREA PILL HUB */}
      <section className="bg-obsidian text-ink-light py-20 md:py-24 border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-8">
          <div className="max-w-3xl mx-auto space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              25 Palani ~10 km Water Routes &amp; National Eco Corridors
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Dedicated Water Delivery Across Palani &amp; Surrounding Villages.
            </h2>
            <p className="text-sm sm:text-base text-ink-mutedLight">
              Select your Palani town ward or surrounding village below for local landmark details, or browse All-India eco-product bulk ordering.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 max-w-5xl mx-auto">
            {waterServiceAreas.map((area) => (
              <Link
                key={area.slug}
                to={area.route}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-obsidian-elevated border border-white/15 hover:border-cobalt text-xs font-semibold text-white rounded-[2px] transition-colors"
              >
                <IconMapPin className="w-3 h-3 text-cobalt" />
                <span>{area.shortName}</span>
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/service-areas/"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>Explore All 25 Local Area Pages</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/eco-products-all-india/"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/25 hover:border-cobalt text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>All-India Eco Bulk Supply</span>
            </Link>
          </div>
        </div>
      </section>

      {/* BAND 10: #DBDBDB VISUAL GALLERY SHOWCASE (Uniform 4-Column Photo Cards) */}
      <section className="bg-silver-light text-ink-dark py-20 md:py-24">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Visual Reference
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
              Product, Packaging &amp; Setup Gallery
            </h2>
            <p className="text-sm text-ink-secondaryDark">
              Every card uses a uniform frame across drinking water, areca leaf plates, bagasse trays, food cartons, and setups.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryItems.slice(0, 8).map((item) => (
              <Link
                key={item.id}
                to="/gallery/"
                className="group bg-silver-paper border border-silver-line hover:border-cobalt overflow-hidden rounded-[2px] flex flex-col"
              >
                <div className="aspect-[4/3] bg-silver-surface overflow-hidden border-b border-silver-line">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <p className="text-[10px] uppercase tracking-wider text-cobalt font-bold">
                    {item.category}
                  </p>
                  <p className="text-xs font-bold text-ink-dark mt-1 line-clamp-1">
                    {item.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/gallery/"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-obsidian text-white hover:bg-cobalt text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>Open Full Visual Gallery</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* BAND 11: #111111 CENTERED FAQ ACCORDION */}
      <FaqAccordion
        theme="dark"
        items={homeFaqs}
        title="Supply, Ordering &amp; Coverage Questions"
        subtitle="Practical answers covering 25 local Palani water routes (~10 km), All-India eco packaging quotes, and event management enquiries."
      />

      {/* BAND 12: CONVERSION BAND */}
      <ConversionBand />
    </>
  );
}
