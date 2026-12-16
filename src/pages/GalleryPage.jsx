import React, { useMemo, useState } from 'react';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import ConversionBand from '../components/ui/ConversionBand';
import { galleryCategories, galleryItems } from '../data/galleryData';
import { IconClose } from '../components/ui/Icons';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SeoHead
        title="Product &amp; Event Setup Gallery | SS Water Supply &amp; Eco Products"
        description="Explore categorized product and illustrative setup imagery covering drinking water cans, bottles, areca plates, sugarcane bagasse trays, paperware, food packaging, bakery boxes, cutlery, catering, and events."
        canonicalPath="/gallery/"
        ogImage="/images/areca/areca-plates-size-stack.jpg"
      />

      <CenteredHero
        bgImage="/images/areca/areca-plates-size-stack.jpg"
        bgAlt="Graduated natural areca palm leaf round plates and eco tableware"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        eyebrow="Visual Product &amp; Venue Reference"
        titleWhite="Product &amp; Setup"
        titleAccent="Gallery."
        description="Browse organized photography across our drinking water, areca leaf, sugarcane bagasse, paperware, food packaging, bakery, and illustrative event setups."
        primaryCta={{ label: 'Request Bulk Quote', to: '/contact/?type=bulk' }}
        secondaryCta={{ label: 'Explore Full Catalogue', to: '/products/' }}
        metaNotice="Transparency notice: Items shown are studio-curated and illustrative visuals, editable anytime with on-site photos."
      />

      {/* #1C1C1C CATEGORY FILTER STRIP */}
      <section className="bg-obsidian-elevated border-b border-white/10 py-6">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap justify-center gap-2">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-bold border rounded-[2px] transition-colors ${
                selectedCategory === cat
                  ? 'bg-cobalt text-white border-cobalt'
                  : 'bg-obsidian text-ink-mutedLight border-white/15 hover:border-cobalt'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* #DBDBDB UNIFORM ZERO-GAP 3-COLUMN GALLERY GRID */}
      <section className="py-16 md:py-20 bg-silver-light text-ink-dark">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <figure
                key={item.id}
                className="bg-silver-paper border border-silver-line overflow-hidden group rounded-[2px] flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="block w-full aspect-[4/3] bg-silver-surface overflow-hidden text-left border-b border-silver-line focus-visible:outline-cobalt"
                  aria-label={`Open full view of ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <figcaption className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-cobalt">
                        {item.category}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-ink-mutedDark font-semibold">
                        {item.isBusinessSupplied ? 'Company Photo' : 'Illustrative'}
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-extrabold text-ink-dark">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs text-ink-secondaryDark leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-obsidian/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-obsidian-elevated border border-white/15 max-w-4xl w-full overflow-hidden rounded-[2px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-cobalt-soft font-bold">
                  {lightboxItem.category}
                </p>
                <p className="font-display text-lg font-bold text-white">
                  {lightboxItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="w-9 h-9 border border-white/20 text-white flex items-center justify-center hover:border-cobalt"
                aria-label="Close full image preview"
              >
                <IconClose className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-obsidian max-h-[70vh] overflow-hidden flex items-center justify-center">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-4 border-t border-white/10 text-sm text-ink-mutedLight">
              {lightboxItem.caption}
            </div>
          </div>
        </div>
      )}

      <ConversionBand />
    </>
  );
}
