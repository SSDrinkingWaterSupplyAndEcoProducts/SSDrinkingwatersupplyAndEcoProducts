import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import CenteredHero from '../components/ui/CenteredHero';
import ProductCard from '../components/ui/ProductCard';
import ConversionBand from '../components/ui/ConversionBand';
import { categories, cateringRequirementsCategory } from '../data/categories';
import { allProducts } from '../data/products';
import { IconArrowRight, IconGrid, IconList, IconSearch } from '../components/ui/Icons';

export default function ProductsCataloguePage() {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [scopeFilter, setScopeFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) {
      setSearchTerm(qParam);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allProducts.filter((product) => {
      const matchesCat = selectedCategory === 'all' || product.categoryId === selectedCategory;
      const matchesScope = scopeFilter === 'all' || product.distributionScope === scopeFilter;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.categoryName.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        product.applications.some((a) => a.toLowerCase().includes(q));
      return matchesCat && matchesScope && matchesQuery;
    });
  }, [searchTerm, selectedCategory, scopeFilter]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setScopeFilter('all');
  };

  return (
    <>
      <SeoHead
        title="Complete Product Catalogue | Drinking Water &amp; All-India Eco Packaging"
        description="Search and browse 64 drinking water, areca leaf, sugarcane bagasse, biodegradable, paper, beverage cup, food packing, bakery, wooden cutlery, and household disposable products."
        canonicalPath="/products/"
        ogImage="/images/areas/eco-tableware-flatlay.jpg"
        pageType="CollectionPage"
        schemaData={[
          {
            '@type': 'ItemList',
            name: 'SS Water Supply & Eco Products Category Catalogue',
            numberOfItems: categories.length,
            itemListElement: categories.map((cat, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: cat.fullName,
              url: cat.route,
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
              { '@type': 'ListItem', position: 2, name: 'Products Catalogue', item: '/products/' },
            ],
          },
        ]}
      />

      {/* CENTERED HERO OVER ECO TABLEWARE & WATER FLATLAY */}
      <CenteredHero
        bgImage="/images/areas/eco-tableware-flatlay.jpg"
        bgAlt="Eco-friendly tableware flatlay alongside water containers"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products Catalogue' }]}
        eyebrow={`Complete Trade Directory · ${allProducts.length} Catalogued Items`}
        titleWhite="Complete Product Catalogue."
        titleAccent="Built for Fast Filtering."
        description="Browse drinking water cans and bottles dispatched across 25 Palani zones (~10 km) alongside bulk areca leaf, sugarcane bagasse, biodegradable, paper, food, bakery, and cutlery disposables supplied across India."
        primaryCta={{ label: 'Request Bulk Eco Quote', to: '/contact/?type=bulk' }}
        secondaryCta={{ label: 'Order Palani Water Supply', to: '/contact/?type=water' }}
        bottomStrip={[
          { num: '04', title: 'Drinking Water SKUs', subtitle: '20L cans + 1L, 500ml & 300ml bottles', to: '/products/drinking-water/' },
          { num: '17', title: 'Areca & Bagasse', subtitle: '4"–12" plates, 3CP/4CP trays, bowls & cups', to: '/products/areca-leaf/' },
          { num: '22', title: 'Food & Bakery Boxes', subtitle: '650ml meal, chutney, pizza & cake cartons', to: '/products/food-packaging/' },
          { num: '21', title: 'Cups, Paper & Cutlery', subtitle: 'Juice glasses, wooden spoons, tissues & wraps', to: '/products/cutlery-serving/' },
        ]}
      />

      {/* FILTER BAR BAND (#1C1C1C) */}
      <section className="bg-obsidian-elevated text-ink-light border-b border-white/10 py-10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 space-y-5">
          <div className="bg-obsidian border border-white/15 p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center rounded-[2px]">
            <div className="lg:col-span-5 relative">
              <label htmlFor="catalogue-search" className="sr-only">
                Search products
              </label>
              <IconSearch className="w-4 h-4 text-ink-mutedLight absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="catalogue-search"
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by product, size, or application (e.g. 650ml, 3CP, pizza, 20L)"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-obsidian-elevated text-white placeholder:text-ink-mutedLight border border-white/15 focus:border-cobalt focus:outline-none rounded-[2px]"
              />
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="scope-select" className="sr-only">
                Filter by distribution coverage
              </label>
              <select
                id="scope-select"
                value={scopeFilter}
                onChange={(e) => setScopeFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian-elevated text-white border border-white/15 focus:border-cobalt focus:outline-none rounded-[2px]"
              >
                <option value="all">All Distribution Scopes</option>
                <option value="local-palani">Palani Water Supply (~10 km)</option>
                <option value="all-india">All India Eco Supply</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                aria-label="Select category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian-elevated text-white border border-white/15 focus:border-cobalt focus:outline-none rounded-[2px]"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-2">
              <span className="text-xs font-bold text-cobalt-soft lg:hidden">
                {filteredProducts.length} items
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-2 border rounded-[2px] ${
                    viewMode === 'grid'
                      ? 'bg-cobalt text-white border-cobalt'
                      : 'bg-obsidian-elevated text-ink-mutedLight border-white/15'
                  }`}
                  aria-label="Grid view"
                >
                  <IconGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-2 border rounded-[2px] ${
                    viewMode === 'list'
                      ? 'bg-cobalt text-white border-cobalt'
                      : 'bg-obsidian-elevated text-ink-mutedLight border-white/15'
                  }`}
                  aria-label="Compact specification view"
                >
                  <IconList className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border rounded-[2px] transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-cobalt text-white border-cobalt'
                    : 'bg-obsidian text-ink-mutedLight border-white/15 hover:border-cobalt'
                }`}
              >
                All ({allProducts.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-xs font-bold uppercase tracking-wider border rounded-[2px] transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-cobalt text-white border-cobalt'
                      : 'bg-obsidian text-ink-mutedLight border-white/15 hover:border-cobalt'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <p className="text-xs uppercase tracking-wider text-cobalt-soft font-bold hidden lg:block">
              Showing {filteredProducts.length} / {allProducts.length}
            </p>
          </div>
        </div>
      </section>

      {/* UNIFORM SILVER-GRAY CATALOGUE RESULTS GRID */}
      <section className="py-16 md:py-20 bg-silver-light text-ink-dark border-b border-silver-line">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          {filteredProducts.length === 0 ? (
            <div className="max-w-lg mx-auto text-center p-10 bg-silver-paper border border-silver-line rounded-[2px] space-y-4">
              <h2 className="font-display text-2xl font-extrabold text-ink-dark">
                No Matching Products Found
              </h2>
              <p className="text-sm text-ink-secondaryDark">
                Clear filters or try another term like &ldquo;areca&rdquo;, &ldquo;3CP&rdquo;, &ldquo;650ml&rdquo;, &ldquo;pizza&rdquo;, or &ldquo;20L&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-cobalt text-white text-xs font-bold uppercase tracking-wider rounded-[2px]"
              >
                Reset Catalogue Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} theme="light" />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-silver-paper border border-silver-line p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[2px]"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-16 h-16 object-cover bg-silver-surface border border-silver-line shrink-0 rounded-[2px]"
                    />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-cobalt">
                        {product.categoryName} · {product.distributionScope === 'local-palani' ? 'Palani ~10 km' : 'All India'}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-ink-dark">
                        <Link to={product.route} className="hover:text-cobalt">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-xs text-ink-secondaryDark line-clamp-1">{product.shortDescription}</p>
                    </div>
                  </div>
                  <Link
                    to={product.route}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt hover:text-ink-dark shrink-0"
                  >
                    <span>View Specs</span>
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          )}

          {/* Dedicated Catering & Function Strip */}
          <div className="mt-16 bg-silver-paper border border-silver-line rounded-[2px] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-silver-surface overflow-hidden">
              <img
                src={cateringRequirementsCategory.heroImage}
                alt={cateringRequirementsCategory.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-cobalt">
                11 / Combined Function &amp; Bulk Ordering
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink-dark">
                Planning Catering Disposables &amp; Event Requirements Together?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-secondaryDark leading-relaxed">
                Explore our Catering &amp; Event Requirements hub to combine dining plates, glasses, tissues, marriage function kits, decor, and DJ coordination in one enquiry.
              </p>
              <Link
                to="/catering-event-requirements/"
                className="mt-5 inline-flex items-center gap-2 px-5 py-3 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] self-start transition-colors"
              >
                <span>Open Catering &amp; Event Hub</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ConversionBand />
    </>
  );
}
