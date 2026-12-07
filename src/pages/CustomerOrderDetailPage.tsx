import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Package,
  MapPin,
  AlertTriangle,
  Receipt,
} from 'lucide-react';
import { orderService, type OrderDetails } from '../services/orderService';
import { PageContainer, LoadingState, ErrorState } from '../components/common/LayoutUtils';

export const CustomerOrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const state = location.state as { justPlaced?: boolean; orderNumber?: string } | null;

  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    document.title = `Order Details | KANNIMAR`;

    const fetchDetails = async () => {
      try {
        setIsLoading(true);
        const res = await orderService.getMyOrderDetails(id);
        setOrder(res);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch order details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (isLoading) {
    return (
      <div className="py-24 bg-[#F8F6F0]">
        <LoadingState message="Loading order details..." />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="py-24 bg-[#F8F6F0]">
        <PageContainer>
          <ErrorState message={error || 'Order not found'} onRetry={() => window.location.reload()} />
        </PageContainer>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const map: Record<string, { bg: string; text: string }> = {
      INITIATED: { bg: 'bg-amber-100', text: 'text-amber-800' },
      CONFIRMED: { bg: 'bg-blue-100', text: 'text-blue-800' },
      READY_TRANSIT: { bg: 'bg-purple-100', text: 'text-purple-800' },
      SHIPPED: { bg: 'bg-indigo-100', text: 'text-indigo-800' },
      CLOSED: { bg: 'bg-emerald-100', text: 'text-emerald-800' },
      CANCELLED: { bg: 'bg-red-100', text: 'text-red-800' },
    };
    const s = map[status] || { bg: 'bg-stone-100', text: 'text-stone-800' };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${s.bg} ${s.text}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  const steps = ['INITIATED', 'CONFIRMED', 'READY_TRANSIT', 'SHIPPED', 'CLOSED'];
  const currentStepIndex = steps.indexOf(order.status);
  const isCancelled = order.status === 'CANCELLED';

  return (
    <div className="py-12 bg-[#F8F6F0] min-h-[75vh]">
      <PageContainer>
        {/* Navigation & Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Link
            to="/my-orders"
            className="inline-flex items-center text-sm font-semibold text-[#496845] hover:text-[#2C190F] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            <span>Back to All Orders</span>
          </Link>
          <span className="text-xs text-stone-500">
            Placed on {new Date(order.createdAt).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>

        {/* Success Banner if redirected from checkout */}
        {state?.justPlaced && (
          <div className="mb-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h2 className="font-serif text-lg font-bold">Order Placed Successfully!</h2>
                <p className="text-sm text-emerald-800 mt-1">
                  Thank you for your order. We have received your purchase under reference{' '}
                  <strong className="font-mono">{order.orderNumber}</strong>. Our logistics team will review and process your dispatch.
                </p>
              </div>
            </div>
            <Link
              to="/my-orders"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white text-xs font-semibold shrink-0 shadow-xs transition-colors"
            >
              <Package className="w-4 h-4" />
              <span>View Orders</span>
            </Link>
          </div>
        )}

        {/* Order Header Card */}
        <div className="bg-white rounded-2xl border border-[#D9CABE] p-6 sm:p-8 shadow-xs mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
              Order Reference
            </span>
            <div className="flex items-center gap-3">
              <h1 className="font-mono text-2xl sm:text-3xl font-bold text-[#2C190F]">
                {order.orderNumber}
              </h1>
              {getStatusBadge(order.status)}
            </div>
            <p className="text-xs text-stone-500 mt-2">
              Customer: <span className="font-semibold text-stone-900">{order.deliveryAddress?.recipientName || order.customerName || 'Verified Customer'}</span>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-left md:text-right">
              <span className="text-xs uppercase font-bold tracking-wider text-stone-500 block mb-0.5">
                Total Payable
              </span>
              <span className="font-serif font-bold text-2xl text-[#2D4739]">
                ₹{order.totalAmount.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

        {/* Order Timeline Progress */}
        <div className="bg-white rounded-2xl border border-[#D9CABE] p-6 sm:p-8 shadow-xs mb-8">
          <h2 className="font-serif text-lg font-bold text-[#2C190F] mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#496845]" />
            <span>Order Progress Timeline</span>
          </h2>

          {isCancelled ? (
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">This order was cancelled</p>
                {order.cancellationRemark && (
                  <p className="text-sm mt-1">
                    <strong>Reason:</strong> {order.cancellationRemark}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="overflow-x-auto pb-4">
                <div className="flex items-center justify-between min-w-[500px]">
                  {steps.map((st, idx) => {
                    const isPassed = currentStepIndex >= idx;
                    const isCurrent = currentStepIndex === idx;

                    return (
                      <div key={st} className="flex-1 flex flex-col items-center relative">
                        {idx > 0 && (
                          <div
                            className={`absolute top-4 -left-1/2 w-full h-1 -z-0 ${
                              isPassed ? 'bg-[#2D4739]' : 'bg-stone-200'
                            }`}
                          />
                        )}
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs relative z-10 ${
                            isCurrent
                              ? 'bg-[#2D4739] text-white ring-4 ring-[#2D4739]/20'
                              : isPassed
                              ? 'bg-[#496845] text-white'
                              : 'bg-stone-200 text-stone-500'
                          }`}
                        >
                          {isPassed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                        </div>
                        <span
                          className={`text-xs mt-2 text-center uppercase tracking-wider font-semibold ${
                            isCurrent ? 'text-[#2D4739]' : isPassed ? 'text-stone-800' : 'text-stone-400'
                          }`}
                        >
                          {st.replace('_', ' ')}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Status History Logs */}
          {order.statusHistory && order.statusHistory.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#EBE4D8]">
              <h3 className="text-xs uppercase font-bold tracking-wider text-stone-500 mb-3">
                Tracking Updates
              </h3>
              <ul className="space-y-2 text-xs text-stone-600">
                {order.statusHistory.map((hist) => (
                  <li key={hist.id} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#496845] mt-1.5 shrink-0" />
                    <div>
                      <span className="font-semibold text-stone-900">{hist.toStatus.replace('_', ' ')}</span>
                      {hist.remark && <span className="text-stone-600"> — {hist.remark}</span>}
                      <span className="text-stone-400 ml-2">
                        ({new Date(hist.createdAt).toLocaleString('en-IN')})
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 2 Columns: Items & Address */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Order Items */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#D9CABE] p-6 sm:p-8 shadow-xs">
            <h2 className="font-serif text-lg font-bold text-[#2C190F] mb-4 pb-3 border-b border-[#EBE4D8] flex items-center gap-2">
              <Package className="w-5 h-5 text-[#496845]" />
              <span>Items in this Order ({order.items.length})</span>
            </h2>

            <div className="divide-y divide-[#EBE4D8]">
              {order.items.map((item) => (
                <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={item.imageUrl || 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80'}
                      alt={item.productName}
                      className="w-16 h-16 rounded-xl object-cover bg-stone-100 border border-stone-200 shrink-0"
                    />
                    <div>
                      <span className="text-[11px] font-mono text-stone-500 uppercase">{item.productCode}</span>
                      <h3 className="font-serif font-bold text-[#2C190F] text-base">{item.productName}</h3>
                      <p className="text-xs text-stone-600">
                        Qty: <span className="font-semibold text-stone-900">{item.quantity}</span> × ₹{item.unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        {item.gstPercentageSnapshot !== null && item.gstPercentageSnapshot !== undefined && (
                          <span className="ml-1 text-[11px] text-stone-500">
                            ({item.gstPercentageSnapshot}% {item.gstModeSnapshot === 'GST_EXCLUDED' ? '+ GST' : 'Incl.'})
                          </span>
                        )}
                        {item.hsnCodeSnapshot && (
                          <span className="ml-1.5 font-mono text-[10px] text-stone-400">
                            HSN: {item.hsnCodeSnapshot}
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="font-serif font-bold text-base text-[#2D4739] text-right">
                    <div>₹{item.totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                    {item.taxableAmount !== null && item.taxableAmount !== undefined && (
                      <div className="text-[10px] text-stone-400 font-sans font-normal">
                        Taxable: ₹{item.taxableAmount.toFixed(2)} | GST: ₹{item.gstAmount?.toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#EBE4D8] space-y-2 text-sm">
              <div className="flex justify-between items-center text-stone-600">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">
                  ₹{order.subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              {order.totalTaxableAmount !== null && order.totalTaxableAmount !== undefined && (
                <div className="flex justify-between items-center text-xs text-stone-500">
                  <span>Total Taxable Amount</span>
                  <span className="font-medium text-stone-700">
                    ₹{order.totalTaxableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}
              {order.totalGstAmount !== null && order.totalGstAmount !== undefined && (
                <div className="flex justify-between items-center text-xs text-stone-500">
                  <span>Total GST Snapshot</span>
                  <span className="font-medium text-stone-700">
                    ₹{order.totalGstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-stone-100 flex justify-between items-baseline">
                <span className="font-semibold text-stone-800 text-base">Grand Total</span>
                <span className="font-serif font-bold text-2xl text-[#2D4739]">
                  ₹{order.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Address & Invoicing */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-[#D9CABE] p-6 shadow-xs">
              <h2 className="font-serif text-lg font-bold text-[#2C190F] mb-4 pb-3 border-b border-[#EBE4D8] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#496845]" />
                <span>Delivery Address</span>
              </h2>

              {order.deliveryAddress ? (
                <div className="text-sm text-stone-700 space-y-1">
                  <p className="font-bold text-stone-900 text-base">{order.deliveryAddress.recipientName}</p>
                  <p className="text-xs text-stone-500 font-mono">Mobile: {order.deliveryAddress.mobile}</p>
                  <p className="pt-2">{order.deliveryAddress.line1}</p>
                  {order.deliveryAddress.line2 && <p>{order.deliveryAddress.line2}</p>}
                  <p>
                    {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.postalCode}
                  </p>
                  <p className="text-stone-500 font-medium">{order.deliveryAddress.country || 'India'}</p>
                </div>
              ) : (
                <p className="text-xs text-stone-500 italic">No address snapshot recorded</p>
              )}
            </div>

            {/* Payments if any */}
            {order.payments && order.payments.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#D9CABE] p-6 shadow-xs">
                <h2 className="font-serif text-lg font-bold text-[#2C190F] mb-4 pb-3 border-b border-[#EBE4D8] flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-[#496845]" />
                  <span>Payment Information</span>
                </h2>

                <div className="space-y-3">
                  {order.payments.map((pmt) => (
                    <div key={pmt.id} className="text-xs space-y-1 border-b border-stone-100 pb-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-stone-900">{pmt.paymentMethod}</span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          pmt.status === 'VERIFIED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : pmt.status === 'REJECTED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          {pmt.status}
                        </span>
                      </div>
                      <p className="text-stone-500 font-mono">Ref: {pmt.referenceNumber}</p>
                      <p className="font-semibold text-stone-800">Amount: ₹{pmt.amount.toLocaleString('en-IN')}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </div>
  );
};
