import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { DesktopNavigation, MobileNavigation } from './Navigation';
import { HeaderAuthActions } from './HeaderAuthActions';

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
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[68px] md:h-[72px] lg:h-20 transition-all duration-200">
          {/* Brand Logo on Left */}
          <Link
            to="/"
            className="site-header-brand focus:outline-hidden focus:ring-2 focus:ring-[#496845] rounded-md py-1"
            aria-label="Kannimar Agro Processing"
          >
            <img
              src="/logo.jpg"
              alt="Kannimar Agro Processing"
              className="site-header-logo object-contain transition-opacity hover:opacity-95"
            />
          </Link>

          {/* Center Navigation Links */}
          <DesktopNavigation />

          {/* Right Header Action CTA & User Menu */}
          <div className="hidden lg:flex items-center gap-4">
            <HeaderAuthActions />
            <Link
              to="/request-sample"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg text-white bg-[#496845] hover:bg-[#3C5638] transition-colors shadow-xs hover:shadow-sm"
            >
              Request a Sample
            </Link>
          </div>

          {/* Mobile Hamburger & Actions Button */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden">
            <HeaderAuthActions />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="p-1.5 sm:p-2 rounded-lg text-[#2C190F] hover:bg-[#EBF2EC] focus:outline-none focus:ring-2 focus:ring-[#496845]"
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
