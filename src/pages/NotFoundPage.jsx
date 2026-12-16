import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SeoHead from '../components/seo/SeoHead';
import { IconArrowRight, IconMapPin } from '../components/ui/Icons';

const quickDestinations = [
  { label: '20L RO + UV Water Cans', tag: 'Palani ~10 km', to: '/products/drinking-water/20l-ro-uv-water-cans/' },
  { label: 'All 25 Palani Water Areas', tag: 'Service Map', to: '/service-areas/' },
  { label: 'Areca Leaf Plates (4"–12")', tag: 'All India', to: '/products/areca-leaf/' },
  { label: 'Sugarcane Bagasse 3CP/4CP', tag: 'All India', to: '/products/sugarcane-bagasse/' },
  { label: '650ml Meal & Pizza Boxes', tag: 'Food Packing', to: '/products/food-packaging/' },
  { label: 'Contact & Bulk Enquiry', tag: 'Ayakudi East', to: '/contact/' },
];

export default function NotFoundPage() {
  const location = useLocation();
  const [fillLevel, setFillLevel] = useState(0);
  const [taps, setTaps] = useState(0);

  const handleRefillCan = () => {
    setTaps((prev) => prev + 1);
    setFillLevel((prev) => {
      if (prev >= 100) return 0;
      return Math.min(100, prev + 25);
    });
  };

  const statusText =
    fillLevel === 0
      ? '0 Litres found on this URL. Even after shaking the dispenser.'
      : fillLevel === 25
      ? '5L splashing in... still cannot find that missing webpage though.'
      : fillLevel === 50
      ? '10L halfway full. Our driver suspects you mistyped a turn near Ayakudi East.'
      : fillLevel === 75
      ? '15L nearly topped up! One more click to seal the cap.'
      : '20L RO + UV Can full! Sadly the URL is still 404, so pick a real destination below.';

  return (
    <>
      <SeoHead
        title="404 Route Not Found | SS Water Supply &amp; Eco Products"
        description="That URL ran dry! Jump straight to Palani 20L water can delivery across 25 areas or our All-India eco-friendly packaging catalogue."
        canonicalPath="/404/"
        noindex={true}
      />

      <section className="relative bg-obsidian text-ink-light py-16 md:py-24 overflow-hidden border-b border-white/10">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
          {/* Interactive Hand-Crafted 20L Water Can + Areca Coaster Scene */}
          <div className="mx-auto w-full max-w-md bg-obsidian-elevated border border-white/15 rounded-[2px] p-6 sm:p-8 mb-8">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-bold text-ink-mutedLight mb-4 pb-3 border-b border-white/10">
              <span>Route Checker · PIN 624613</span>
              <span className="text-cobalt-soft">
                {fillLevel === 0 ? '404 · DRY LINE' : `${Math.round((fillLevel / 100) * 20)}L / 20L CAN`}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Custom Mechanical 20L Dispenser Can SVG */}
              <svg
                viewBox="0 0 160 190"
                className="w-36 h-44 shrink-0"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="waterCanBody">
                    <rect x="34" y="46" width="92" height="126" rx="10" />
                  </clipPath>
                </defs>

                {/* Cap */}
                <rect x="64" y="14" width="32" height="14" rx="2" fill="#035BFE" />
                {/* Neck */}
                <rect x="68" y="28" width="24" height="18" fill="#1F2937" stroke="#4B5563" strokeWidth="2" />

                {/* Liquid Level Inside Can */}
                <g clipPath="url(#waterCanBody)">
                  <rect x="34" y="46" width="92" height="126" fill="#0F172A" />
                  <rect
                    x="34"
                    y={172 - (fillLevel / 100) * 126}
                    width="92"
                    height={(fillLevel / 100) * 126}
                    fill="#035BFE"
                    fillOpacity="0.82"
                    className="transition-all duration-500"
                  />
                  {fillLevel > 0 && (
                    <path
                      d={`M34 ${172 - (fillLevel / 100) * 126} Q57 ${166 - (fillLevel / 100) * 126} 80 ${
                        172 - (fillLevel / 100) * 126
                      } T126 ${172 - (fillLevel / 100) * 126} V175 H34 Z`}
                      fill="#5A96FF"
                      fillOpacity="0.45"
                    />
                  )}
                  {/* Tiny lone droplet when empty */}
                  {fillLevel === 0 && (
                    <path d="M80 148 C80 148 73 158 73 163 A7 7 0 0 0 87 163 C87 158 80 148 80 148 Z" fill="#035BFE" />
                  )}
                </g>

                {/* Outer Can Shell */}
                <rect
                  x="34"
                  y="46"
                  width="92"
                  height="126"
                  rx="10"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="2.5"
                />
                {/* Ribbing Lines */}
                <line x1="36" y1="84" x2="124" y2="84" stroke="#E5E7EB" strokeOpacity="0.25" strokeWidth="2" />
                <line x1="36" y1="120" x2="124" y2="120" stroke="#E5E7EB" strokeOpacity="0.25" strokeWidth="2" />
                {/* Side 404 Gauge */}
                <text
                  x="80"
                  y="112"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight="800"
                  fontSize="24"
                  letterSpacing="-1"
                >
                  404
                </text>
              </svg>

              <div className="text-left space-y-3">
                <p className="text-xs font-mono bg-obsidian border border-white/10 px-3 py-1.5 text-ink-mutedLight break-all rounded-[2px]">
                  Requested: {location.pathname}
                </p>
                <p className="text-sm text-white leading-relaxed font-medium">
                  {statusText}
                </p>
                <button
                  type="button"
                  onClick={handleRefillCan}
                  className="px-4 py-2.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors w-full sm:w-auto"
                >
                  {fillLevel >= 100
                    ? 'Empty Can & Play Again'
                    : taps === 0
                    ? 'Pump 5L Into the 404 Can'
                    : 'Add +5L Water'}
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold mb-3">
            Error 404 · Dead-End Lane
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
            Oops. This Route Ran Dry.
          </h1>
          <p className="mt-4 text-base text-ink-mutedLight leading-relaxed max-w-2xl mx-auto">
            Our delivery dispatch covers 25 Palani ~10 km neighborhoods for drinking water and all of India for eco food packaging, but this particular web address was not packed in the van.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>Return Home</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products/"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/25 bg-obsidian-elevated hover:border-cobalt text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>Search All 64 Products</span>
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK DETOUR ROUTES ON #DBDBDB */}
      <section className="py-16 bg-silver-light text-ink-dark">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt font-bold">
              Verified Routes Instead
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-ink-dark">
              Jump Straight to Where You Meant to Go
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickDestinations.map((dest) => (
              <Link
                key={dest.to}
                to={dest.to}
                className="group bg-silver-paper border border-silver-line hover:border-cobalt p-5 rounded-[2px] flex items-center justify-between gap-4 transition-colors"
              >
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-cobalt">
                    <IconMapPin className="w-3 h-3" />
                    <span>{dest.tag}</span>
                  </span>
                  <p className="mt-1 font-display text-lg font-extrabold text-ink-dark group-hover:text-cobalt">
                    {dest.label}
                  </p>
                </div>
                <IconArrowRight className="w-4 h-4 text-cobalt shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
