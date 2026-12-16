import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import FaqAccordion from '../components/ui/FaqAccordion';
import ConversionBand from '../components/ui/ConversionBand';
import { waterServiceAreas } from '../data/waterServiceAreas';
import { serviceAreasConfig } from '../data/serviceAreas';
import { IconArrowRight, IconMapPin, IconSearch } from '../components/ui/Icons';

const serviceAreaFaqs = [
  {
    q: 'Why are drinking water service areas mapped specifically to 25 Palani ~10 km locations?',
    a: 'Drinking water cans (20L RO + UV) and bottled water cases require dependable local transport from our hub at Palani Rd, New, Ayakudi East, Tamil Nadu 624613. Keeping local water delivery focused within ~10 km maintains reliable refill schedules.',
  },
  {
    q: 'What if my street or village is just beside one of these 25 areas?',
    a: 'Submit a Water Supply Enquiry sharing your exact landmark and PIN code. Our Ayakudi East team confirms direct coverage or nearby route inclusion.',
  },
  {
    q: 'Are eco-friendly plates, bagasse trays, and food boxes also restricted to 10 km?',
    a: 'No. Areca leaf plates, sugarcane bagasse trays, biodegradable plates, paper products, cups, food packing boxes, bakery cartons, and wooden cutlery are supplied in bulk across India.',
  },
];

