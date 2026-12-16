import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import ConversionBand from '../components/ui/ConversionBand';
import { categories, cateringRequirementsCategory } from '../data/categories';
import { IconArrowRight } from '../components/ui/Icons';

export default function CateringRequirementsPage() {
  return (
    <>
      <SeoHead
        title={cateringRequirementsCategory.seoTitle}
        description={cateringRequirementsCategory.seoDescription}
        canonicalPath={cateringRequirementsCategory.route}
        ogImage={cateringRequirementsCategory.heroImage}
        pageType="CollectionPage"
        schemaData={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
            { '@type': 'ListItem', position: 2, name: 'Products', item: '/products/' },
            { '@type': 'ListItem', position: 3, name: 'Catering & Event Requirements', item: '/catering-event-requirements/' },
          ],
        }}
      />

      <CenteredHero
        bgImage={cateringRequirementsCategory.heroImage}
        bgAlt="Catering buffet chafing dishes and serving station"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products/' },
          { label: 'Catering & Event Requirements' },
        ]}
        eyebrow="Category 11 · Integrated Function Supply"
        titleWhite="Catering &amp; Event"
        titleAccent="Requirements Hub."
        description="A unified planning resource bringing together catering disposables, food-serving hygiene items, marriage function dining kits, venue decoration, and DJ party coordination."
        primaryCta={{ label: 'Discuss Catering & Function Kit', to: '/contact/?type=event' }}
        secondaryCta={{ label: 'Explore 11 Event Services', to: '/event-management/' }}
      />

      {/* #DBDBDB SIX REQUIREMENT ZIG-ZAG CARDS */}
      <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-6">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Six Function Pillars
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
              Coordinated Disposables &amp; Event Execution
            </h2>
          </div>

          {cateringRequirementsCategory.requirements.map((req, idx) => {
            const isReversed = idx % 2 === 1;
            const resolvedCats = (req.linkedCategories || [])
              .map((cid) => categories.find((c) => c.id === cid))
              .filter(Boolean);
            const actionTo =
              req.linkedRoute ||
              `/contact/?type=event&product=${encodeURIComponent(req.title)}`;
            const actionLabel = req.linkedRoute
              ? `Explore ${req.title}`
              : `Enquire About ${req.title}`;

            return (
              <article
                key={req.id}
                className="bg-silver-paper border border-silver-line grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[2px]"
              >
                <div
                  className={`lg:col-span-5 aspect-[16/10] bg-silver-surface overflow-hidden ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={req.image}
                    alt={req.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-cobalt">
                    Requirement 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink-dark">
                    {req.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-ink-secondaryDark leading-relaxed">
                    {req.summary}
                  </p>
                  {resolvedCats.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {resolvedCats.map((cat) => (
                        <Link
                          key={cat.id}
                          to={cat.route}
                          className="px-3 py-1.5 bg-silver-surface border border-silver-line hover:border-cobalt text-xs font-bold text-ink-dark rounded-[2px] transition-colors"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                  <Link
                    to={actionTo}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cobalt hover:text-ink-dark"
                  >
                    <span>{actionLabel}</span>
                    <IconArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* #111111 LINKED CATEGORIES */}
      <section className="py-16 bg-obsidian text-ink-light">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-10">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              Direct Category Links
            </p>
            <h2 className="font-display text-3xl font-extrabold text-white">
              Common Disposable Categories Paired With Catering
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.slice(0, 8).map((cat) => (
              <Link
                key={cat.id}
                to={cat.route}
                className="group bg-obsidian-elevated border border-white/10 hover:border-cobalt overflow-hidden rounded-[2px] flex flex-col"
              >
                <div className="aspect-[16/10] bg-obsidian-panel overflow-hidden border-b border-white/10">
                  <img src={cat.heroImage} alt={cat.name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="p-4 flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-white group-hover:text-cobalt-soft">{cat.name}</span>
                  <IconArrowRight className="w-4 h-4 text-cobalt shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ConversionBand />
    </>
  );
}
