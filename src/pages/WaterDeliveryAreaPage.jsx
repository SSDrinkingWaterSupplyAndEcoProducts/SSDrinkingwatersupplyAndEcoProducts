import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import FaqAccordion from '../components/ui/FaqAccordion';
import ConversionBand from '../components/ui/ConversionBand';
import { getWaterServiceAreaBySlug, waterServiceAreas } from '../data/waterServiceAreas';
import { getProductsByCategory } from '../data/products';
import NotFoundPage from './NotFoundPage';
import { IconArrowRight, IconBox, IconClock, IconDrop, IconMapPin } from '../components/ui/Icons';

export default function WaterDeliveryAreaPage({ areaSlug }) {
  const area = getWaterServiceAreaBySlug(areaSlug);
  if (!area) return <NotFoundPage />;

  const waterProducts = getProductsByCategory('drinking-water');
  const nearbyAreas = area.nearbySlugs
    .map((slug) => getWaterServiceAreaBySlug(slug))
    .filter(Boolean);

  const areaSchemas = [
    {
      '@type': 'Service',
      name: `Drinking Water Delivery in ${area.name}`,
      serviceType: 'Drinking Water Supply (20L RO + UV Cans & Packaged Bottles)',
      provider: {
        '@type': 'LocalBusiness',
        name: 'SS Water Supply & Eco Products',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Palani Rd, New, Ayakudi East',
          addressLocality: 'Ayakudi East',
          addressRegion: 'Tamil Nadu',
          postalCode: '624613',
          addressCountry: 'IN',
        },
      },
      areaServed: {
        '@type': 'Place',
        name: `${area.name}, Palani Region, Tamil Nadu`,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `Drinking Water Formats Supplied in ${area.shortName}`,
        itemListElement: waterProducts.map((wp) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Product',
            name: wp.name,
            description: wp.shortDescription,
          },
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
        { '@type': 'ListItem', position: 2, name: 'Service Areas', item: '/service-areas/' },
        { '@type': 'ListItem', position: 3, name: `Water Delivery in ${area.name}`, item: area.route },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: area.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'HowTo',
      name: `How to Order Drinking Water in ${area.name}`,
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Select Format Mix',
          text: `Choose 20L RO + UV cans or 1L, 500ml, and 300ml water bottles for ${area.shortName}.`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Share Landmark Point',
          text: `Provide your street or landmark near ${area.famousLandmark}.`,
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Confirm Refill or Event Schedule',
          text: 'Specify weekly household refills or one-time hall delivery.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Optional Eco Bundling',
          text: 'Pair areca leaf plates, bagasse trays, or paper cups in the same enquiry.',
        },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title={area.seoTitle}
        description={area.seoDescription}
        canonicalPath={area.route}
        ogImage={area.heroImage}
        schemaData={areaSchemas}
      />

      {/* BAND 1: FULL-BLEED CENTERED HERO WITH AREA LANDMARK BG */}
      <CenteredHero
        bgImage={area.heroImage}
        bgAlt={area.heroAlt}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Service Areas', to: '/service-areas/' },
          { label: `Water Delivery ${area.shortName}` },
        ]}
        eyebrow={`${area.corridorTag} · Famous Area: ${area.famousLandmark}`}
        titleWhite={area.heroWhite}
        titleAccent={area.heroAccent}
        description={area.heroSummary}
        primaryCta={{
          label: `Order Water in ${area.shortName}`,
          to: `/contact/?type=water&product=${encodeURIComponent(`Water Delivery - ${area.name}`)}`,
        }}
        secondaryCta={{
          label: 'View All Water Formats',
          to: '/products/drinking-water/',
        }}
        metaNotice={`Dispatched from Palani Rd, New, Ayakudi East, Tamil Nadu 624613 (~10 km Palani Belt)`}
        bottomStrip={[
          {
            num: '01',
            title: '20L RO + UV Cans',
            subtitle: `Home, clinic & office dispensers across ${area.shortName}`,
            to: '/products/drinking-water/20l-ro-uv-water-cans/',
          },
          {
            num: '02',
            title: '1 Litre Bottles',
            subtitle: 'Sealed cartons for stores, hotels & family travel',
            to: '/products/drinking-water/1-litre-water-bottles/',
          },
          {
            num: '03',
            title: '500ml Water Bottles',
            subtitle: 'Practical event & conference serving size',
            to: '/products/drinking-water/500ml-water-bottles/',
          },
          {
            num: '04',
            title: '300ml Water Bottles',
            subtitle: 'Compact single-serve format for ceremonies & counters',
            to: '/products/drinking-water/300ml-water-bottles/',
          },
        ]}
      />

      {/* BAND 2: #1C1C1C OPEN FLOODMASTERS-STYLE LOCAL ASSURANCE BAR */}
      <section className="bg-obsidian-elevated border-b border-white/10 py-10 md:py-12">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              Icon: IconMapPin,
              title: `${area.shortName} Corridor Route`,
              desc: `Covering residences and establishments around ${area.famousLandmark} (~10 km belt).`,
            },
            {
              Icon: IconDrop,
              title: '20L RO + UV & Bottles',
              desc: 'Returnable 20L dispenser cans alongside sealed 1L, 500ml & 300ml packs.',
            },
            {
              Icon: IconClock,
              title: 'Scheduled Local Dispatch',
              desc: `Coordinated directly from Palani Rd, New, Ayakudi East (624613) for daily and function demand.`,
            },
            {
              Icon: IconBox,
              title: 'Bundle Eco Tableware',
              desc: `Pair areca leaf plates, bagasse trays & cups with your ${area.shortName} water order.`,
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

      {/* BAND 3: LIGHT SILVER-GRAY (#DBDBDB) LANDMARK OVERVIEW + 3-PHOTO MOSAIC */}
      <section className="bg-silver-light text-ink-dark py-20 md:py-24 border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 bg-silver-paper border border-silver-line overflow-hidden aspect-[16/9]">
              <img
                src={area.heroImage}
                alt={area.heroAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-silver-paper border border-silver-line overflow-hidden aspect-[4/3]">
              <img
                src="/images/areas/water-cans-depot-row.jpg"
                alt={`20L RO + UV water cans prepared for ${area.name}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-silver-paper border border-silver-line overflow-hidden aspect-[4/3]">
              <img
                src="/images/water/water-local-delivery-scene.jpg"
                alt={`Clear mineral drinking water service in ${area.name}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Area Hydration Profile · {area.shortName}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark leading-tight">
              Why {area.name} Relies on Clean, Sealed Drinking Water Supply
            </h2>
            <p className="text-base text-ink-secondaryDark leading-relaxed">
              {area.localContext}
            </p>
            <p className="text-base text-ink-secondaryDark leading-relaxed">
              {area.terrainNote}
            </p>
            {/* AEO Quick-Reference Definition Block */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-silver-paper border border-silver-line p-4 rounded-[2px] text-xs">
              <div>
                <dt className="font-bold uppercase tracking-wider text-cobalt">Locality Covered</dt>
                <dd className="mt-0.5 font-semibold text-ink-dark">{area.name} (~10 km Palani belt)</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-cobalt">Key Landmarks</dt>
                <dd className="mt-0.5 font-semibold text-ink-dark">{area.famousLandmark}</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-cobalt">Available Sizes</dt>
                <dd className="mt-0.5 font-semibold text-ink-dark">20L RO+UV Cans · 1L · 500ml · 300ml</dd>
              </div>
              <div>
                <dt className="font-bold uppercase tracking-wider text-cobalt">Dispatch Hub</dt>
                <dd className="mt-0.5 font-semibold text-ink-dark">Palani Rd, New, Ayakudi East 624613</dd>
              </div>
            </dl>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to={`/contact/?type=water&product=${encodeURIComponent(`Daily Water Can - ${area.name}`)}`}
                className="px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
              >
                Enquire for {area.shortName} Supply →
              </Link>
              <Link
                to="/service-areas/"
                className="px-6 py-3.5 border border-ink-dark/30 bg-silver-paper hover:border-cobalt text-ink-dark text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
              >
                View All 25 Local Areas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: DARK (#111111) ZIG-ZAG WATER FORMAT SHOWCASE */}
      <section className="bg-obsidian text-ink-light py-20 md:py-24 border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-16 pb-8 border-b border-white/10">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              Drinking Water Range · {area.shortName}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              Every Pack Size Delivered to {area.shortName}.
            </h2>
            <p className="text-sm sm:text-base text-ink-mutedLight">
              From 20-litre dispenser cans for daily kitchens and offices to compact 300ml ceremony bottles.
            </p>
          </div>

          <div className="space-y-20">
            {waterProducts.map((product, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={product.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="aspect-[16/10] bg-obsidian-elevated border border-white/10 overflow-hidden rounded-[2px]">
                      <img
                        src={product.images?.[0] || '/images/water/water-hero-cans-bottles.jpg'}
                        alt={`${product.name} supplied in ${area.name}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
                      Format 0{idx + 1} · {area.shortName} Delivery
                    </p>
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                      {product.name}
                    </h3>
                    <p className="text-base text-ink-mutedLight leading-relaxed">
                      {product.detailedDescription}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-4 items-center">
                      <Link
                        to={`/contact/?type=water&product=${encodeURIComponent(`${product.name} (${area.name})`)}`}
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
                      >
                        <span>Book {product.name}</span>
                        <IconArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to={product.route}
                        className="text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white transition-colors"
                      >
                        Full Product Specifications →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 5: LIGHT SILVER-GRAY (#DBDBDB) 4-COL UNIFORM VISUAL GALLERY */}
      <section className="bg-silver-light text-ink-dark py-20 md:py-24 border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Visual Route &amp; Format Guide
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
              Inside Our {area.shortName} Water &amp; Function Supply
            </h2>
            <p className="text-sm sm:text-base text-ink-secondaryDark">
              Uniform product readiness spanning residential refills, retail shop shelves, and mandapam hydration pallets.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {area.gallery.slice(0, 4).map((photo) => (
              <div
                key={photo.caption}
                className="bg-silver-paper border border-silver-line rounded-[2px] overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-silver-surface overflow-hidden border-b border-silver-line">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs font-bold text-ink-dark leading-relaxed">
                    {photo.caption}
                  </p>
                  <span className="mt-3 text-[10px] uppercase tracking-wider text-cobalt font-bold">
                    {area.shortName} · PIN 624613 Dispatch
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 6: DARK (#111111) 4-STEP ORDERING MILESTONES */}
      <section className="bg-obsidian text-ink-light py-20 md:py-24 border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              How Delivery Works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Four Simple Steps to Start Water Delivery in {area.shortName}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: '01',
                title: 'Select Format Mix',
                desc: `Choose 20L dispenser cans for daily home/shop use or sealed 1L, 500ml, and 300ml packs for ${area.shortName} gatherings.`,
              },
              {
                num: '02',
                title: 'Share Landmark Point',
                desc: `Specify your street or landmark near ${area.famousLandmark} so route coordination is exact.`,
              },
              {
                num: '03',
                title: 'Confirm Cadence',
                desc: 'Request one-time function bulk boxes or recurring weekly/bi-weekly empty-for-full can exchanges.',
              },
              {
                num: '04',
                title: 'Optional Eco Bundling',
                desc: 'Add areca leaf plates, bagasse 3CP/4CP trays, tissues, or wooden spoons to the same local enquiry.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-obsidian-elevated border border-white/10 p-6 rounded-[2px] flex flex-col justify-between"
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

      {/* BAND 7: FULL-WIDTH SCRIMMED QUOTE / PRINCIPLE BANNER */}
      <section className="relative bg-obsidian text-white py-20 md:py-24 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
            src="/images/backgrounds/water-pour-clean-bg.jpg"
            alt="Clear drinking water poured into glass"
            loading="lazy"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-obsidian/80" />
        </div>
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.16em] text-cobalt-soft font-bold">
            Palani ~10 km Commitment
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
            &ldquo;Families, clinics, and mandapams in {area.shortName} deserve clean drinking water that arrives as planned.&rdquo;
          </h2>
          <p className="text-sm font-bold text-cobalt-soft">
            SS Water Supply &amp; Eco Products · Palani Rd, New, Ayakudi East, Tamil Nadu 624613
          </p>
        </div>
      </section>

      {/* BAND 8: LIGHT SILVER-GRAY (#DBDBDB) BUYERS SERVED + PHOTO */}
      <section className="bg-silver-light text-ink-dark py-20 md:py-24 border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Who We Serve Locally
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark leading-tight">
              Built for Households, Commercial Counters &amp; Ceremonies in {area.shortName}
            </h2>
            <p className="text-base text-ink-secondaryDark leading-relaxed">
              Operating right nearby at Palani Rd, New, Ayakudi East (624613), we handle routine domestic 20L refills as carefully as peak summer mandapam orders:
            </p>
            <ul className="space-y-3 pt-2">
              {area.keyBuyers.map((buyer, idx) => (
                <li
                  key={buyer}
                  className="p-4 bg-silver-paper border border-silver-line rounded-[2px] flex items-start gap-3"
                >
                  <span className="font-display text-xs font-extrabold text-cobalt mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-ink-dark leading-relaxed">
                    {buyer}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
              <img
                src="/images/water/water-hero-cans-bottles.jpg"
                alt={`20L water cans and bottles supplied to ${area.name}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[16/10] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img
                  src="/images/water/1-litre-water-bottles.jpg"
                  alt="1 Litre drinking water bottles"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[16/10] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img
                  src="/images/areas/eco-tableware-flatlay.jpg"
                  alt="Areca and bagasse function tableware paired with local water"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 9: DARK (#111111) NEARBY & ALL 25 PALANI CORRIDOR PILLS */}
      <section className="bg-obsidian text-ink-light py-20 md:py-24 border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-10">
          <div className="max-w-3xl mx-auto space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              Connected Palani ~10 km Network
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Nearby Water Delivery Zones Around {area.shortName}
            </h2>
            <p className="text-sm sm:text-base text-ink-mutedLight">
              Checking availability for an adjoining street, village, or marriage hall? Explore nearby dedicated area routes below.
            </p>
          </div>

          {/* Highlighted adjacent areas */}
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {nearbyAreas.map((nb) => (
              <Link
                key={nb.slug}
                to={nb.route}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-cobalt/15 border border-cobalt/50 hover:bg-cobalt hover:text-white text-xs sm:text-sm font-bold text-white rounded-[2px] transition-colors"
              >
                <IconMapPin className="w-3.5 h-3.5 text-cobalt-soft" />
                <span>{nb.name}</span>
              </Link>
            ))}
          </div>

          {/* Complete 25-Location Directory Pills */}
          <div className="pt-6 border-t border-white/10 max-w-5xl mx-auto space-y-4">
            <p className="text-xs uppercase tracking-[0.14em] text-ink-mutedLight font-bold">
              All 25 Palani ~10 km Water Delivery Service Areas
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {waterServiceAreas.map((item) => {
                const isCurrent = item.slug === area.slug;
                return (
                  <Link
                    key={item.slug}
                    to={item.route}
                    className={`px-3 py-1.5 text-xs font-medium rounded-[2px] border transition-colors ${
                      isCurrent
                        ? 'bg-cobalt text-white border-cobalt font-bold'
                        : 'bg-obsidian-elevated border-white/15 text-ink-mutedLight hover:border-cobalt hover:text-white'
                    }`}
                  >
                    {item.shortName}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 10: LIGHT SILVER-GRAY (#DBDBDB) 3-COL ECO & EVENT BUNDLES */}
      <section className="bg-silver-light text-ink-dark py-20 md:py-24 border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Pair With Water Delivery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
              Eco Tableware &amp; Catering Kits for {area.shortName} Events
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tag: 'Traditional Dining · All sizes',
                title: 'Areca Leaf Plates & Bowls (4"–12")',
                body: `Natural palm sheath plates ideal for temple feasts, weddings, and family functions in ${area.shortName}.`,
                image: '/images/areca/areca-plates-size-stack.jpg',
                to: '/products/areca-leaf/',
              },
              {
                tag: 'Compartment Trays & Hot Cups',
                title: 'Sugarcane Bagasse 3CP / 4CP & Bowls',
                body: 'Sturdy off-white compartment plates, 350ml bowls, and cups for buffets and restaurant parcel counters.',
                image: '/images/bagasse/bagasse-3cp-4cp-plates.jpg',
                to: '/products/sugarcane-bagasse/',
              },
              {
                tag: 'Complete Celebration Planning',
                title: 'Catering, Decor & DJ Event Support',
                body: `Coordinate marriage dining disposables, 300ml water bottles, stage decor, and catering for ${area.shortName} halls.`,
                image: '/images/events/catering-setup-buffet.jpg',
                to: '/event-management/',
              },
            ].map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group bg-silver-paper border border-silver-line hover:border-cobalt rounded-[2px] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-silver-surface overflow-hidden border-b border-silver-line">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-cobalt">
                      {card.tag}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-ink-dark group-hover:text-cobalt transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-secondaryDark leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt">
                    <span>Explore Range</span>
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 11: DARK (#111111) AREA FAQS */}
      <FaqAccordion
        theme="dark"
        items={area.faqs}
        title={`Water Delivery in ${area.shortName}: Questions Answered`}
        subtitle={`Details covering ${area.famousLandmark}, bottle sizes, daily 20L RO + UV exchanges, and optional eco tableware pairing.`}
      />

      {/* BAND 12: CONVERSION BAND */}
      <ConversionBand />
    </>
  );
}
