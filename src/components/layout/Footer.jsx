import React from 'react';
import { Link } from 'react-router-dom';
import BrandMark from '../ui/BrandMark';
import { businessConfig } from '../../config/businessConfig';
import { IconArrowRight } from '../ui/Icons';

export default function Footer() {
  const { contact, distribution, shortName } = businessConfig;

  return (
    <footer className="bg-obsidian text-ink-light border-t border-white/10">
      {/* FloodMasters-Style Pre-Footer Direct Banner */}
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-12 border-b border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Water supply and bulk packaging require dependable answers.
          </h2>
          <p className="mt-2 text-sm sm:text-base text-ink-mutedLight">
            Dispatching local water in Palani (~10 km) from Palani Rd, New, Ayakudi East, Tamil Nadu 624613 and fulfilling eco-packaging orders across India.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/contact/?type=water"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs font-bold uppercase tracking-wider rounded-[2px] transition-colors"
          >
            <span>Enquire Now</span>
            <IconArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 4-Column FloodMasters Architectural Footer Grid */}
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Col 1: Brand Summary & Badge */}
        <div className="lg:col-span-4 space-y-5">
          <BrandMark variant="light" />
          <p className="text-sm text-ink-mutedLight leading-relaxed max-w-sm">
            Local drinking water supplier in Palani (~10 km) and All-India bulk supplier of areca leaf, sugarcane bagasse, paper, food-packing, bakery, cutlery, and hygiene disposables, plus event management services.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-cobalt/10 border border-cobalt/35 text-cobalt-soft text-[11px] font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-cobalt rounded-full" aria-hidden="true" />
            <span>Palani Local Water &amp; All-India Eco Supply</span>
          </div>
        </div>

        {/* Col 2: Product Categories */}
        <div className="lg:col-span-3">
          <h3 className="inline-block text-xs uppercase tracking-[0.14em] text-white font-bold pb-2 border-b-2 border-cobalt mb-5">
            Product Categories
          </h3>
          <ul className="space-y-2.5 text-sm text-ink-mutedLight">
            <li><Link to="/products/drinking-water/" className="hover:text-white transition-colors">Drinking Water (20L &amp; Bottles)</Link></li>
            <li><Link to="/products/areca-leaf/" className="hover:text-white transition-colors">Areca Leaf Plates &amp; Bowls</Link></li>
            <li><Link to="/products/sugarcane-bagasse/" className="hover:text-white transition-colors">Sugarcane Bagasse Trays &amp; Cups</Link></li>
            <li><Link to="/products/biodegradable/" className="hover:text-white transition-colors">PLA &amp; Cara Bio Plates</Link></li>
            <li><Link to="/products/paper-plates-bowls/" className="hover:text-white transition-colors">Paper Plates, Bowls &amp; Boxes</Link></li>
            <li><Link to="/products/cups-glasses/" className="hover:text-white transition-colors">Cups, Juice Glasses &amp; Lids</Link></li>
            <li><Link to="/products/food-packaging/" className="hover:text-white transition-colors">Meal, Pizza &amp; Chutney Boxes</Link></li>
            <li><Link to="/products/bakery-packaging/" className="hover:text-white transition-colors">Cake, Cupcake &amp; Bakery Boxes</Link></li>
            <li><Link to="/products/cutlery-serving/" className="hover:text-white transition-colors">Wooden &amp; Bamboo Cutlery</Link></li>
            <li><Link to="/products/household-disposables/" className="hover:text-white transition-colors">Covers, Rolls, Tissues &amp; Bags</Link></li>
          </ul>
        </div>

        {/* Col 3: Service Areas & Events */}
        <div className="lg:col-span-2">
          <h3 className="inline-block text-xs uppercase tracking-[0.14em] text-white font-bold pb-2 border-b-2 border-cobalt mb-5">
            Coverage &amp; Events
          </h3>
          <ul className="space-y-2.5 text-sm text-ink-mutedLight">
            <li><Link to="/service-areas/" className="hover:text-white transition-colors">All 25 Palani Water Areas</Link></li>
            <li><Link to="/water-delivery-palani/" className="hover:text-white transition-colors">Water Delivery in Palani</Link></li>
            <li><Link to="/water-delivery-new-ayakudi/" className="hover:text-white transition-colors">New Ayakudi / Ayakudi East</Link></li>
            <li><Link to="/eco-products-all-india/" className="hover:text-white transition-colors">All India Eco Supply</Link></li>
            <li><Link to="/catering-event-requirements/" className="hover:text-white transition-colors">Catering Requirements</Link></li>
            <li><Link to="/event-management/" className="hover:text-white transition-colors">Event Management</Link></li>
            <li><Link to="/products/" className="hover:text-cobalt-soft font-semibold transition-colors">Full Catalogue →</Link></li>
          </ul>
        </div>

        {/* Col 4: Direct Contact & Address */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="inline-block text-xs uppercase tracking-[0.14em] text-white font-bold pb-2 border-b-2 border-cobalt mb-1">
            Direct Contact
          </h3>

          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-ink-mutedLight font-bold">
              Address
            </p>
            <div className="mt-1 text-sm text-white leading-snug">
              {contact.addressLines ? (
                contact.addressLines.map((line) => <p key={line}>{line}</p>)
              ) : (
                <p className="text-ink-mutedLight">Address pending update</p>
              )}
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-ink-mutedLight font-bold">
              Phone &amp; WhatsApp
            </p>
            {contact.phoneDisplay ? (
              <a href={`tel:${contact.phoneHref}`} className="mt-1 block text-base font-bold text-cobalt-soft hover:text-white">
                {contact.phoneDisplay}
              </a>
            ) : (
              <p className="mt-1 text-sm text-ink-mutedLight">To be supplied in central config</p>
            )}
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-ink-mutedLight font-bold">
              Email Enquiries
            </p>
            {contact.email ? (
              <a href={`mailto:${contact.email}`} className="mt-1 block text-sm font-semibold text-white hover:text-cobalt-soft">
                {contact.email}
              </a>
            ) : (
              <p className="mt-1 text-sm text-ink-mutedLight">Email pending configuration</p>
            )}
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-ink-mutedLight font-bold">
              Distribution Scope
            </p>
            <p className="mt-1 text-xs text-ink-mutedLight leading-relaxed">
              Water: {distribution.waterCoverageTitle} · Eco: {distribution.ecoCoverageTitle}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Row */}
      <div className="bg-[#0B0B0B] border-t border-white/10">
        <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-mutedLight">
          <p>{shortName} · Palani Rd, New, Ayakudi East, Tamil Nadu 624613.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/about/" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/gallery/" className="hover:text-white transition-colors">Gallery</Link>
            <Link to="/contact/" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/privacy-policy/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions/" className="hover:text-white transition-colors">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
