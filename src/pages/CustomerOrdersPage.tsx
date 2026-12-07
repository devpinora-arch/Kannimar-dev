import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, ShoppingBag, Clock } from 'lucide-react';
import { orderService, type OrderListResponse } from '../services/orderService';
import { PageContainer, LoadingState, ErrorState } from '../components/common/LayoutUtils';

export const CustomerOrdersPage: React.FC = () => {
  const [data, setData] = useState<OrderListResponse | null>(null);
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'My Orders | KANNIMAR';

    const fetchOrders = async () => {
      try {
        setIsLoading(true);
        const res = await orderService.getMyOrders(page, 10);
        setData(res);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to load order history');
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [page]);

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
      <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${s.bg} ${s.text}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  return (
    <div className="py-12 bg-[#F8F6F0] min-h-[75vh]">
      <PageContainer>
        {/* Header */}
        <div className="mb-8 border-b border-[#D9CABE] pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
              Account Activity
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C190F]">
              My Orders
            </h1>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center text-sm font-semibold text-[#496845] hover:text-[#2C190F] transition-colors"
          >
            <ShoppingBag className="w-4 h-4 mr-1.5" />
            <span>Order More Products</span>
          </Link>
        </div>

        {isLoading ? (
          <div className="py-16">
            <LoadingState message="Fetching your orders..." />
          </div>
        ) : error ? (
          <div className="py-16">
            <ErrorState message={error} onRetry={() => setPage(1)} />
          </div>
        ) : !data || data.orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#D9CABE] max-w-lg mx-auto shadow-xs">
            <Package className="w-16 h-16 text-[#496845] mx-auto mb-4 opacity-80" />
            <h2 className="font-serif text-2xl font-bold text-[#2C190F] mb-2">No orders placed yet</h2>
            <p className="text-stone-600 text-sm mb-6">
              When you complete an order, its details and delivery progress will be tracked here.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-semibold text-sm py-3 px-6 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white transition-colors shadow-sm"
            >
              <span>Explore Products</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-[#D9CABE] shadow-xs divide-y divide-[#EBE4D8] overflow-hidden">
              {data.orders.map((ord) => (
                <Link
                  key={ord.id}
                  to={`/my-orders/${ord.id}`}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF6ED] transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FAF6ED] border border-[#D9CABE]/60 text-[#496845] flex items-center justify-center shrink-0 group-hover:bg-[#496845] group-hover:text-white transition-colors">
                      <Package className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-base text-[#2C190F]">
                          {ord.orderNumber}
                        </span>
                        {getStatusBadge(ord.status)}
                        {ord.paymentStatus && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              ord.paymentStatus === 'PAID'
                                ? 'bg-emerald-100 text-emerald-800'
                                : ord.paymentStatus === 'PARTIALLY_PAID'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            {ord.paymentStatus.replace('_', ' ')}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-stone-500 mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                        <span>•</span>
                        <span>{ord.itemCount} {ord.itemCount === 1 ? 'item' : 'items'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 pt-3 sm:pt-0 border-t sm:border-0 border-stone-100">
                    <div className="text-left sm:text-right">
                      <span className="text-xs text-stone-500 block">Total Amount</span>
                      <span className="font-serif font-bold text-lg text-[#2D4739]">
                        ₹{ord.totalAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-stone-400 group-hover:text-[#2C190F] group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {data.totalPages > 1 && (
              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-4 py-2 rounded-lg border border-stone-300 text-sm font-semibold disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-xs text-stone-600">
                  Page {data.currentPage} of {data.totalPages}
                </span>
                <button
                  type="button"
                  disabled={page >= data.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-4 py-2 rounded-lg border border-stone-300 text-sm font-semibold disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </PageContainer>
    </div>
  );
};

