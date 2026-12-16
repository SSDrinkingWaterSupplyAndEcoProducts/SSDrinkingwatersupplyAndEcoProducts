import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import FaqAccordion from '../components/ui/FaqAccordion';
import ConversionBand from '../components/ui/ConversionBand';
import { eventServices } from '../data/eventServices';
import { serviceAreasConfig } from '../data/serviceAreas';
import { IconArrowRight } from '../components/ui/Icons';

const eventFaqs = [
  {
    q: 'Which regions are covered for event management services?',
    a: 'Event management coverage is editable and confirmed directly based on your venue location, event dates, and scope of requirements. We do not publish an unverified city list.',
  },
  {
    q: 'Can we book event arrangements together with catering disposables and bottled water?',
    a: 'Yes. Many hosts combine marriage or reception planning with areca leaf plates, sugarcane bagasse trays, paper bowls, and packaged water bottles (with local water available across 25 Palani ~10 km areas).',
  },
  {
    q: 'Are the event photographs on this site from past client events?',
    a: 'No. Because verified client event photographs have not yet been supplied by the business, all event imagery on the website is clearly labeled as illustrative.',
  },
];

export default function EventManagementPage() {
  return (
    <>
      <SeoHead
        title="Event Management &amp; Function Requirements | SS Water Supply &amp; Eco Products"
        description="Event management and function arrangements including marriage functions, wedding receptions, birthdays, kids parties, housewarmings, catering, decorations, corporate events, DJ parties, and dance shows."
        canonicalPath="/event-management/"
        ogImage="/images/events/reception-stage-decor.jpg"
        pageType="CollectionPage"
        schemaData={[
          {
            '@type': 'ItemList',
            name: 'Event Management & Celebration Services',
            numberOfItems: eventServices.length,
            itemListElement: eventServices.map((ev, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: ev.name,
              url: ev.route,
            })),
          },
          {
            '@type': 'FAQPage',
            mainEntity: eventFaqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
              { '@type': 'ListItem', position: 2, name: 'Event Management', item: '/event-management/' },
            ],
          },
        ]}
      />

      <CenteredHero
        bgImage="/images/events/reception-stage-decor.jpg"
        bgAlt="Illustrative reception stage decoration and celebration lighting"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Event Management' }]}
        eyebrow={`${serviceAreasConfig.eventManagement.coverageLabel} · Dedicated Coordination Desk`}
        titleWhite="Celebrations, Catering &amp;"
        titleAccent="Event Arrangements."
        description="Separate from trade product wholesaling, we coordinate function requirements spanning traditional weddings, receptions, milestone birthdays, housewarmings, corporate events, stage decor, and DJ entertainment."
        primaryCta={{ label: 'Discuss Your Event', to: '/contact/?type=event' }}
        secondaryCta={{ label: 'Catering & Disposable Kits', to: '/catering-event-requirements/' }}
        metaNotice="Note: Event photography across this section is illustrative pending verified event photos."
        bottomStrip={[
          { num: '01', title: 'Weddings & Receptions', subtitle: 'Mandap decor, dining & water coordination', to: '/event-management/marriage-functions/' },
          { num: '02', title: 'Birthdays & Housewarming', subtitle: 'Home decor, kids parties & buffet kits', to: '/event-management/birthday-parties/' },
          { num: '03', title: 'Corporate & Catering', subtitle: 'Seminar stages & bulk serviceware', to: '/event-management/corporate-events/' },
          { num: '04', title: 'DJ & Dance Shows', subtitle: 'Sound rigs, trusses & event lighting', to: '/event-management/dj-parties/' },
        ]}
      />

      {/* #DBDBDB ILLUSTRATIVE SHOWCASE SPLIT + 4 PLANNING STEPS */}
      <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img src="/images/events/wedding-dining-arrangement.jpg" alt="Illustrative wedding dining table setup" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img src="/images/events/catering-setup-buffet.jpg" alt="Illustrative catering buffet line" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img src="/images/events/new-home-warming-setup.jpg" alt="Illustrative griha pravesh decoration" loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                <img src="/images/events/dj-party-lighting-setup.jpg" alt="Illustrative DJ party stage lighting" loading="lazy" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                Single Enquiry Coordination
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark leading-tight">
                Aligning Venue Setup With Clean Dining Supply
              </h2>
              <p className="text-base text-ink-secondaryDark leading-relaxed">
                Coordinating stage backdrops, buffet serving lines, table disposables, and drinking water separately often causes avoidable delays on function mornings. Our separate Event Enquiry workflow brings all requirements into one structured discussion.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  { n: '01', t: 'Venue & Date Check', d: 'Share date, hall/home venue, and guest estimate.' },
                  { n: '02', t: 'Scope Alignment', d: 'Pick wedding, reception, decor, catering, or DJ needs.' },
                  { n: '03', t: 'Disposable Kit Pairing', d: 'Match areca/bagasse plates, cups, and local bottles.' },
                  { n: '04', t: 'Direct Consultation', d: 'Confirm plan and quotation directly with our desk.' },
                ].map((s) => (
                  <div key={s.n} className="bg-silver-paper border border-silver-line p-4 rounded-[2px]">
                    <span className="font-display text-sm font-extrabold text-cobalt">{s.n} · {s.t}</span>
                    <p className="mt-1 text-xs text-ink-secondaryDark leading-relaxed">{s.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* #111111 DARK 11 EVENT SERVICES DIRECTORY (UNIFORM 3-COL GRID) */}
      <section className="py-20 bg-obsidian text-ink-light border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              11 Specialized Offerings
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Event Services &amp; Function Types
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventServices.map((service) => (
              <article
                key={service.id}
                className="group bg-obsidian-elevated border border-white/10 hover:border-cobalt flex flex-col justify-between transition-colors rounded-[2px]"
              >
                <div>
                  <Link to={service.route} className="block aspect-[16/10] bg-obsidian-panel overflow-hidden border-b border-white/10">
                    <img
                      src={service.heroImage}
                      alt={`${service.name} illustrative scene`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </Link>
                  <div className="p-6">
                    <span className="text-[11px] uppercase tracking-[0.11em] font-bold text-cobalt-soft">
                      {service.categoryLabel}
                    </span>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                      <Link to={service.route} className="hover:text-cobalt-soft transition-colors">
                        {service.name}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm text-ink-mutedLight leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-ink-mutedLight">Illustrative Visual</span>
                  <Link
                    to={service.route}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white"
                  >
                    <span>View Service</span>
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion theme="light" items={eventFaqs} title="Event Management Questions" />
      <ConversionBand />
    </>
  );
}
