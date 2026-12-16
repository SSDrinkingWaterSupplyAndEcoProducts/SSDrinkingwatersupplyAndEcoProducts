import React from 'react';
import { Link, useParams } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import FaqAccordion from '../components/ui/FaqAccordion';
import ConversionBand from '../components/ui/ConversionBand';
import { eventServices, getEventServiceBySlug } from '../data/eventServices';
import NotFoundPage from './NotFoundPage';
import { IconArrowRight } from '../components/ui/Icons';

export default function EventServiceDetailPage() {
  const { eventSlug } = useParams();
  const service = getEventServiceBySlug(eventSlug);

  if (!service) return <NotFoundPage />;

  return (
    <>
      <SeoHead
        title={`${service.name} | Event Management | SS Water Supply & Eco Products`}
        description={service.shortDescription}
        canonicalPath={service.route}
        ogImage={service.heroImage}
        schemaData={[
          {
            '@type': 'Service',
            name: service.name,
            serviceType: service.categoryLabel,
            description: service.detailedDescription,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
              { '@type': 'ListItem', position: 2, name: 'Event Management', item: '/event-management/' },
              { '@type': 'ListItem', position: 3, name: service.name, item: service.route },
            ],
          },
          ...(service.faqs?.length
            ? [
                {
                  '@type': 'FAQPage',
                  mainEntity: service.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                  })),
                },
              ]
            : []),
        ]}
      />

      <CenteredHero
        bgImage={service.heroImage}
        bgAlt={`${service.name} illustrative background`}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Event Management', to: '/event-management/' },
          { label: service.name },
        ]}
        eyebrow={service.categoryLabel}
        titleWhite={service.name}
        titleAccent="Structured Coordination."
        description={service.detailedDescription}
        primaryCta={{
          label: 'Request Event Information',
          to: `/contact/?type=event&product=${encodeURIComponent(service.name)}`,
        }}
        secondaryCta={{
          label: 'Explore All Event Services',
          to: '/event-management/',
        }}
        metaNotice="Illustrative setup imagery shown. Venue availability and location are confirmed directly on enquiry."
      />

      {/* #DBDBDB COORDINATION SCOPE & GALLERY */}
      <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold mb-2">
              Coordination Scope
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-dark mb-5">
              What Can Be Included in Your {service.name} Enquiry
            </h2>
            <div className="space-y-3">
              {service.scopeItems.map((item, idx) => (
                <div key={item} className="p-4 bg-silver-paper border border-silver-line flex gap-3 rounded-[2px]">
                  <span className="text-xs font-extrabold text-cobalt mt-0.5">0{idx + 1}</span>
                  <p className="text-sm text-ink-dark leading-relaxed font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Illustrative Visual Reference
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.galleryImages.map((img, i) => (
                <div key={img} className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
                  <img
                    src={img}
                    alt={`${service.name} illustrative scene ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* #111111 EXPLORE OTHER SERVICES */}
      <section className="py-16 bg-obsidian text-ink-light border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-8">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">Full Events Index</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Other Event Management Services
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {eventServices
              .filter((e) => e.id !== service.id)
              .map((other) => (
                <Link
                  key={other.id}
                  to={other.route}
                  className="p-4 bg-obsidian-elevated border border-white/10 hover:border-cobalt flex items-center justify-between gap-2 text-xs font-bold text-white rounded-[2px]"
                >
                  <span>{other.name}</span>
                  <IconArrowRight className="w-3.5 h-3.5 text-cobalt shrink-0" />
                </Link>
              ))}
          </div>
        </div>
      </section>

      <FaqAccordion theme="light" items={service.faqs || []} title={`${service.name} FAQs`} />
      <ConversionBand />
    </>
  );
}
