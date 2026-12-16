import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import ConversionBand from '../components/ui/ConversionBand';
import { businessConfig } from '../config/businessConfig';
import { categories } from '../data/categories';
import { waterServiceAreas } from '../data/waterServiceAreas';
import { IconArrowRight, IconMapPin } from '../components/ui/Icons';

const materialRows = [
  {
    line: 'Drinking Water (20L & Bottles)',
    nature: '20L RO + UV returnable cans & sealed 1L, 500ml, 300ml bottles',
    idealFor: 'Daily homes, offices, shops, lodges, and local functions',
    coverage: '25 Palani Areas (~10 km)',
  },
  {
    line: 'Areca / Pakku Mattai',
    nature: 'Pressed natural areca palm sheath plates (4" to 12") and bowls',
    idealFor: 'Seated South Indian feasts, buffets, temples, sweet counters',
    coverage: 'All India Supply',
  },
  {
    line: 'Sugarcane Bagasse',
    nature: 'Off-white moulded pulp flat plates, 3CP/4CP trays, 350ml bowls & cups',
    idealFor: 'Corporate cafeterias, QSRs, cloud kitchens, thali takeaways',
    coverage: 'All India Supply',
  },
  {
    line: 'Biodegradable & Paperware',
    nature: 'PLA Bio Plates, Cara Bio Plates, Paper Plates, Bowls & Meal Boxes',
    idealFor: 'Snack stalls, hotels, institutional dining, takeaway combos',
    coverage: 'All India Supply',
  },
  {
    line: 'Food, Pizza & Bakery Cartons',
    nature: '25ml/50ml chutney cups, 650ml meal boxes, 7x7–9x9 pizza, burger, cake boxes',
    idealFor: 'Restaurants, pizzerias, burger outlets, bakeries, patisseries',
    coverage: 'All India Supply',
  },
  {
    line: 'Cutlery & Hygiene Disposables',
    nature: 'Wooden spoons/forks, bamboo cutlery, table rolls, tissues, covers, gloves, chef caps',
    idealFor: 'Commercial kitchens, marriage dining halls, retail stores',
    coverage: 'All India Supply',
  },
];

