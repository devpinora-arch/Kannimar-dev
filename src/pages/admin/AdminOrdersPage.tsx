import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Eye } from 'lucide-react';
import {
  orderService,
  type OrderListResponse,
} from '../../services/orderService';
import { LoadingState, ErrorState } from '../../components/common/LayoutUtils';

export const AdminOrdersPage: React.FC = () => {
  const [data, setData] = useState<OrderListResponse | null>(null);
  const [page, setPage] = useState<number>(1);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      const res = await orderService.getAdminOrders({
        page,
        limit: 10,
        status: statusFilter === 'all' ? undefined : statusFilter,
        search: debouncedSearch.trim() || undefined,
      });
      setData(res);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load admin orders');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    document.title = 'Order Processing | KANNIMAR Admin';
    loadOrders();
  }, [page, statusFilter, debouncedSearch]);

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
      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${s.bg} ${s.text}`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
          Fulfillment Desk
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#2C190F]">
          Order Management
        </h1>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by order number or customer..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#2D4739]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 self-start md:self-auto">
          <Filter className="w-3.5 h-3.5 text-stone-400 mr-1" />
          {['all', 'INITIATED', 'CONFIRMED', 'READY_TRANSIT', 'SHIPPED', 'CLOSED', 'CANCELLED'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => {
                setStatusFilter(st);
                setPage(1);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === st
                  ? 'bg-[#2D4739] text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {st === 'all' ? 'All' : st.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      {isLoading ? (
        <div className="py-20 bg-white rounded-2xl border border-stone-200/80">
          <LoadingState message="Loading orders..." />
        </div>
      ) : error ? (
        <div className="py-20 bg-white rounded-2xl border border-stone-200/80">
          <ErrorState message={error} onRetry={loadOrders} />
        </div>
      ) : !data || data.orders.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200/80 p-12 text-center text-stone-500 text-sm">
          No orders match the selected filters.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-stone-700">
              <thead className="bg-[#FAF8F5] text-[11px] font-bold uppercase tracking-wider text-stone-500 border-b border-stone-100">
                <tr>
                  <th className="py-3 px-6">Order Number</th>
                  <th className="py-3 px-6">Customer</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Amount</th>
                  <th className="py-3 px-6">Date</th>
                  <th className="py-3 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-sans">
                {data.orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-6 font-mono font-bold text-stone-900 text-xs">
                      {ord.orderNumber}
                    </td>
                    <td className="py-3.5 px-6 font-medium text-stone-900">
                      {ord.customerName || 'Customer'}
                    </td>
                    <td className="py-3.5 px-6">
                      {getStatusBadge(ord.status)}
                    </td>
                    <td className="py-3.5 px-6 text-right font-serif font-bold text-stone-900">
                      ₹{ord.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-6 text-xs text-stone-500">
                      {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <Link
                        to={`/admin/orders/${ord.id}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Manage</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="p-4 border-t border-stone-100 flex items-center justify-between">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-xs text-stone-500">
                Page {data.currentPage} of {data.totalPages} ({data.totalRecords} total orders)
              </span>
              <button
                type="button"
                disabled={page >= data.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
