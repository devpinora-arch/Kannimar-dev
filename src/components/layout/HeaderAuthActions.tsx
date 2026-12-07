import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  User,
  LogOut,
  ChevronDown,
  ShieldCheck,
  Package,
  LayoutDashboard,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export const HeaderAuthActions: React.FC = () => {
  const { user, isAuthenticated, isAdmin, isCustomer, logout } = useAuth();
  const { totalQuantity } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
    navigate('/');
  };

  return (
    <div className="flex items-center gap-1.5 sm:gap-3">
      {/* Customer Cart Button */}
      {isAuthenticated && isCustomer && (
        <Link
          to="/cart"
          className="relative p-1.5 sm:p-2 text-[#2C190F] hover:text-[#496845] hover:bg-[#EBF2EC] rounded-lg transition-colors"
          aria-label={`Shopping cart with ${totalQuantity} items`}
        >
          <ShoppingBag className="w-5 h-5" />
          {totalQuantity > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#E05A47] text-white text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center shadow-xs">
              {totalQuantity > 99 ? '99+' : totalQuantity}
            </span>
          )}
        </Link>
      )}

      {/* Authenticated User Menu */}
      {isAuthenticated && user ? (
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-lg border border-[#D9CABE] hover:border-[#496845] bg-[#FCFBF8] text-[#2C190F] text-xs sm:text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#496845]"
            aria-expanded={dropdownOpen}
          >
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#EBF2EC] text-[#496845] flex items-center justify-center font-bold text-xs">
              {user.fullName ? user.fullName.charAt(0).toUpperCase() : <User className="w-4 h-4" />}
            </div>
            <span className="hidden sm:inline max-w-[120px] truncate">{user.fullName}</span>
            {isAdmin && (
              <span className="bg-[#496845] text-white text-[10px] px-1.5 py-0.5 rounded font-semibold tracking-wider">
                ADMIN
              </span>
            )}
            <ChevronDown className="w-4 h-4 text-[#8A7E72]" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-[#D9CABE]/50 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-4 py-2 border-b border-[#D9CABE]/40">
                <p className="text-xs text-[#8A7E72]">Signed in as</p>
                <p className="text-sm font-semibold text-[#2C190F] truncate">{user.email}</p>
                <p className="text-xs text-[#496845] font-mono mt-0.5">{user.userCode}</p>
              </div>

              {isAdmin ? (
                <>
                  <Link
                    to="/admin"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#2C190F] hover:bg-[#EBF2EC] hover:text-[#496845]"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#496845]" />
                    Admin Dashboard
                  </Link>
                  <Link
                    to="/admin/products"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#2C190F] hover:bg-[#EBF2EC] hover:text-[#496845]"
                  >
                    <Package className="w-4 h-4 text-[#496845]" />
                    Manage Products
                  </Link>
                  <Link
                    to="/admin/orders"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#2C190F] hover:bg-[#EBF2EC] hover:text-[#496845]"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#496845]" />
                    Manage Orders
                  </Link>
                  <Link
                    to="/admin/customers"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#2C190F] hover:bg-[#EBF2EC] hover:text-[#496845]"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#496845]" />
                    Customer Directory
                  </Link>
                  <Link
                    to="/admin/change-password"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#2C190F] hover:bg-[#EBF2EC] hover:text-[#496845]"
                  >
                    <KeyRound className="w-4 h-4 text-[#496845]" />
                    Change Password
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/cart"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#2C190F] hover:bg-[#EBF2EC] hover:text-[#496845]"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#496845]" />
                    My Shopping Cart ({totalQuantity})
                  </Link>
                  <Link
                    to="/my-orders"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#2C190F] hover:bg-[#EBF2EC] hover:text-[#496845]"
                  >
                    <Package className="w-4 h-4 text-[#496845]" />
                    Order History
                  </Link>
                  <Link
                    to="/change-password"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#2C190F] hover:bg-[#EBF2EC] hover:text-[#496845]"
                  >
                    <KeyRound className="w-4 h-4 text-[#496845]" />
                    Change Password
                  </Link>
                </>
              )}

              <div className="border-t border-[#D9CABE]/40 mt-1 pt-1">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 text-left"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/login"
            className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#2C190F] hover:text-[#496845] transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="hidden sm:inline-flex px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-lg text-[#496845] border border-[#496845] hover:bg-[#EBF2EC] transition-colors"
          >
            Register
          </Link>
        </div>
      )}
    </div>
  );
};

