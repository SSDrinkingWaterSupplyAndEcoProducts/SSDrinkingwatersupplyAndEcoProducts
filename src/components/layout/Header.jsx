import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import BrandMark from '../ui/BrandMark';
import {
  primaryNavigation,
  productDropdownGroups,
  serviceAreaDropdownGroups,
} from '../../config/navigationConfig';
import { buildWhatsAppUrl, businessConfig, hasConfirmedPhone, hasConfirmedWhatsApp } from '../../config/businessConfig';
import { IconArrowRight, IconChevronDown, IconClose, IconMapPin, IconMenu, IconPhone, IconSearch } from '../ui/Icons';

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState({ products: false, areas: false });
  const headerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const location = useLocation();

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpenDropdown = (type) => {
    clearCloseTimer();
    setOpenDropdown(type);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 240);
  };

  useEffect(() => {
    clearCloseTimer();
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        clearCloseTimer();
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        clearCloseTimer();
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      clearCloseTimer();
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const whatsappQuickUrl = hasConfirmedWhatsApp()
    ? buildWhatsAppUrl('Hello SS Water Supply & Eco Products, I would like to enquire.')
    : null;

  return (
    <header ref={headerRef} className="sticky top-0 z-40 w-full bg-obsidian text-ink-light border-b border-white/10">
      {/* Top Bar Matching FloodMasters Header Rhythm */}
      <div className="bg-[#0B0B0B] border-b border-white/10 text-[11px] sm:text-xs">
        <div className="max-w-editorial mx-auto px-4 sm:px-8 lg:px-12 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-cobalt/15 border border-cobalt/40 text-cobalt-soft font-bold uppercase tracking-wider text-[10px]">
              <span className="w-1.5 h-1.5 bg-cobalt rounded-full" aria-hidden="true" />
              Palani Rd, Ayakudi East 624613
            </span>
            <span className="text-ink-mutedLight hidden md:inline">
              Water Supply: 25 Palani Areas (~10 km) · Eco Packaging: All India Supply
            </span>
          </div>
          <div className="flex items-center gap-4">
            {businessConfig.contact.phoneDisplay ? (
              <a
                href={`tel:${businessConfig.contact.phoneHref}`}
                className="font-bold text-cobalt-soft hover:text-white transition-colors"
              >
                {businessConfig.contact.phoneDisplay}
              </a>
            ) : (
              <Link to="/contact/" className="font-semibold text-cobalt-soft hover:text-white transition-colors">
                Enquiry Desk: Ayakudi East &amp; All India
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="relative max-w-editorial mx-auto px-4 sm:px-8 lg:px-12 h-16 md:h-20 flex items-center justify-between gap-4">
        <BrandMark variant="light" />

        <nav aria-label="Main navigation" className="hidden lg:flex items-center h-full gap-0.5 xl:gap-1.5">
          {primaryNavigation.map((item) => {
            if (!item.hasDropdown) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setOpenDropdown(null)}
                  className={({ isActive }) =>
                    `px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                      isActive
                        ? 'text-white border-cobalt'
                        : 'text-ink-mutedLight border-transparent hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            const isOpen = openDropdown === item.dropdownType;
            const isActiveSection =
              item.dropdownType === 'products'
                ? location.pathname.startsWith('/products') ||
                  location.pathname.startsWith('/catering-event-requirements')
                : location.pathname.startsWith('/service-areas') ||
                  location.pathname.startsWith('/water-delivery-') ||
                  location.pathname.startsWith('/eco-products-all-india');

            return (
              <div
                key={item.label}
                className="static h-full flex items-center"
                onMouseEnter={() => handleOpenDropdown(item.dropdownType)}
                onMouseLeave={handleScheduleClose}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() =>
                    isOpen ? setOpenDropdown(null) : handleOpenDropdown(item.dropdownType)
                  }
                  className={`inline-flex items-center gap-1 h-full px-2.5 xl:px-3 text-[13px] xl:text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                    isOpen || isActiveSection
                      ? 'text-white border-cobalt'
                      : 'text-ink-mutedLight border-transparent hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <IconChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isOpen && item.dropdownType === 'products' && (
                  <div className="absolute left-0 right-0 top-full -mt-[2px] pt-2 px-4 sm:px-8 lg:px-12 z-50 pointer-events-none">
                    <div
                      onMouseEnter={() => handleOpenDropdown('products')}
                      onMouseLeave={handleScheduleClose}
                      className="pointer-events-auto max-w-4xl mx-auto bg-obsidian-elevated border border-white/15 p-6 grid grid-cols-12 gap-6 shadow-2xl rounded-[2px]"
                    >
                      <div className="col-span-5 bg-obsidian-panel p-4 border border-white/10 flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.12em] text-cobalt-soft font-bold">
                            {productDropdownGroups.localWater.heading}
                          </p>
                          <ul className="mt-3 space-y-2">
                            {productDropdownGroups.localWater.items.map((sub) => (
                              <li key={sub.to}>
                                <Link
                                  to={sub.to}
                                  className="block text-sm text-white/90 hover:text-cobalt-soft font-medium py-0.5"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Link
                          to="/service-areas/"
                          className="mt-5 pt-3 border-t border-white/10 text-xs font-bold text-cobalt-soft hover:text-white inline-flex items-center gap-1.5"
                        >
                          <span>25 Palani ~10 km Routes</span>
                          <IconArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="col-span-7 flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.12em] text-ink-mutedLight font-bold">
                            Eco Packaging &amp; Catering (All India Supply)
                          </p>
                          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                            {productDropdownGroups.ecoCategories.map((cat) => (
                              <Link
                                key={cat.to}
                                to={cat.to}
                                className="text-sm text-white/85 hover:text-cobalt-soft py-1 border-b border-transparent hover:border-white/15 transition-colors"
                              >
                                {cat.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                        <div className="mt-5 pt-3 border-t border-white/10">
                          <Link
                            to="/products/"
                            className="text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white inline-flex items-center gap-1.5"
                          >
                            <span>Browse All 64 Products</span>
                            <IconArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {isOpen && item.dropdownType === 'areas' && (
                  <div className="absolute left-0 right-0 top-full -mt-[2px] pt-2 px-4 sm:px-8 lg:px-12 z-50 pointer-events-none">
                    <div
                      onMouseEnter={() => handleOpenDropdown('areas')}
                      onMouseLeave={handleScheduleClose}
                      className="pointer-events-auto max-w-5xl mx-auto bg-obsidian-elevated border border-white/15 p-6 grid grid-cols-12 gap-6 shadow-2xl rounded-[2px]"
                    >
                      <div className="col-span-4 bg-obsidian-panel p-4 border border-white/10 flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.12em] text-cobalt-soft font-bold">
                            Service Coverage Hubs
                          </p>
                          <ul className="mt-3 space-y-2.5">
                            {serviceAreaDropdownGroups.featured.map((hub) => (
                              <li key={hub.to}>
                                <Link
                                  to={hub.to}
                                  className="block text-sm text-white hover:text-cobalt-soft font-semibold py-0.5 transition-colors"
                                >
                                  {hub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-4 pt-3 border-t border-white/10 text-xs text-ink-mutedLight leading-relaxed">
                            Drinking water dispatches locally from Palani Rd, New, Ayakudi East (624613) within ~10 km.
                          </p>
                        </div>
                        <Link
                          to="/contact/?type=water"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white"
                        >
                          <span>Check Street Availability</span>
                          <IconArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="col-span-8 flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.12em] text-ink-mutedLight font-bold">
                            Palani &amp; Surrounding Water Delivery Areas (25 Routes · ~10 km)
                          </p>
                          <div className="mt-3 grid grid-cols-3 gap-x-4 gap-y-1.5">
                            {serviceAreaDropdownGroups.palaniWaterAreas.map((area) => (
                              <Link
                                key={area.to}
                                to={area.to}
                                className="inline-flex items-center gap-1.5 text-[13px] text-white/85 hover:text-cobalt-soft py-1 border-b border-transparent hover:border-white/15 transition-colors"
                              >
                                <IconMapPin className="w-3 h-3 text-cobalt shrink-0" />
                                <span className="truncate">{area.label}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                        <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
                          <span className="text-xs text-ink-mutedLight">
                            Select any locality to view dedicated landmark delivery details
                          </span>
                          <Link
                            to="/service-areas/"
                            className="text-xs font-bold uppercase tracking-wider text-cobalt-soft hover:text-white inline-flex items-center gap-1.5"
                          >
                            <span>View Directory</span>
                            <IconArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/products/"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white/90 hover:text-white border border-white/15 bg-obsidian-elevated rounded-[2px] transition-colors"
            aria-label="Search Product Catalogue"
          >
            <IconSearch className="w-3.5 h-3.5" />
            <span>Catalogue</span>
          </Link>

          {whatsappQuickUrl ? (
            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap bg-cobalt text-white hover:bg-cobalt-hover rounded-[2px] transition-colors"
            >
              <span>WhatsApp Enquiry</span>
            </a>
          ) : (
            <Link
              to="/contact/"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap bg-cobalt text-white hover:bg-cobalt-hover rounded-[2px] transition-colors"
            >
              <span>Enquire Now</span>
            </Link>
          )}

          {hasConfirmedPhone() && (
            <a
              href={`tel:${businessConfig.contact.phoneHref}`}
              aria-label={`Call ${businessConfig.contact.phoneDisplay}`}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-cobalt hover:bg-cobalt-hover text-white rounded-full shadow-sm transition-colors"
            >
              <IconPhone className="w-5 h-5" />
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-white/20 bg-obsidian-elevated text-white rounded-[2px]"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <IconClose className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-obsidian-elevated border-t border-white/10 max-h-[calc(100vh-100px)] overflow-y-auto">
          <div className="px-4 sm:px-5 py-5 space-y-4">
            <div className="flex flex-col space-y-2 border-b border-white/10 pb-4">
              <Link to="/" className="py-2 text-base font-semibold text-white">Home</Link>
              <Link to="/about/" className="py-2 text-base font-semibold text-white">About</Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded((prev) => ({ ...prev, products: !prev.products }))}
                  aria-expanded={mobileExpanded.products}
                  className="w-full py-2 flex items-center justify-between text-base font-semibold text-white"
                >
                  <span>Products Catalogue</span>
                  <IconChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.products ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded.products && (
                  <div className="pl-3 mt-2 space-y-3 border-l border-white/15">
                    <Link to="/products/" className="block text-sm font-bold text-cobalt-soft">
                      View All Products &amp; Search
                    </Link>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-ink-mutedLight font-bold mb-1.5">
                        Local Drinking Water (Palani ~10 km)
                      </p>
                      <ul className="space-y-1.5">
                        {productDropdownGroups.localWater.items.map((item) => (
                          <li key={item.to}>
                            <Link to={item.to} className="block text-sm text-white/80 py-0.5">{item.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-ink-mutedLight font-bold mb-1.5">
                        Eco Products (All India Supply)
                      </p>
                      <ul className="space-y-1.5">
                        {productDropdownGroups.ecoCategories.map((cat) => (
                          <li key={cat.to}>
                            <Link to={cat.to} className="block text-sm text-white/80 py-0.5">{cat.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <Link to="/event-management/" className="py-2 text-base font-semibold text-white">
                Event Management
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded((prev) => ({ ...prev, areas: !prev.areas }))}
                  aria-expanded={mobileExpanded.areas}
                  className="w-full py-2 flex items-center justify-between text-base font-semibold text-white"
                >
                  <span>Service Areas (25+ Routes)</span>
                  <IconChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.areas ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded.areas && (
                  <div className="pl-3 mt-2 space-y-3 border-l border-white/15">
                    <div className="space-y-1.5">
                      {serviceAreaDropdownGroups.featured.map((hub) => (
                        <Link key={hub.to} to={hub.to} className="block text-sm font-bold text-cobalt-soft py-0.5">
                          {hub.label}
                        </Link>
                      ))}
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-ink-mutedLight font-bold mb-2">
                        Palani Water Areas (~10 km)
                      </p>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                        {serviceAreaDropdownGroups.palaniWaterAreas.map((area) => (
                          <Link
                            key={area.to}
                            to={area.to}
                            className="text-xs text-white/85 hover:text-cobalt-soft py-1 truncate"
                          >
                            {area.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link to="/gallery/" className="py-2 text-base font-semibold text-white">Gallery</Link>
              <Link to="/contact/" className="py-2 text-base font-semibold text-white">Contact</Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <Link
                to="/contact/?type=water"
                className="w-full text-center px-4 py-3 text-xs font-bold uppercase tracking-wider bg-cobalt text-white rounded-[2px]"
              >
                Order Water (Palani)
              </Link>
              <Link
                to="/contact/?type=bulk"
                className="w-full text-center px-4 py-3 text-xs font-bold uppercase tracking-wider bg-white text-ink-dark rounded-[2px]"
              >
                Bulk Eco Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
