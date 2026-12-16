import React from 'react';
import { Link } from 'react-router-dom';
import { IconArrowRight } from './Icons';

export default function ProductCard({ product, compact = false, theme = 'dark' }) {
  const mainImage = product.images?.[0] || '/images/water/water-hero-cans-bottles.jpg';
  const isLocalWater = product.distributionScope === 'local-palani';
  const isDark = theme === 'dark';

  return (
    <article
      className={`group flex flex-col justify-between border transition-colors rounded-[2px] ${
        isDark
          ? 'bg-obsidian-elevated border-white/10 hover:border-cobalt'
          : 'bg-silver-paper border-silver-line hover:border-cobalt'
      }`}
    >
      <div>
        <Link
          to={product.route}
          className={`block overflow-hidden aspect-[4/3] ${
            isDark ? 'bg-obsidian-panel border-b border-white/10' : 'bg-silver-surface border-b border-silver-line'
          }`}
        >
          <img
            src={mainImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span
              className={`text-[10px] uppercase tracking-[0.12em] font-bold ${
                isDark ? 'text-cobalt-soft' : 'text-cobalt'
              }`}
            >
              {product.categoryName}
            </span>
            <span
              className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 border rounded-[2px] ${
                isLocalWater
                  ? 'border-cobalt/50 text-cobalt-soft bg-cobalt/15'
                  : isDark
                  ? 'border-white/15 text-ink-mutedLight bg-obsidian-panel'
                  : 'border-silver-line text-ink-secondaryDark bg-silver-surface'
              }`}
            >
              {isLocalWater ? 'Palani ~10 km' : 'All India'}
            </span>
          </div>
          <h3
            className={`font-display text-lg font-bold leading-snug ${
              isDark ? 'text-white' : 'text-ink-dark'
            }`}
          >
            <Link
              to={product.route}
              className={isDark ? 'hover:text-cobalt-soft transition-colors' : 'hover:text-cobalt transition-colors'}
            >
              {product.name}
            </Link>
          </h3>
          {!compact && (
            <p
              className={`mt-2 text-sm leading-relaxed line-clamp-3 ${
                isDark ? 'text-ink-mutedLight' : 'text-ink-secondaryDark'
              }`}
            >
              {product.shortDescription}
            </p>
          )}
        </div>
      </div>

      <div
        className={`px-5 pb-5 pt-3 border-t flex items-center justify-between gap-3 ${
          isDark ? 'border-white/10' : 'border-silver-line'
        }`}
      >
        <span className={`text-xs font-medium ${isDark ? 'text-ink-mutedLight' : 'text-ink-mutedDark'}`}>
          Enquire for Pricing
        </span>
        <Link
          to={product.route}
          className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${
            isDark ? 'text-cobalt-soft hover:text-white' : 'text-cobalt hover:text-ink-dark'
          }`}
        >
          <span>View Product</span>
          <IconArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
