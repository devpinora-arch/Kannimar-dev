import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Trash2, Plus, Minus, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PageContainer, LoadingState } from '../components/common/LayoutUtils';

export const CartPage: React.FC = () => {
  const { cart, itemCount, isLoading, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (isLoading && !cart) {
    return (
      <div className="py-24 bg-[#F8F6F0]">
        <LoadingState message="Loading your shopping cart..." />
      </div>
    );
  }

  const items = cart?.items || [];

  return (
    <div className="py-12 bg-[#F8F6F0] min-h-[75vh]">
      <PageContainer>
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#D9CABE] pb-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
              Customer Order Basket
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F]">
              Shopping Cart {itemCount > 0 && `(${itemCount} ${itemCount === 1 ? 'item' : 'items'})`}
            </h1>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center text-sm font-semibold text-[#496845] hover:text-[#2C190F] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#D9CABE] max-w-xl mx-auto my-8 shadow-xs">
            <div className="w-16 h-16 rounded-full bg-[#FAF6ED] text-[#496845] flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#2C190F] mb-2">Your cart is empty</h2>
            <p className="text-stone-600 text-sm mb-6 leading-relaxed">
              Explore our selection of premium botanical powders, cold-pressed oils, and spices to add to your order.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 font-semibold text-sm py-3 px-6 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white transition-colors shadow-sm"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 bg-white rounded-2xl border border-[#D9CABE] shadow-xs divide-y divide-[#EBE4D8] overflow-hidden">
              {items.map((item) => (
                <div key={item.id} className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <img
                      src={item.imageUrl || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80'}
                      alt={item.productName}
                      className="w-20 h-20 rounded-xl object-cover bg-stone-100 shrink-0 border border-stone-200"
                    />
                    <div>
                      <span className="text-[11px] font-mono text-stone-500 uppercase">{item.productCode}</span>
                      <h3 className="font-serif text-lg font-bold text-[#2C190F] leading-tight mb-1">
                        {item.productName}
                      </h3>
                      <p className="text-xs text-stone-600">
                        Unit Price: <span className="font-semibold text-stone-900">₹{item.unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                      </p>
                      <p className="text-[11px] text-stone-500 font-medium">
                        {item.gstMode === 'GST_EXCLUDED'
                          ? `+ ${item.gstPercentage || 5}% GST`
                          : `Incl. ${item.gstPercentage || 5}% GST`}
                        {item.hsnCode && <span className="ml-1.5 font-mono text-[10px] text-stone-400">HSN: {item.hsnCode}</span>}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-[#D9CABE] rounded-lg bg-[#FAF6ED] p-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1 || isLoading}
                        className="p-1.5 hover:bg-white rounded text-stone-700 disabled:opacity-40"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center font-bold text-sm text-stone-900">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={isLoading}
                        className="p-1.5 hover:bg-white rounded text-stone-700"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Total Price for line item */}
                    <div className="text-right min-w-[90px]">
                      <div className="font-serif font-bold text-base text-[#2D4739]">
                        ₹{(item.totalPrice ?? item.lineTotal ?? 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      {item.taxableAmount !== undefined && (
                        <div className="text-[10px] text-stone-400">
                          Taxable: ₹{item.taxableAmount.toFixed(2)}
                        </div>
                      )}
                    </div>

                    {/* Remove Action */}
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-400 hover:text-red-600 p-2 transition-colors disabled:opacity-40"
                      disabled={isLoading}
                      title="Remove product"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Column */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-[#D9CABE] p-6 sm:p-7 shadow-xs">
              <h2 className="font-serif text-xl font-bold text-[#2C190F] mb-4 pb-3 border-b border-[#EBE4D8]">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm text-stone-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-900">
                    ₹{(cart?.subtotal || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                {cart?.totalTaxableAmount !== undefined && (
                  <div className="flex justify-between text-xs text-stone-500">
                    <span>Taxable Amount</span>
                    <span className="font-medium text-stone-800">
                      ₹{cart.totalTaxableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                {cart?.totalGstAmount !== undefined && (
                  <div className="flex justify-between text-xs text-stone-500">
                    <span>Estimated GST</span>
                    <span className="font-medium text-stone-800">
                      ₹{cart.totalGstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Shipping</span>
                  <span className="text-emerald-700 font-medium">Free</span>
                </div>
                <div className="pt-3 border-t border-[#EBE4D8] flex justify-between items-baseline">
                  <span className="font-serif font-bold text-lg text-[#2C190F]">Total Amount</span>
                  <span className="font-serif font-bold text-2xl text-[#2D4739]">
                    ₹{(cart?.grandTotal || cart?.subtotal || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full inline-flex items-center justify-center gap-2 font-semibold text-sm py-3.5 px-6 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white transition-colors shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-4 p-3 rounded-xl bg-[#FAF6ED] border border-[#D9CABE]/50 text-xs text-stone-600 text-center">
                🔒 Secure order processing with direct official dispatch
              </div>
            </div>
          </div>
        )}
      </PageContainer>
    </div>
  );
};

