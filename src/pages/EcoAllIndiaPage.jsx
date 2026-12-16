import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import FaqAccordion from '../components/ui/FaqAccordion';
import ConversionBand from '../components/ui/ConversionBand';
import { categories } from '../data/categories';
import { serviceAreasConfig } from '../data/serviceAreas';
import { IconArrowRight } from '../components/ui/Icons';

const allIndiaFaqs = [
  {
    q: 'Which product categories are supplied across India?',
    a: 'All eco-friendly tableware and packaging categories are available for All-India supply: Areca Leaf Plates & Bowls, Sugarcane Bagasse Products, Biodegradable Plates, Paper Plates & Bowls, Cups & Glasses, Food Packing Containers, Bakery Products, Cutlery & Serving, and Packing & Household Disposables.',
  },
  {
    q: 'Do you offer free pan-India shipping or fixed delivery timelines?',
    a: 'Shipping arrangements, transport modes, and estimated dispatch schedules depend on order quantity, carton volume, and destination city. All shipping details are shared clearly in your bulk quotation.',
  },
  {
    q: 'Can restaurants, bakeries, and caterers mix multiple categories in one bulk enquiry?',
    a: 'Yes. Many food businesses combine plates, bowls, 650ml meal boxes, chutney cups, bakery boxes, tissues, and wooden cutlery into one bulk request.',
  },
];

export default function EcoAllIndiaPage() {
  const ecoCategories = categories.filter((c) => c.distributionScope === 'all-india');
  const { shippingEditableFields } = serviceAreasConfig.ecoProductsAllIndia;

  return (
    <>
      <SeoHead
        title="Eco-Friendly Products All India Supply | Wholesale Tableware &amp; Packaging"
        description="Pan-India bulk supply from Ayakudi East, Tamil Nadu 624613 for areca leaf plates, sugarcane bagasse trays, biodegradable plates, paper products, beverage cups, food packing containers, bakery boxes, and wooden cutlery."
        canonicalPath="/eco-products-all-india/"
        ogImage="/images/areas/eco-tableware-flatlay.jpg"
        pageType="CollectionPage"
        schemaData={[
          {
            '@type': 'Service',
            name: 'All-India Eco-Friendly Food-Service Packaging Bulk Supply',
            areaServed: { '@type': 'Country', name: 'India' },
            serviceType: 'Wholesale Compostable Plates, Meal Boxes, Cups & Cutlery',
          },
          {
            '@type': 'FAQPage',
            mainEntity: allIndiaFaqs.map((f) => ({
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
              { '@type': 'ListItem', position: 3, name: 'All-India Eco Supply', item: '/eco-products-all-india/' },
            ],
          },
        ]}
      />

      <CenteredHero
        bgImage="/images/areas/eco-tableware-flatlay.jpg"
        bgAlt="Assortment of areca leaf plates, bagasse trays, paper bowls, and kraft boxes for All India supply"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Service Areas', to: '/service-areas/' },
          { label: 'Eco Products All India Supply' },
        ]}
        eyebrow="Pan-India Trade &amp; Wholesale Dispatch · PIN 624613"
        titleWhite="Eco-Friendly Products."
        titleAccent="Supplied Across India."
        description={serviceAreasConfig.ecoProductsAllIndia.summary}
        primaryCta={{ label: 'Request Bulk Quote', to: '/contact/?type=bulk' }}
        secondaryCta={{ label: 'Browse All 60+ Eco SKUs', to: '/products/' }}
      />

      <section className="py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Wholesale Quotation Workflow
            </p>
            <h2 className="font-display text-3xl font-extrabold text-ink-dark">
              Bulk Enquiry &amp; Dispatch Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-silver-paper border border-silver-line p-5 rounded-[2px]">
                <span className="text-xs font-bold text-cobalt">01. SELECT ITEMS</span>
                <p className="mt-2 text-sm text-ink-secondaryDark">
                  Pick exact categories, plate diameters, box sizes, or cup types from our catalogue.
                </p>
              </div>
              <div className="bg-silver-paper border border-silver-line p-5 rounded-[2px]">
                <span className="text-xs font-bold text-cobalt">02. SHARE VOLUME</span>
                <p className="mt-2 text-sm text-ink-secondaryDark">
                  Specify approximate carton quantities, single or recurring requirement, and destination city.
                </p>
              </div>
              <div className="bg-silver-paper border border-silver-line p-5 rounded-[2px]">
                <span className="text-xs font-bold text-cobalt">03. QUOTE &amp; DISPATCH</span>
                <p className="mt-2 text-sm text-ink-secondaryDark">
                  Receive direct pricing and suitable parcel or transport dispatch details.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-silver-paper border border-silver-line p-6 space-y-3 rounded-[2px]">
            <h3 className="font-display text-xl font-extrabold text-ink-dark">
              Shipping &amp; Dispatch Details
            </h3>
            <div className="divide-y divide-silver-line text-sm">
              <div className="py-2.5">
                <span className="block text-xs text-ink-mutedDark uppercase font-bold">Dispatch Hub</span>
                <span className="font-semibold text-ink-dark">{shippingEditableFields.dispatchLocation}</span>
              </div>
              <div className="py-2.5">
                <span className="block text-xs text-ink-mutedDark uppercase font-bold">Transport Options</span>
                <span className="font-semibold text-ink-dark">{shippingEditableFields.transportModes}</span>
              </div>
              <div className="py-2.5">
                <span className="block text-xs text-ink-mutedDark uppercase font-bold">Order Volume</span>
                <span className="font-semibold text-ink-dark">{shippingEditableFields.minimumOrderNotes}</span>
              </div>
              <div className="pt-2.5">
                <span className="block text-xs text-ink-mutedDark uppercase font-bold">Lead Time</span>
                <span className="font-semibold text-ink-dark">{shippingEditableFields.leadTimeNotes}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-obsidian text-ink-light border-b border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center space-y-2 mb-12">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold">Wholesale Catalog</p>
            <h2 className="font-display text-3xl font-extrabold text-white">
              Nine Eco &amp; Food-Service Categories Supplied Pan-India
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecoCategories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.route}
                className="group bg-obsidian-elevated border border-white/10 hover:border-cobalt overflow-hidden flex flex-col justify-between transition-colors rounded-[2px]"
              >
                <div>
                  <div className="aspect-[16/10] bg-obsidian-panel overflow-hidden border-b border-white/10">
                    <img src={cat.heroImage} alt={cat.fullName} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-cobalt-soft">
                      {cat.number} / All India Supply
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-white group-hover:text-cobalt-soft">
                      {cat.fullName}
                    </h3>
                    <p className="mt-2 text-sm text-ink-mutedLight">{cat.shortDescription}</p>
                  </div>
                </div>
                <span className="px-6 pb-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt-soft">
                  <span>View Products</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion theme="light" items={allIndiaFaqs} title="All-India Eco Supply FAQs" />
      <ConversionBand />
    </>
  );
}
