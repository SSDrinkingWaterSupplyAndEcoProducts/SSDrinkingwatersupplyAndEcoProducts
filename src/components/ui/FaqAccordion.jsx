import React, { useState } from 'react';
import { IconMinus, IconPlus } from './Icons';

export default function FaqAccordion({
  items = [],
  title = 'Frequently Asked Questions',
  subtitle,
  theme = 'dark',
}) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!items.length) return null;
  const isDark = theme === 'dark';

  return (
    <section
      className={`py-20 md:py-24 border-t ${
        isDark
          ? 'bg-obsidian text-ink-light border-white/10'
          : 'bg-silver-light text-ink-dark border-silver-line'
      }`}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className={`text-xs uppercase tracking-[0.14em] font-bold mb-3 ${
              isDark ? 'text-cobalt-soft' : 'text-cobalt'
            }`}
          >
            Common Questions
          </p>
          <h2
            className={`font-display text-3xl sm:text-4xl font-extrabold leading-tight ${
              isDark ? 'text-white' : 'text-ink-dark'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`mt-3 text-sm sm:text-base leading-relaxed ${
                isDark ? 'text-ink-mutedLight' : 'text-ink-secondaryDark'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`border rounded-[2px] transition-colors ${
                  isDark
                    ? `bg-obsidian-elevated ${isOpen ? 'border-cobalt/70' : 'border-white/10'}`
                    : `bg-silver-paper ${isOpen ? 'border-cobalt' : 'border-silver-line'}`
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-start justify-between gap-6 text-left group"
                >
                  <span
                    className={`font-display text-base sm:text-lg font-bold transition-colors ${
                      isDark
                        ? 'text-white group-hover:text-cobalt-soft'
                        : 'text-ink-dark group-hover:text-cobalt'
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    className={`mt-1 shrink-0 ${
                      isOpen
                        ? isDark
                          ? 'text-cobalt-soft'
                          : 'text-cobalt'
                        : isDark
                        ? 'text-ink-mutedLight'
                        : 'text-ink-mutedDark'
                    }`}
                  >
                    {isOpen ? <IconMinus className="w-4 h-4" /> : <IconPlus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div
                    className={`px-6 pb-5 text-sm sm:text-[15px] leading-relaxed border-t pt-3 ${
                      isDark
                        ? 'text-ink-mutedLight border-white/10'
                        : 'text-ink-secondaryDark border-silver-line'
                    }`}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
