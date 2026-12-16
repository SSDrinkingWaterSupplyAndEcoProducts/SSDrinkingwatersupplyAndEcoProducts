import React from 'react';
import { Link } from 'react-router-dom';
import { IconChevronRight } from './Icons';

export default function Breadcrumbs({ items = [], variant = 'light' }) {
  if (!items.length) return null;

  const isLight = variant === 'light';

  return (
    <nav
      aria-label="Breadcrumb"
      className={`text-xs mb-5 ${isLight ? 'text-ink-mutedLight' : 'text-ink-mutedDark'}`}
    >
      <ol className="flex flex-wrap items-center justify-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <IconChevronRight
                  className={`w-3.5 h-3.5 ${isLight ? 'text-white/35' : 'text-ink-dark/40'}`}
                />
              )}
              {isLast || !item.to ? (
                <span
                  className={`font-semibold ${isLight ? 'text-white' : 'text-ink-dark'}`}
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    isLight ? 'hover:text-cobalt-soft' : 'hover:text-cobalt'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
