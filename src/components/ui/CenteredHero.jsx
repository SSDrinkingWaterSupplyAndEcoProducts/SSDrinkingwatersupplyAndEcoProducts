import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from './Breadcrumbs';
import { HeroStagger } from './MotionPrimitives';
import { IconArrowRight } from './Icons';

/**
 * Full-bleed FloodMasters-style centered hero section with directional dark scrim
 * over a page-specific landscape or local landmark background photograph.
 */
export default function CenteredHero({
  bgImage,
  bgAlt,
  breadcrumbs = [],
  eyebrow,
  titleWhite,
  titleAccent,
  description,
  primaryCta,
  secondaryCta,
  metaNotice,
  bottomStrip = null,
}) {
  return (
    <section className="relative bg-obsidian text-white overflow-hidden border-b border-white/10">
      <div className="absolute inset-0">
        <img
          src={bgImage}
          alt={bgAlt || titleWhite}
          className="w-full h-full object-cover object-center opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(17,17,17,0.72) 0%, rgba(17,17,17,0.92) 70%, rgba(17,17,17,0.98) 100%)',
          }}
        />
      </div>

      <div className="relative max-w-editorial mx-auto px-4 sm:px-8 lg:px-12 pt-10 pb-12 sm:pt-14 sm:pb-16">
        {breadcrumbs.length > 0 && (
          <div className="flex justify-center mb-5 text-center">
            <Breadcrumbs variant="light" items={breadcrumbs} />
          </div>
        )}

        <HeroStagger className="max-w-3xl mx-auto text-center space-y-5">
          {eyebrow && (
            <div data-hero-reveal className="flex justify-center">
              <span className="inline-flex items-center justify-center gap-2 px-3 py-1.5 bg-cobalt/15 border border-cobalt/45 text-cobalt-soft text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] rounded-[2px] max-w-full">
                <span className="w-1.5 h-1.5 bg-cobalt rounded-full shrink-0 hidden sm:inline-block" aria-hidden="true" />
                <span className="leading-snug">{eyebrow}</span>
              </span>
            </div>
          )}

          <h1
            data-hero-reveal
            className="font-display text-3xl sm:text-5xl lg:text-[62px] font-extrabold leading-[1.06] tracking-tight"
          >
            <span className="block text-white">{titleWhite}</span>
            {titleAccent && <span className="block text-cobalt mt-1">{titleAccent}</span>}
          </h1>

          {description && (
            <p
              data-hero-reveal
              className="text-sm sm:text-lg text-[#D6D6D6] leading-relaxed max-w-2xl mx-auto"
            >
              {description}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div data-hero-reveal className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2 max-w-md sm:max-w-none mx-auto">
              {primaryCta && (
                <Link
                  to={primaryCta.to}
                  className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 bg-cobalt hover:bg-cobalt-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-[2px] transition-colors"
                >
                  <span>{primaryCta.label}</span>
                  <IconArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}
              {secondaryCta && (
                <Link
                  to={secondaryCta.to}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 border border-white/30 bg-obsidian/70 hover:border-cobalt hover:text-cobalt-soft text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-[2px] transition-colors"
                >
                  <span>{secondaryCta.label}</span>
                </Link>
              )}
            </div>
          )}

          {metaNotice && (
            <p data-hero-reveal className="text-[11px] sm:text-xs text-ink-mutedLight pt-1">
              {metaNotice}
            </p>
          )}
        </HeroStagger>

        {bottomStrip && (
          <div className="mt-10 sm:mt-12 max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-[#141414]/90 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {bottomStrip.map((item) => (
              <Link
                key={item.num + item.title}
                to={item.to}
                className="px-4 py-4 hover:bg-obsidian-elevated transition-colors text-left"
              >
                <div className="flex items-start gap-2.5">
                  <span className="font-display text-xs sm:text-sm font-extrabold text-cobalt shrink-0 mt-0.5">{item.num}</span>
                  <div>
                    <p className="font-display text-xs sm:text-sm font-bold text-white leading-snug">{item.title}</p>
                    <p className="mt-0.5 text-[11px] sm:text-xs text-ink-mutedLight leading-snug">{item.subtitle}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
