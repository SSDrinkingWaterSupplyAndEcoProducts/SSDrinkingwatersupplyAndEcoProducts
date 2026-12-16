import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import ProductCard from '../components/ui/ProductCard';
import FaqAccordion from '../components/ui/FaqAccordion';
import ConversionBand from '../components/ui/ConversionBand';
import { categories, getCategoryBySlug } from '../data/categories';
import { categoryGuides } from '../data/categoryGuides';
import { getProductsByCategory } from '../data/products';
import NotFoundPage from './NotFoundPage';
import { IconArrowRight } from '../components/ui/Icons';

const categoryFaqsMap = {
  'drinking-water': [
    {
      q: 'What areas are covered for 20L RO + UV water can and bottle delivery?',
      a: 'Local supply covers Palani, Ayakudi East (624613), and 25 surrounding town wards and villages within an approximate 10 km radius. Browse Service Areas or share your landmark in the Water Supply Enquiry.',
    },
    {
      q: 'Can households and offices request repeat daily water can supply?',
      a: 'Yes. Submit a daily supply enquiry specifying your address around Palani or Ayakudi East and expected weekly can requirement.',
    },
    {
      q: 'Are 300ml and 500ml bottles available for local Palani functions?',
      a: 'Yes. Function halls, family gatherings, and meetings around Palani can combine 300ml or 500ml water bottles with 20L dispenser cans.',
    },
  ],
  'areca-leaf': [
    {
      q: 'Which round plate sizes are stocked in the Areca Leaf range?',
      a: 'We list six graduated diameters (4 inch, 5 inch, 6 inch, 8 inch, 10 inch, and 12 inch) alongside Areca Leaf Bowls.',
    },
    {
      q: 'Do you supply Areca Leaf Plates across India?',
      a: 'Yes. Bulk carton enquiries for areca leaf plates and bowls are accepted from caterers, wholesalers, and hospitality buyers across India.',
    },
  ],
  'sugarcane-bagasse': [
    {
      q: 'What is the difference between 3CP and 4CP sugarcane bagasse plates?',
      a: '3CP plates (9 inch and 10 inch) include three compartments for a main item plus two sides, whereas 4CP plates (11 inch and 12 inch) provide four sections suitable for full thali meals.',
    },
    {
      q: 'Can we order sugarcane bowls and cups together with plates?',
      a: 'Yes. 350ml bowls, sugarcane cups, and sugarcane cups with lids can be bundled into a single bulk quote.',
    },
  ],
};

function getCategoryFaqs(category) {
  if (categoryFaqsMap[category.id]) return categoryFaqsMap[category.id];
  return [
    {
      q: `Are ${category.name} supplied across India?`,
      a: `Yes. Bulk and trade enquiries for ${category.fullName} are accepted from businesses, caterers, and distributors across India.`,
    },
    {
      q: 'How do we receive carton pricing and dispatch details?',
      a: 'Use the Bulk Eco Enquiry route with your selected product names, estimated quantities, and delivery city for a tailored quotation.',
    },
  ];
}

