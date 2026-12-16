import React from 'react';
import { Link } from 'react-router-dom';
import { IconArrowRight } from './Icons';

export default function ConversionBand({
  eyebrow = 'Direct Supplier Dispatch',
  title = 'Choose the enquiry path that fits your requirement.',
  description = 'Palani local drinking water supply, pan-India wholesale eco packaging, and event arrangements are routed separately so your request receives a clear, direct response.',
}) {
  return (
    <section className="py-20 md:py-24 bg-obsidian text-ink-light border-t border-white/10">
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-white/10 mb-10">
          <div className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.14em] text-cobalt-soft font-bold mb-3">
              {eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              {title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-ink-mutedLight leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-obsidian-elevated border border-white/10 p-7 flex flex-col justify-between rounded-[2px]">
            <div>
              <span className="inline-block px-2.5 py-1 bg-cobalt/15 border border-cobalt/40 text-[10px] uppercase tracking-[0.12em] text-cobalt-soft font-bold">
                Palani &amp; ~10 km Local
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Drinking Water Supply
              </h3>
              <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                Enquire for 20L RO + UV water cans or 1L, 500ml, and 300ml water bottles dispatched from Palani Rd, New, Ayakudi East.
              </p>
            </div>
            <Link
              to="/contact/?type=water"
              className="mt-7 inline-flex items-center justify-between w-full px-5 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>Order Water / Daily Supply</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-obsidian-elevated border border-white/10 p-7 flex flex-col justify-between rounded-[2px]">
            <div>
              <span className="inline-block px-2.5 py-1 bg-white/5 border border-white/15 text-[10px] uppercase tracking-[0.12em] text-white/80 font-bold">
                All India Wholesale
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Eco-Friendly Packaging
              </h3>
              <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                Request bulk pricing for areca leaf plates, sugarcane bagasse trays, paper bowls, cups, pizza/cake boxes, and wooden cutlery.
              </p>
            </div>
            <Link
              to="/contact/?type=bulk"
              className="mt-7 inline-flex items-center justify-between w-full px-5 py-3.5 bg-white text-ink-dark hover:bg-silver-light text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>Request Bulk Quote</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-obsidian-elevated border border-white/10 p-7 flex flex-col justify-between rounded-[2px]">
            <div>
              <span className="inline-block px-2.5 py-1 bg-white/5 border border-white/15 text-[10px] uppercase tracking-[0.12em] text-white/80 font-bold">
                Functions &amp; Celebrations
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                Event Management
              </h3>
              <p className="mt-3 text-sm text-ink-mutedLight leading-relaxed">
                Discuss weddings, receptions, birthdays, housewarmings, catering, decorations, corporate events, and DJ arrangements.
              </p>
            </div>
            <Link
              to="/contact/?type=event"
              className="mt-7 inline-flex items-center justify-between w-full px-5 py-3.5 border border-white/25 text-white hover:border-cobalt hover:text-cobalt-soft text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
            >
              <span>Discuss Your Event</span>
              <IconArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
