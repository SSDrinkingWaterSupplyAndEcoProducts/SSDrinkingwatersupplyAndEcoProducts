import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import ProductCard from '../components/ui/ProductCard';
import FaqAccordion from '../components/ui/FaqAccordion';
import ConversionBand from '../components/ui/ConversionBand';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { categoryGuides } from '../data/categoryGuides';
import NotFoundPage from './NotFoundPage';
import { IconArrowRight } from '../components/ui/Icons';

export default function ProductDetailPage() {
  const { categorySlug, productSlug } = useParams();
  const product = getProductBySlug(categorySlug, productSlug);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedVariantIdx(0);
  }, [categorySlug, productSlug]);

  if (!product) return <NotFoundPage />;

  const images = product.images?.length ? product.images : ['/images/water/water-hero-cans-bottles.jpg'];
  const activeImage = images[selectedImageIdx] || images[0];
  const relatedProducts = getRelatedProducts(product);
  const categoryGuide = categoryGuides[product.categoryId];
  const isWater = product.distributionScope === 'local-palani';
  const enquiryTarget = `/contact/?type=${isWater ? 'water' : 'bulk'}&product=${encodeURIComponent(product.name)}`;

  const productSchemas = [
    {
      '@type': 'Product',
      name: product.name,
      category: product.categoryName,
      description: product.detailedDescription,
      image: images[0],
      brand: {
        '@type': 'Brand',
        name: 'SS Water Supply & Eco Products',
      },
      additionalProperty: [
        {
          '@type': 'PropertyValue',
          name: 'Supply Coverage',
          value: isWater
            ? 'Palani & 25 surrounding ~10 km areas (Ayakudi East PIN 624613)'
            : 'All India Wholesale Supply',
        },
        ...(product.variants?.length
          ? [
              {
                '@type': 'PropertyValue',
                name: 'Available Formats',
                value: product.variants.join(', '),
              },
            ]
          : []),
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
        { '@type': 'ListItem', position: 2, name: 'Products', item: '/products/' },
        { '@type': 'ListItem', position: 3, name: product.categoryName, item: `/products/${product.categoryId}/` },
        { '@type': 'ListItem', position: 4, name: product.name, item: product.route },
      ],
    },
    ...(product.faqs?.length
      ? [
          {
            '@type': 'FAQPage',
            mainEntity: product.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <SeoHead
        title={product.seoTitle || `${product.name} | ${product.categoryName}`}
        description={product.seoDescription || product.shortDescription}
        canonicalPath={product.route}
        ogImage={images[0]}
        pageType="ItemPage"
        schemaData={productSchemas}
      />

      {/* CENTERED HERO OVER PRODUCT BACKGROUND PHOTO */}
      <CenteredHero
        bgImage={images[0]}
        bgAlt={product.name}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products/' },
          { label: product.categoryName, to: `/products/${product.categoryId}/` },
          { label: product.name },
        ]}
        eyebrow={`${product.categoryName} · ${product.distributionLabel}`}
        titleWhite={product.name}
        titleAccent={isWater ? 'Palani ~10 km Local Supply.' : 'Pan-India Wholesale Supply.'}
        description={product.shortDescription}
        primaryCta={{
          label: product.enquiryCta || 'Enquire About This Product',
          to: enquiryTarget,
        }}
        secondaryCta={{
          label: isWater ? 'See All 25 Local Water Areas' : 'View All-India Shipping Process',
          to: isWater ? '/service-areas/' : '/eco-products-all-india/',
        }}
      />

      {/* #DBDBDB GALLERY + VARIANT & SPEC PANEL */}
      <section className="py-16 md:py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] bg-silver-paper border border-silver-line overflow-hidden rounded-[2px]">
              <img
                src={activeImage}
                alt={`${product.name} primary product view`}
                className="w-full h-full object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`aspect-[4/3] bg-silver-paper border overflow-hidden rounded-[2px] transition-colors ${
                      idx === selectedImageIdx
                        ? 'border-cobalt ring-2 ring-cobalt'
                        : 'border-silver-line hover:border-cobalt'
                    }`}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28 bg-obsidian text-ink-light border border-white/15 p-6 sm:p-8 space-y-6 rounded-[2px]">
            <div>
              <span className="text-xs uppercase tracking-[0.12em] font-bold text-cobalt-soft">
                Specification Summary
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
                {product.name}
              </h2>
              <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                {product.detailedDescription}
              </p>
            </div>

            {product.variants?.length > 0 && (
              <div className="pt-4 border-t border-white/10">
                <p className="text-xs uppercase tracking-[0.12em] font-bold text-ink-mutedLight mb-2.5">
                  Available Format / Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant, idx) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-3.5 py-2 text-xs font-bold border rounded-[2px] transition-colors ${
                        selectedVariantIdx === idx
                          ? 'bg-cobalt text-white border-cobalt'
                          : 'bg-obsidian-elevated text-white/85 border-white/15 hover:border-cobalt'
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-white/10 space-y-2.5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-ink-mutedLight">Pricing</span>
                <span className="font-bold text-white">
                  {isWater ? 'Enquire for Local Pricing' : 'Request a Bulk Quote'}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-ink-mutedLight">Supply Area</span>
                <span className="font-bold text-cobalt-soft text-right">
                  {isWater ? '25 Palani Areas (~10 km)' : 'All India Supply'}
                </span>
              </div>
              {product.isEditableGroup && (
                <p className="text-xs text-ink-mutedLight bg-obsidian-elevated p-3 border border-white/10">
                  This is an editable serving group. Exact variants and utensil items are confirmed directly when you submit your checklist.
                </p>
              )}
            </div>

            <div className="pt-2 space-y-3">
              <Link
                to={enquiryTarget}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
              >
                <span>{product.enquiryCta || 'Enquire About This Product'}</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={isWater ? '/service-areas/' : '/eco-products-all-india/'}
                className="w-full inline-flex items-center justify-center px-6 py-3 border border-white/25 bg-obsidian-elevated hover:border-cobalt text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
              >
                {isWater ? 'Browse 25 Palani ~10 km Routes' : 'View All-India Shipping Process'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* #111111 ORDERING STEPS & PRACTICAL APPLICATIONS */}
      <section className="py-16 md:py-20 bg-obsidian text-ink-light border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-obsidian-elevated border border-white/10 p-7 rounded-[2px]">
              <p className="text-xs uppercase tracking-[0.12em] font-bold text-cobalt-soft mb-3">
                Typical Commercial &amp; Function Applications
              </p>
              <ul className="space-y-3 text-sm text-white divide-y divide-white/10">
                {product.applications.map((app) => (
                  <li key={app} className="pt-3 first:pt-0 font-medium">
                    {app}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-obsidian-elevated border border-white/10 p-7 rounded-[2px] flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] font-bold text-cobalt-soft mb-2">
                  Who Typically Enquires
                </p>
                <p className="text-base text-white leading-relaxed">
                  {product.whoNeedsThis}
                </p>
              </div>
              <div className="p-4 bg-obsidian border border-white/10 text-xs text-ink-mutedLight leading-relaxed">
                {isWater
                  ? 'Dispatched locally from Palani Rd, New, Ayakudi East, Tamil Nadu 624613 across 25 Palani & ~10 km service areas.'
                  : 'Available for pan-India bulk quotation from our Ayakudi East dispatch office alongside companion categories.'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(isWater
              ? [
                  {
                    step: '01',
                    title: 'Share Locality & Format',
                    body: 'Tell us whether you need 20L RO + UV cans or 1L / 500ml / 300ml bottles and your Palani or Ayakudi East address.',
                  },
                  {
                    step: '02',
                    title: 'Confirm Daily or Event Schedule',
                    body: 'Discuss whether this is an ongoing household/office refill route or a single function requirement.',
                  },
                  {
                    step: '03',
                    title: 'Local Dispatch Confirmation',
                    body: 'Our team confirms route availability within the ~10 km local radius directly.',
                  },
                ]
              : [
                  {
                    step: '01',
                    title: 'Confirm Product & Variants',
                    body: 'Note exact sizes, compartment counts, or companion items (such as matching lids, spoons, or carry bags).',
                  },
                  {
                    step: '02',
                    title: 'Specify Estimated Volume',
                    body: 'Share approximate order volume and whether this is a one-time event pack or monthly restaurant restock.',
                  },
                  {
                    step: '03',
                    title: 'Include Destination City',
                    body: 'Provide your city and state in India so suitable transport or parcel logistics can be included in your quote.',
                  },
                ]
            ).map((s) => (
              <div key={s.step} className="bg-obsidian-elevated border border-white/10 p-6 rounded-[2px]">
                <span className="font-display text-sm font-extrabold text-cobalt">STEP {s.step}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-mutedLight leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #DBDBDB CATEGORY COMPARISON REFERENCE */}
      {categoryGuide && (
        <section className="py-16 bg-silver-light text-ink-dark border-b border-silver-line">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center space-y-2 mb-8">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
                Category Comparison
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink-dark">
                {categoryGuide.guideTitle}
              </h2>
              <Link
                to={`/products/${product.categoryId}/`}
                className="inline-block text-xs font-bold uppercase tracking-wider text-cobalt hover:text-ink-dark"
              >
                Compare All {product.categoryName} →
              </Link>
            </div>
            <div className="bg-silver-paper border border-silver-line overflow-x-auto rounded-[2px]">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-silver-line bg-silver-surface text-[11px] uppercase tracking-wider text-ink-mutedDark">
                    {categoryGuide.comparisonColumns.map((col) => (
                      <th key={col} className="py-3 px-4 font-bold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-silver-line text-sm">
                  {categoryGuide.comparisonRows.map((row) => (
                    <tr key={row[0]}>
                      <td className="py-3.5 px-4 font-bold text-ink-dark">{row[0]}</td>
                      <td className="py-3.5 px-4 text-ink-secondaryDark">{row[1]}</td>
                      <td className="py-3.5 px-4 text-ink-secondaryDark">{row[2]}</td>
                      <td className="py-3.5 px-4 font-bold text-cobalt">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* #111111 RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-obsidian text-ink-light border-b border-white/10">
          <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-3xl mx-auto text-center space-y-2 mb-10">
              <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">
                Companion Items
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Related Products
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} theme="dark" />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqAccordion
        theme="light"
        items={product.faqs || []}
        title={`${product.name} Questions`}
      />

      <ConversionBand />
    </>
  );
}