export default function CategoryPage({ explicitSlug = null }) {
  const params = useParams();
  const slug = explicitSlug || params.categorySlug;
  const category = getCategoryBySlug(slug);
  const [bagasseTab, setBagasseTab] = useState('all');

  const products = useMemo(() => {
    if (!category) return [];
    return getProductsByCategory(category.id);
  }, [category]);

  const guide = category ? categoryGuides[category.id] : null;
  const isWater = category?.id === 'drinking-water';
  const isBagasse = category?.id === 'sugarcane-bagasse';

  const filteredBagasse = useMemo(() => {
    if (!isBagasse || bagasseTab === 'all') return products;
    if (bagasseTab === 'flat') return products.filter((p) => !p.id.includes('cp') && !p.id.includes('cup') && !p.id.includes('bowl'));
    if (bagasseTab === 'cp') return products.filter((p) => p.id.includes('cp'));
    return products.filter((p) => p.id.includes('bowl') || p.id.includes('cup'));
  }, [isBagasse, bagasseTab, products]);

  if (!category) return <NotFoundPage />;

  const displayedProducts = isBagasse ? filteredBagasse : products;
  const categoryImages = Array.from(
    new Set([category.heroImage, ...products.flatMap((p) => p.images || [])])
  ).slice(0, 8);

  const faqs = getCategoryFaqs(category);

  return (
    <>
      <SeoHead
        title={category.seoTitle}
        description={category.seoDescription}
        canonicalPath={category.route}
        ogImage={category.heroImage}
        pageType="CollectionPage"
        schemaData={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
              { '@type': 'ListItem', position: 2, name: 'Products', item: '/products/' },
              { '@type': 'ListItem', position: 3, name: category.name, item: category.route },
            ],
          },
          {
            '@type': 'ItemList',
            name: category.fullName,
            numberOfItems: products.length,
            itemListElement: products.map((p, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: p.name,
              url: p.route,
            })),
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ]}
      />

      {/* CENTERED HERO WITH CATEGORY BG */}
      <CenteredHero
        bgImage={category.heroImage}
        bgAlt={category.fullName}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products/' },
          { label: category.name },
        ]}
        eyebrow={`Category ${category.number} · ${category.distributionLabel}`}
        titleWhite={category.fullName}
        titleAccent={isWater ? 'Palani & ~10 km Supply.' : 'All-India Wholesale Range.'}
        description={category.introParagraph}
        primaryCta={{
          label: isWater ? 'Order Water / Daily Supply' : 'Request Bulk Quote',
          to: isWater ? '/contact/?type=water' : '/contact/?type=bulk',
        }}
        secondaryCta={{
          label: isWater ? '25 Palani ~10 km Areas' : 'All-India Shipping Info',
          to: isWater ? '/service-areas/' : '/eco-products-all-india/',
        }}
      />

      {/* #1C1C1C OPEN 4-HIGHLIGHT STRIP */}
      <section className="py-10 md:py-12 bg-obsidian-elevated border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {category.highlights.map((item, idx) => (
            <div key={item} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="font-display text-xs font-extrabold text-cobalt">0{idx + 1}</span>
                <p className="font-display text-xs uppercase tracking-wider font-bold text-white">
                  Key Specification
                </p>
              </div>
              <p className="pl-5 text-xs text-[#A3A3A3] leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* #DBDBDB SIZING & FORMAT COMPARISON TABLE */}
      {guide && (
        <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
            <div className="max-w-3xl mx-auto text-center space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                {guide.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
                {guide.guideTitle}
              </h2>
              <p className="text-base text-ink-secondaryDark leading-relaxed">
                {guide.guideIntro}
              </p>
            </div>

            <div className="bg-silver-paper border border-silver-line overflow-x-auto rounded-[2px]">
              <table className="w-full text-left border-collapse min-w-[660px]">
                <thead>
                  <tr className="border-b border-silver-line bg-silver-surface text-[11px] uppercase tracking-wider text-ink-mutedDark">
                    {guide.comparisonColumns.map((col) => (
                      <th key={col} className="py-3.5 px-5 font-bold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-silver-line text-sm">
                  {guide.comparisonRows.map((row) => (
                    <tr key={row[0]} className="hover:bg-silver-surface/50">
                      <td className="py-4 px-5 font-bold text-ink-dark">{row[0]}</td>
                      <td className="py-4 px-5 text-ink-secondaryDark">{row[1]}</td>
                      <td className="py-4 px-5 text-ink-secondaryDark">{row[2]}</td>
                      <td className="py-4 px-5 font-bold text-cobalt">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* #111111 PRODUCT GRID WITH UNIFORM PROPORTIONS */}
      <section className="py-20 bg-obsidian text-ink-light border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
              {products.length} Catalogued Items
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Complete {category.name} Lineup
            </h2>
            {isBagasse && (
              <div className="flex flex-wrap justify-center gap-2 pt-3">
                {[
                  { id: 'all', label: 'All (11)' },
                  { id: 'flat', label: 'Flat Plates (9"–12")' },
                  { id: 'cp', label: '3CP & 4CP Trays' },
                  { id: 'bowls', label: '350ml Bowls & Cups' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setBagasseTab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-bold border rounded-[2px] ${
                      bagasseTab === tab.id
                        ? 'bg-cobalt text-white border-cobalt'
                        : 'bg-obsidian-elevated text-ink-mutedLight border-white/15'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} theme="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* #DBDBDB PRACTICAL CONSIDERATIONS & UNIFORM GALLERY MOSAIC */}
      <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
          {guide?.considerations && (
            <div>
              <div className="max-w-3xl mx-auto text-center space-y-2 mb-10">
                <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                  Selection Guidance
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-dark">
                  Practical Details Before Ordering {category.name}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {guide.considerations.map((c, idx) => (
                  <div key={c.title} className="bg-silver-paper border border-silver-line p-6 rounded-[2px]">
                    <span className="font-display text-xs font-extrabold text-cobalt">0{idx + 1}</span>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-ink-dark">{c.title}</h3>
                    <p className="mt-2 text-sm text-ink-secondaryDark leading-relaxed">{c.body}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="max-w-3xl mx-auto text-center space-y-2 mb-10">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                Visual Reference Gallery
              </p>
              <h2 className="font-display text-3xl font-extrabold text-ink-dark">
                {category.name} Formats in Service View
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {categoryImages.map((img, i) => (
                <div key={`${img}-${i}`} className="bg-silver-paper border border-silver-line overflow-hidden rounded-[2px] aspect-[4/3]">
                  <img
                    src={img}
                    alt={`${category.name} reference ${i + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* #111111 APPLICATIONS & COMPANION CATEGORIES */}
      <section className="py-16 bg-obsidian text-ink-light border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-extrabold text-white mb-4">
              Common Commercial &amp; Function Applications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {category.applications.map((app) => (
                <div key={app} className="p-4 bg-obsidian-elevated border border-white/10 text-sm font-bold text-white rounded-[2px]">
                  {app}
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl font-extrabold text-white mb-4">
              Explore Companion Categories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories
                .filter((c) => c.id !== category.id)
                .slice(0, 4)
                .map((other) => (
                  <Link
                    key={other.id}
                    to={other.route}
                    className="p-4 bg-obsidian-elevated border border-white/10 hover:border-cobalt flex items-center justify-between gap-2 text-sm font-bold text-white rounded-[2px]"
                  >
                    <span>{other.name}</span>
                    <IconArrowRight className="w-4 h-4 text-cobalt shrink-0" />
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion theme="light" items={faqs} title={`${category.name} FAQs`} />
      <ConversionBand />
    </>
  );
}
