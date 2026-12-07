import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck, Truck, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService, type DeliveryAddress } from '../services/orderService';
import { PageContainer, LoadingState } from '../components/common/LayoutUtils';
import { queryClient } from '../query/queryClient';

export const CheckoutPage: React.FC = () => {
  const { cart, isLoading: isCartLoading, refreshCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [idempotencyKey] = useState<string>(() => `idemp-${crypto.randomUUID()}`);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [address, setAddress] = useState<DeliveryAddress>({
    recipientName: user?.fullName || '',
    mobile: user?.mobile || '',
    line1: '',
    line2: '',
    city: '',
    state: 'Tamil Nadu',
    postalCode: '',
    country: 'India',
  });

  useEffect(() => {
    if (user) {
      setAddress((prev) => ({
        ...prev,
        recipientName: prev.recipientName || user.fullName || '',
        mobile: prev.mobile || user.mobile || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (!isCartLoading && (!cart || !cart.items || cart.items.length === 0)) {
      navigate('/cart');
    }
  }, [cart, isCartLoading, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Form validations
    if (!address.recipientName.trim()) {
      setErrorMessage('Recipient name is required');
      return;
    }
    if (!/^\+?[0-9]{10,15}$/.test(address.mobile.replace(/\s+/g, ''))) {
      setErrorMessage('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!address.line1.trim()) {
      setErrorMessage('Address line 1 is required');
      return;
    }
    if (!address.city.trim()) {
      setErrorMessage('City is required');
      return;
    }
    if (!address.state.trim()) {
      setErrorMessage('State is required');
      return;
    }
    if (!address.postalCode.trim() || address.postalCode.length < 5) {
      setErrorMessage('Please enter a valid postal code');
      return;
    }

    try {
      setSubmitting(true);
      const order = await orderService.createOrder({
        idempotencyKey,
        deliveryAddress: {
          recipientName: address.recipientName.trim(),
          mobile: address.mobile.trim(),
          line1: address.line1.trim(),
          line2: address.line2?.trim() || undefined,
          city: address.city.trim(),
          state: address.state.trim(),
          postalCode: address.postalCode.trim(),
          country: address.country || 'India',
        },
      });

      await refreshCart();
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      navigate(`/my-orders/${order.id}`, { state: { justPlaced: true, orderNumber: order.orderNumber } });
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to place order. Please check details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (isCartLoading && !cart) {
    return (
      <div className="py-24 bg-[#F8F6F0]">
        <LoadingState message="Preparing checkout..." />
      </div>
    );
  }

  const items = cart?.items || [];
  const subtotal = cart?.subtotal || 0;

  return (
    <div className="py-12 bg-[#F8F6F0] min-h-[75vh]">
      <PageContainer>
        {/* Header Breadcrumbs */}
        <div className="mb-8 flex items-center justify-between border-b border-[#D9CABE] pb-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
              Final Step
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F]">
              Checkout & Delivery Details
            </h1>
          </div>
          <Link
            to="/cart"
            className="inline-flex items-center text-sm font-semibold text-[#496845] hover:text-[#2C190F] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            <span>Back to Cart</span>
          </Link>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-600" />
            <div>
              <p className="font-semibold">Unable to process order</p>
              <p>{errorMessage}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Address Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#D9CABE] p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#EBE4D8]">
              <Truck className="w-5 h-5 text-[#496845]" />
              <h2 className="font-serif text-xl font-bold text-[#2C190F]">
                Shipping & Delivery Address
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    Recipient Full Name *
                  </label>
                  <input
                    type="text"
                    name="recipientName"
                    required
                    value={address.recipientName}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#2D4739] text-sm"
                    placeholder="e.g. Aadhya Kannan"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    Contact Mobile Number *
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    required
                    value={address.mobile}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#2D4739] text-sm"
                    placeholder="10-digit mobile"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Address Line 1 (Street, Building) *
                </label>
                <input
                  type="text"
                  name="line1"
                  required
                  value={address.line1}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#2D4739] text-sm"
                  placeholder="Street address, P.O. box, company name"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Address Line 2 (Apartment, Suite, Unit - Optional)
                </label>
                <input
                  type="text"
                  name="line2"
                  value={address.line2}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#2D4739] text-sm"
                  placeholder="Apartment, suite, unit, building, floor, etc."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={address.city}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#2D4739] text-sm"
                    placeholder="e.g. Coimbatore"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    required
                    value={address.state}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#2D4739] text-sm"
                    placeholder="e.g. Tamil Nadu"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    required
                    maxLength={10}
                    value={address.postalCode}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#2D4739] text-sm"
                    placeholder="6 digits"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  disabled
                  value={address.country}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-600 text-sm"
                />
              </div>

              <div className="pt-4 border-t border-[#EBE4D8]">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 font-semibold text-base py-3.5 px-6 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white transition-colors shadow-sm disabled:opacity-50"
                >
                  <ShieldCheck className="w-5 h-5" />
                  <span>{submitting ? 'Placing Order...' : 'Confirm & Place Order'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Cart Items Summary */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#D9CABE] p-6 sm:p-7 shadow-xs">
            <h2 className="font-serif text-xl font-bold text-[#2C190F] mb-4 pb-3 border-b border-[#EBE4D8]">
              Order Summary ({items.length} items)
            </h2>

            <div className="divide-y divide-[#EBE4D8] max-h-72 overflow-y-auto pr-1 mb-4">
              {items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.imageUrl || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80'}
                      alt={item.productName}
                      className="w-12 h-12 rounded-lg object-cover bg-stone-100 border border-stone-200 shrink-0"
                    />
                    <div>
                      <p className="font-semibold text-stone-900 leading-tight">{item.productName}</p>
                      <p className="text-xs text-stone-500">
                        Qty: {item.quantity} × ₹{item.unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        {item.gstPercentage !== undefined && (
                          <span className="ml-1 text-[11px] text-stone-400">
                            ({item.gstPercentage}% {item.gstMode === 'GST_EXCLUDED' ? '+ GST' : 'Incl.'})
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="font-bold text-stone-900 font-serif">
                    ₹{(item.totalPrice ?? item.lineTotal ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 text-sm text-stone-600 pt-3 border-t border-[#EBE4D8] mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">
                  ₹{subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              {cart?.totalTaxableAmount !== undefined && (
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Taxable Value</span>
                  <span className="font-medium text-stone-800">
                    ₹{cart.totalTaxableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}
              {cart?.totalGstAmount !== undefined && (
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Total GST</span>
                  <span className="font-medium text-stone-800">
                    ₹{cart.totalGstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Standard Delivery</span>
                <span className="text-emerald-700 font-semibold">FREE</span>
              </div>
              <div className="pt-2 border-t border-[#EBE4D8] flex justify-between items-baseline">
                <span className="font-serif font-bold text-base text-[#2C190F]">Total Payable</span>
                <span className="font-serif font-bold text-2xl text-[#2D4739]">
                  ₹{(cart?.grandTotal || subtotal).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-[#FAF6ED] p-4 text-xs text-stone-600 space-y-2 border border-[#D9CABE]/60">
              <div className="flex items-center gap-1.5 font-bold text-[#2C190F]">
                <CheckCircle2 className="w-4 h-4 text-[#496845]" />
                <span>Idempotent Submission Protected</span>
              </div>
              <p>Your order is cryptographically tagged to avoid accidental duplicate charges or double orders.</p>
            </div>
          </div>
        </div>
      </PageContainer>
    </div>
  );
};

