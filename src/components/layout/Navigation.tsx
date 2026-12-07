import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { NAV_LINKS } from '../../data/homeContent';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import {
  ShoppingBag,
  Package,
  LayoutDashboard,
  LogOut,
  LogIn,
  UserPlus,
  KeyRound,
  Phone,
  Mail,
  MessageSquare,
} from 'lucide-react';
import { BUSINESS_CONFIG, BUSINESS_CONTACT } from '../../config/businessConfig';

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
  const { user, isAuthenticated, isAdmin, isCustomer, logout } = useAuth();
  const { totalQuantity } = useCart();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogout = async () => {
    onClose();
    await logout();
    navigate('/');
  };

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
            <Link to="/" onClick={onClose} className="flex items-center">
              <img
                src="/logo.jpg"
                alt="Kannimar Agro Processing"
                className="drawer-header-logo"
              />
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
          <nav className="mt-6 flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `text-base font-medium py-2 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#EBF2EC] text-[#496845] font-semibold border-l-4 border-[#496845]'
                      : 'text-[#2C190F] hover:bg-[#FAF4E8]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* Authenticated user mobile section */}
            {isAuthenticated && user && (
              <div className="pt-4 mt-2 border-t border-[#D9CABE]/50 flex flex-col gap-1.5">
                <div className="px-3 py-1.5 text-xs text-[#8A7E72] font-semibold uppercase tracking-wider">
                  {user.fullName} ({user.role})
                </div>

                {isCustomer && (
                  <>
                    <Link
                      to="/cart"
                      onClick={onClose}
                      className="flex items-center justify-between py-2 px-3 rounded-lg text-sm font-medium text-[#2C190F] hover:bg-[#FAF4E8]"
                    >
                      <span className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-[#496845]" />
                        My Cart
                      </span>
                      {totalQuantity > 0 && (
                        <span className="bg-[#E05A47] text-white text-xs px-2 py-0.5 rounded-full font-bold">
                          {totalQuantity}
                        </span>
                      )}
                    </Link>
                    <Link
                      to="/my-orders"
                      onClick={onClose}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm font-medium text-[#2C190F] hover:bg-[#FAF4E8]"
                    >
                      <Package className="w-4 h-4 text-[#496845]" />
                      My Orders
                    </Link>
                    <Link
                      to="/change-password"
                      onClick={onClose}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm font-medium text-[#2C190F] hover:bg-[#FAF4E8]"
                    >
                      <KeyRound className="w-4 h-4 text-[#496845]" />
                      Change Password
                    </Link>
                  </>
                )}

                {isAdmin && (
                  <>
                    <Link
                      to="/admin"
                      onClick={onClose}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm font-medium text-[#2C190F] hover:bg-[#FAF4E8]"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#496845]" />
                      Admin Dashboard
                    </Link>
                    <Link
                      to="/admin/products"
                      onClick={onClose}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm font-medium text-[#2C190F] hover:bg-[#FAF4E8]"
                    >
                      <Package className="w-4 h-4 text-[#496845]" />
                      Manage Products
                    </Link>
                    <Link
                      to="/admin/orders"
                      onClick={onClose}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm font-medium text-[#2C190F] hover:bg-[#FAF4E8]"
                    >
                      <ShoppingBag className="w-4 h-4 text-[#496845]" />
                      Manage Orders
                    </Link>
                    <Link
                      to="/admin/change-password"
                      onClick={onClose}
                      className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm font-medium text-[#2C190F] hover:bg-[#FAF4E8]"
                    >
                      <KeyRound className="w-4 h-4 text-[#496845]" />
                      Change Password
                    </Link>
                  </>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-2 py-2 px-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 text-left mt-1"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            )}

            {!isAuthenticated && (
              <div className="pt-4 mt-2 border-t border-[#D9CABE]/50 flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg border border-[#D9CABE] text-[#2C190F] font-semibold text-sm hover:bg-[#FAF4E8]"
                >
                  <LogIn className="w-4 h-4 text-[#496845]" />
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-lg bg-[#496845] text-white font-semibold text-sm hover:bg-[#3C5638]"
                >
                  <UserPlus className="w-4 h-4" />
                  Register Account
                </Link>
              </div>
            )}
          </nav>
        </div>

        {/* Drawer Footer Actions */}
        <div className="pt-6 border-t border-[#D9CABE] flex flex-col gap-3">
          <Link
            to="/request-sample"
            onClick={onClose}
            className="w-full text-center py-2.5 px-4 rounded-lg bg-[#496845] hover:bg-[#3C5638] text-white font-medium shadow-sm transition-colors text-sm"
          >
            Request a Sample
          </Link>
          <div className="pt-3 text-xs text-[#736760] space-y-2 border-t border-[#D9CABE]/50">
            <a
              href={BUSINESS_CONFIG.phoneUrl}
              className="flex items-center gap-2 hover:text-[#496845] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#ED8619]" />
              <span>{BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_CONFIG.emailUrl}
              className="flex items-center gap-2 hover:text-[#496845] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#ED8619]" />
              <span>{BUSINESS_CONFIG.contactEmail}</span>
            </a>
            <a
              href={BUSINESS_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#25D366] transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
              <span>WhatsApp: {BUSINESS_CONFIG.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
