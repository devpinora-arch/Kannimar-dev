import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#4A3E38]">
      <ScrollToTop />
      {/* Skip to Content for WCAG Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[#ED8619] text-white rounded-md font-semibold shadow-lg"
      >
        Skip to main content
      </a>

      {/* Global Header */}
      <SiteHeader />

      {/* Main Content Area */}
      <main id="main-content" className="flex-1 w-full">
        <Outlet />
      </main>

      {/* Global Footer */}
      <SiteFooter />
    </div>
  );
};
