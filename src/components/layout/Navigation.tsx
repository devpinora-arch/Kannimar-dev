import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { NAV_LINKS } from '../../data/homeContent';

export const DesktopNavigation: React.FC = () => {
  return (
    <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-8">
      {NAV_LINKS.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={({ isActive }) =>
            `nav-link text-base font-medium transition-colors ${
              isActive ? 'active text-[#496845]' : 'text-[#2C190F] hover:text-[#496845]'
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
};

export const MobileNavigation: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
      {/* Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#F8F6F0] p-6 shadow-xl flex flex-col justify-between overflow-y-auto">
        <div>
          {/* Header row in drawer */}
          <div className="flex items-center justify-between pb-4 border-b border-[#D9CABE]">
            <Link to="/" onClick={onClose} className="flex items-center gap-2">
              <span className="font-serif text-xl font-bold tracking-tight text-[#2C190F]">
                KANNIMAR
              </span>
            </Link>
            <button
              onClick={onClose}
              type="button"
              className="p-2 rounded-md text-[#2C190F] hover:bg-[#EBF2EC] focus:outline-none focus:ring-2 focus:ring-[#496845]"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Links list */}
          <nav className="mt-6 flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `text-lg font-medium py-2 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#EBF2EC] text-[#496845] font-semibold border-l-4 border-[#496845]'
                      : 'text-[#2C190F] hover:bg-[#FAF4E8]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Drawer Footer Actions */}
        <div className="pt-6 border-t border-[#D9CABE] flex flex-col gap-3">
          <Link
            to="/request-sample"
            onClick={onClose}
            className="w-full text-center py-3 px-4 rounded-lg bg-[#496845] hover:bg-[#3C5638] text-white font-medium shadow-sm transition-colors"
          >
            Request a Sample
          </Link>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center py-2.5 px-4 rounded-lg bg-[#25D366] text-white font-medium text-sm transition-colors"
          >
            WhatsApp Inquiry
          </a>
        </div>
      </div>
    </div>
  );
};