export default function ServiceAreasPage() {
  const [query, setQuery] = useState('');

  const filteredAreas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return waterServiceAreas;
    return waterServiceAreas.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.famousLandmark.toLowerCase().includes(q) ||
        a.corridorTag.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <SeoHead
        title="25 Palani Water Delivery Service Areas (~10 km) &amp; All-India Eco Supply"
        description="Browse all 25 Palani (~10 km) water delivery routes dispatched from Palani Rd, New, Ayakudi East, Tamil Nadu 624613 alongside pan-India eco packaging supply."
        canonicalPath="/service-areas/"
        ogImage="/images/areas/palani-hills-hero.jpg"
        pageType="CollectionPage"
        schemaData={[
          {
            '@type': 'ItemList',
            name: '25 Palani (~10 km) Drinking Water Service Areas',
            numberOfItems: waterServiceAreas.length,
            itemListElement: waterServiceAreas.map((a, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: `Water Delivery in ${a.name}`,
              url: a.route,
            })),
          },
          {
            '@type': 'FAQPage',
            mainEntity: serviceAreaFaqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
              { '@type': 'ListItem', position: 2, name: 'Service Areas', item: '/service-areas/' },
            ],
          },
        ]}
      />

      {/* CENTERED HERO WITH PALANI HILLS LANDMARK BG */}
      <CenteredHero
        bgImage="/images/areas/palani-hills-hero.jpg"
        bgAlt="Palani Hill Temple and surrounding towns covered by SS Water Supply"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Service Areas' }]}
        eyebrow="Dispatch Hub: Palani Rd, New, Ayakudi East, Tamil Nadu 624613"
        titleWhite="25 Palani Local Water Routes."
        titleAccent="Pan-India Eco Supply."
        description="Explore individual drinking water delivery pages across Palani and its ~10 km surrounding villages, plus nationwide wholesale shipping for eco-friendly food packaging."
        primaryCta={{ label: 'Order Water in Palani (~10 km)', to: '/contact/?type=water' }}
        secondaryCta={{ label: 'All-India Eco Packaging Info', to: '/eco-products-all-india/' }}
        bottomStrip={[
          { num: '25', title: 'Palani Water Zones', subtitle: 'Dedicated pages across town & villages (~10 km)', to: '/water-delivery-palani/' },
          { num: '20L', title: 'RO + UV Cans & Bottles', subtitle: '1L, 500ml & 300ml sealed packs locally', to: '/products/drinking-water/' },
          { num: 'ALL IN', title: 'All-India Eco Supply', subtitle: 'Wholesale cartons shipped nationwide', to: '/eco-products-all-india/' },
          { num: 'EVENTS', title: 'Editable Event Coverage', subtitle: 'Confirmed per venue & date on enquiry', to: '/event-management/' },
        ]}
      />

      {/* DARK 3-DIVISION COVERAGE COMPARISON (#1C1C1C) */}
      <section className="bg-obsidian-elevated border-b border-white/10 py-14">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-obsidian border border-white/10 p-7 rounded-[2px] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt-soft">
                <IconMapPin className="w-4 h-4" />
                <span>25 Dedicated Local Routes</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-white">
                Drinking Water: Palani &amp; ~10 km
              </h2>
              <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                Doorstep 20L RO + UV cans and sealed 1L, 500ml, and 300ml water bottles dispatched from Ayakudi East across Palani town wards and surrounding panchayats.
              </p>
            </div>
            <Link
              to="/water-delivery-palani/"
              className="mt-6 inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white pt-4 border-t border-white/10"
            >
              <span>Open Palani Town Page</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-obsidian border border-white/10 p-7 rounded-[2px] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt-soft">
                <IconMapPin className="w-4 h-4" />
                <span>Confirmed National Supply</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-white">
                Eco Products: All India Supply
              </h2>
              <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                {serviceAreasConfig.ecoProductsAllIndia.summary}
              </p>
            </div>
            <Link
              to="/eco-products-all-india/"
              className="mt-6 inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white pt-4 border-t border-white/10"
            >
              <span>Explore All India Supply</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-obsidian border border-white/10 p-7 rounded-[2px] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt-soft">
                <IconMapPin className="w-4 h-4" />
                <span>{serviceAreasConfig.eventManagement.coverageLabel}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-white">
                Event Management Coverage
              </h2>
              <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                {serviceAreasConfig.eventManagement.summary}
              </p>
            </div>
            <Link
              to="/event-management/"
              className="mt-6 inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white pt-4 border-t border-white/10"
            >
              <span>Explore Event Services</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHT SILVER-GRAY (#DBDBDB) ALL 25 PALANI WATER DELIVERY DIRECTORY */}
      <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Palani ~10 km Water Delivery Index
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
              Every Palani Town Ward &amp; Surrounding Village Covered
            </h2>
            <p className="text-sm sm:text-base text-ink-secondaryDark">
              Filter by village, town ward, or landmark to open the dedicated service area page for your locality.
            </p>

            <div className="relative max-w-xl mx-auto pt-2">
              <label htmlFor="area-search" className="sr-only">
                Search Palani delivery areas
              </label>
              <IconSearch className="w-4 h-4 text-ink-mutedDark absolute left-4 top-[calc(50%+4px)] -translate-y-1/2" />
              <input
                id="area-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search e.g. Palani, Adivaram, Ayakudi, Kalayamputhur, Neikarapatti..."
                className="w-full pl-11 pr-4 py-3 text-sm bg-silver-paper text-ink-dark placeholder:text-ink-mutedDark border border-silver-line focus:border-cobalt focus:outline-none rounded-[2px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAreas.map((area) => (
              <Link
                key={area.slug}
                to={area.route}
                className="group bg-silver-paper border border-silver-line hover:border-cobalt rounded-[2px] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-silver-surface overflow-hidden border-b border-silver-line">
                  <img
                    src={area.heroImage}
                    alt={area.heroAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-cobalt">
                      {area.corridorTag}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-extrabold text-ink-dark group-hover:text-cobalt transition-colors">
                      Water Delivery in {area.name}
                    </h3>
                    <p className="mt-2 text-xs font-semibold text-ink-dark/80">
                      Famous Area: {area.famousLandmark}
                    </p>
                    <p className="mt-2 text-sm text-ink-secondaryDark line-clamp-2 leading-relaxed">
                      {area.heroSummary}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-silver-line flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cobalt">
                    <span>Open {area.shortName} Page</span>
                    <IconArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        theme="dark"
        items={serviceAreaFaqs}
        title="Coverage &amp; Dispatch Policy"
        subtitle="Clear boundaries separating Palani local water routes (~10 km) from pan-India eco packaging wholesale."
      />

      <ConversionBand />
    </>
  );
}
