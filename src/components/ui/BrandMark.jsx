import React from 'react';
import { Link } from 'react-router-dom';
import { businessConfig } from '../../config/businessConfig';

export default function BrandMark({ variant = 'light', className = '' }) {
  const { logo, shortName } = businessConfig;
  const isLight = variant === 'light';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 sm:gap-3 shrink-0 group ${className}`}
      aria-label={`${shortName} Home`}
    >
      {logo?.src ? (
        <img
          src={logo.src}
          alt={logo.alt || shortName}
          width={logo.width || 140}
          height={logo.height || 93}
          className="h-9 sm:h-10 md:h-11 w-auto object-contain shrink-0 mix-blend-lighten"
        />
      ) : (
        <span className="inline-flex items-center justify-center w-9 h-9 bg-cobalt text-white text-xs font-display font-extrabold tracking-wider rounded-[2px]">
          SS
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xs sm:text-sm md:text-[15px] font-extrabold tracking-tight uppercase ${
            isLight ? 'text-white group-hover:text-cobalt-soft transition-colors' : 'text-ink-dark'
          }`}
        >
          SS Water and Eco
        </span>
        <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.12em] uppercase mt-1 text-cobalt-soft whitespace-nowrap">
          WATER · ECO PACKAGING · EVENTS
        </span>
      </span>
    </Link>
  );
}
