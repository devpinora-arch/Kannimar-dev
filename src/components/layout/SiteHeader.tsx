import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Sprout } from 'lucide-react';
import { DesktopNavigation, MobileNavigation } from './Navigation';

export const SiteHeader: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#F8F6F0] transition-shadow duration-200 ${
        isScrolled ? 'shadow-md border-b border-[#D9CABE]/60' : 'border-b border-[#D9CABE]/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo on Left */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#496845] rounded-md p-1"
            aria-label="KANNIMAR Agro Processing Home"
          >
            <div className="w-10 h-10 rounded-full bg-[#496845] flex items-center justify-center text-white shadow-xs group-hover:bg-[#3C5638] transition-colors">
              <Sprout className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#2C190F] leading-tight">
                KANNIMAR
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#496845] -mt-0.5">
                Agro Processing
              </span>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <DesktopNavigation />

          {/* Right Header Action CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/request-sample"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg text-white bg-[#496845] hover:bg-[#3C5638] transition-colors shadow-xs hover:shadow-sm"
            >
              Request a Sample
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-lg text-[#2C190F] hover:bg-[#EBF2EC] focus:outline-none focus:ring-2 focus:ring-[#496845]"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileNavigation
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
};