export default function AboutPage() {
  return (
    <>
      <SeoHead
        title="About SS Water Supply &amp; Eco Products | Ayakudi East, Palani &amp; All-India Supply"
        description="Based at Palani Rd, New, Ayakudi East, Tamil Nadu 624613. Learn how SS Water Supply &amp; Eco Products serves 25 local Palani drinking water zones (~10 km), pan-India eco packaging, and event management."
        canonicalPath="/about/"
        ogImage="/images/areas/new-ayakudi-palani-rd.jpg"
        pageType="AboutPage"
        schemaData={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
            { '@type': 'ListItem', position: 2, name: 'About', item: '/about/' },
          ],
        }}
      />

      {/* BAND 1: CENTERED HERO OVER AYAKUDI EAST CORRIDOR */}
      <CenteredHero
        bgImage="/images/areas/new-ayakudi-palani-rd.jpg"
        bgAlt="Palani Rd highway corridor at New Ayakudi East, Tamil Nadu 624613"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
        eyebrow="Verified Dispatch Hub: Palani Rd, New, Ayakudi East 624613"
        titleWhite="Structured Supply for Hydration,"
        titleAccent="Packaging &amp; Events."
        description="Operating from Ayakudi East near Palani, SS Water Supply &amp; Eco Products keeps local drinking water routes, nationwide wholesale eco-packaging, and event management crystal clear."
        primaryCta={{ label: 'Explore 64-Item Catalogue', to: '/products/' }}
        secondaryCta={{ label: 'See 25 Water Delivery Areas', to: '/service-areas/' }}
        bottomStrip={[
          { num: '624613', title: 'Ayakudi East Base', subtitle: 'Palani Rd, New, Tamil Nadu', to: '/contact/' },
          { num: '25', title: 'Local Water Zones', subtitle: 'Palani & ~10 km villages', to: '/service-areas/' },
          { num: '60+', title: 'Eco Packaging SKUs', subtitle: 'Pan-India bulk distribution', to: '/eco-products-all-india/' },
          { num: '11', title: 'Event Services', subtitle: 'Editable venue coverage', to: '/event-management/' },
        ]}
      />

      {/* BAND 2: #1C1C1C FLOODMASTERS-STYLE OPEN COMPANY ASSURANCE BAR */}
      <section className="bg-obsidian-elevated border-b border-white/10 py-10 md:py-12">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div className="flex items-start gap-3">
            <img src={businessConfig.logo.src} alt={businessConfig.shortName} className="h-11 w-auto object-contain shrink-0 mix-blend-lighten" />
            <div>
              <p className="font-display text-sm sm:text-[15px] font-bold text-white">{businessConfig.shortName}</p>
              <p className="mt-1 text-xs text-[#A3A3A3] leading-relaxed">Three focused business divisions separated cleanly under one accountable supplier.</p>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <IconMapPin className="w-4 h-4 text-cobalt shrink-0" />
              <p className="font-display text-sm sm:text-[15px] font-bold text-white">Verified Base Address</p>
            </div>
            <p className="pl-6 text-xs text-[#A3A3A3] leading-relaxed">Palani Rd, New, Ayakudi East, Tamil Nadu 624613</p>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 bg-cobalt rounded-full shrink-0" aria-hidden="true" />
              <p className="font-display text-sm sm:text-[15px] font-bold text-white">Operating Promise</p>
            </div>
            <p className="pl-4 text-xs text-[#A3A3A3] leading-relaxed">Zero fake certifications or fabricated metrics; honest enquiries routed straight to our team.</p>
          </div>
        </div>
      </section>

      {/* BAND 3: #DBDBDB LEFT GALLERY MOSAIC / RIGHT OPERATIONAL STORY */}
      <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
              <img src="/images/areas/water-cans-depot-row.jpg" alt="20L water cans staged for dispatch" loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
              <img src="/images/areca/areca-plates-size-stack.jpg" alt="Graduated areca palm leaf plates" loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
              <img src="/images/areas/eco-tableware-flatlay.jpg" alt="Eco-friendly tableware and bagasse compartment tray flatlay" loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
              <img src="/images/events/catering-setup-buffet.jpg" alt="Illustrative catering buffet arrangement" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              How Our Business Is Organized
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark leading-tight">
              Built on Clear Coverage Boundaries Across Every Division
            </h2>
            <p className="text-base text-ink-secondaryDark leading-relaxed">
              From our operational corridor on Palani Rd in Ayakudi East (624613), local households, offices, clinics, and marriage mandapams across 25 Palani town wards and surrounding villages count on timely 20L RO + UV cans and 1L, 500ml, and 300ml water bottles.
            </p>
            <p className="text-base text-ink-secondaryDark leading-relaxed">
              Simultaneously, restaurants, cloud kitchens, bakeries, sweet shops, and bulk distributors across India source our wholesale eco-friendly disposables: natural areca palm plates, sugarcane bagasse 3CP/4CP trays, paper bowls, ripple cups, pizza boxes, cake boxes, and wooden cutlery.
            </p>
            <Link
              to="/contact/"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>Connect With Our Team</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* BAND 4: #111111 DARK 3 PILLARS + COMPLETE MATERIAL MATRIX */}
      <section className="py-20 bg-obsidian text-ink-light border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div>
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
                Division Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Three Distinct Supply &amp; Coordination Arms
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-7 bg-obsidian-elevated border border-white/10 rounded-[2px]">
                <span className="font-display text-xl font-extrabold text-cobalt">01 / Water Supply</span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  25 Palani Zones (~10 km)
                </h3>
                <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                  Direct 20L RO + UV water cans alongside sealed 1L, 500ml, and 300ml bottles for homes, retail counters, medical rooms, offices, and function halls around Palani and Ayakudi East.
                </p>
              </div>
              <div className="p-7 bg-obsidian-elevated border border-white/10 rounded-[2px]">
                <span className="font-display text-xl font-extrabold text-cobalt">02 / Eco Packaging</span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Pan-India Wholesale Supply
                </h3>
                <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                  Areca leaf, sugarcane bagasse, biodegradable, paper, cups, food packing, bakery boxes, wooden cutlery, and hygiene disposables quoted in carton volumes across India.
                </p>
              </div>
              <div className="p-7 bg-obsidian-elevated border border-white/10 rounded-[2px]">
                <span className="font-display text-xl font-extrabold text-cobalt">03 / Event Management</span>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  Ceremonies, Decor &amp; DJ
                </h3>
                <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                  Marriage arrangements, receptions, birthdays, housewarmings, catering setup, floral decoration, and DJ party support with coverage confirmed directly per venue.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <div className="max-w-3xl mx-auto text-center space-y-2 mb-8">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
                Material Matrix
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Materials, Formats &amp; Scope at a Glance
              </h2>
            </div>

            <div className="overflow-x-auto bg-obsidian-elevated border border-white/10 rounded-[2px]">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-white/15 bg-obsidian-panel text-xs uppercase tracking-wider text-ink-mutedLight">
                    <th className="py-4 px-5 font-bold">Product Line</th>
                    <th className="py-4 px-5 font-bold">Core Formats</th>
                    <th className="py-4 px-5 font-bold">Ideal Applications</th>
                    <th className="py-4 px-5 font-bold">Distribution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {materialRows.map((row) => (
                    <tr key={row.line} className="hover:bg-white/[0.02]">
                      <td className="py-4 px-5 font-bold text-white">{row.line}</td>
                      <td className="py-4 px-5 text-ink-mutedLight">{row.nature}</td>
                      <td className="py-4 px-5 text-ink-mutedLight">{row.idealFor}</td>
                      <td className="py-4 px-5">
                        <span className="inline-block px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider bg-cobalt/15 border border-cobalt/40 text-cobalt-soft rounded-[2px]">
                          {row.coverage}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5: #DBDBDB UNIFORM CATEGORY PHOTO INDEX + WATER CORRIDOR STRIP */}
      <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          <div>
            <div className="max-w-3xl mx-auto text-center space-y-2 mb-10">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">Visual Index</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
                10 Core Product Lines We Supply
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={cat.route}
                  className="group bg-silver-paper border border-silver-line hover:border-cobalt rounded-[2px] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-silver-surface overflow-hidden border-b border-silver-line">
                    <img
                      src={cat.heroImage}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cobalt">{cat.number}</span>
                    <p className="mt-1 font-display text-sm font-extrabold text-ink-dark group-hover:text-cobalt leading-snug">
                      {cat.name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-silver-line text-center space-y-5">
            <h3 className="font-display text-2xl font-extrabold text-ink-dark">
              Serving {waterServiceAreas.length} Local Palani Water Zones (~10 km) &amp; Nationwide Eco Shipments
            </h3>
            <div className="flex flex-wrap justify-center gap-2 max-w-5xl mx-auto">
              {waterServiceAreas.slice(0, 12).map((a) => (
                <Link
                  key={a.slug}
                  to={a.route}
                  className="px-3 py-1.5 text-xs font-semibold bg-silver-paper border border-silver-line hover:border-cobalt text-ink-dark rounded-[2px]"
                >
                  {a.shortName}
                </Link>
              ))}
              <Link
                to="/service-areas/"
                className="px-3 py-1.5 text-xs font-bold bg-cobalt text-white rounded-[2px]"
              >
                + All 25 Local Areas →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ConversionBand />
    </>
  );
}
