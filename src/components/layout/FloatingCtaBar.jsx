import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { businessConfig, hasConfirmedPhone } from '../../config/businessConfig';
import { IconArrowRight, IconPhone } from '../ui/Icons';

export default function FloatingCtaBar() {
  const [visible, setVisible] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const phoneReady = hasConfirmedPhone();
  const isContactPage = pathname.startsWith('/contact');

  if (isContactPage) return null;

  return (
    <div
      aria-hidden={!visible}
      className={`lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-sm transition-all duration-300 ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="flex items-center gap-2.5 p-2 bg-obsidian/95 backdrop-blur-md border border-white/15 rounded-full shadow-2xl">
        {phoneReady && (
          <a
            href={`tel:${businessConfig.contact.phoneHref}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-full transition-colors whitespace-nowrap"
          >
            <IconPhone className="w-4 h-4 text-cobalt-glow" />
            <span>Call Now</span>
          </a>
        )}
        <Link
          to="/contact/"
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-cobalt hover:bg-cobalt-hover text-white text-xs sm:text-sm font-bold uppercase tracking-wider rounded-full shadow-sm transition-colors whitespace-nowrap"
        >
          <span>Order Now</span>
          <IconArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
