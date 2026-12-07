import React, { useEffect, useState } from 'react';
import { Search, Eye, MapPin, Package, X, Calendar, Phone, Mail } from 'lucide-react';
import {
  adminService,
  type AdminCustomersListResponse,
  type CustomerDetail,
} from '../../services/adminService';
import { LoadingState, ErrorState } from '../../components/common/LayoutUtils';

export const AdminCustomersPage: React.FC = () => {
  const [data, setData] = useState<AdminCustomersListResponse | null>(null);
  const [page, setPage] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Detail Modal
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [customerDetail, setCustomerDetail] = useState<CustomerDetail | null>(null);
  const [customerOrders, setCustomerOrders] = useState<any[]>([]);
  const [detailLoading, setDetailLoading] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const loadCustomers = async () => {
    try {
      setIsLoading(true);
      const res = await adminService.getCustomers({
        page,
        limit: 10,
        search: debouncedSearch.trim() || undefined,
      });
      setData(res);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to load customers');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    document.title = 'Customer Accounts | KANNIMAR Admin';
    loadCustomers();
  }, [page, debouncedSearch]);

  const handleOpenDetail = async (id: string) => {
    setSelectedCustomerId(id);
    try {
      setDetailLoading(true);
      const [detail, orders] = await Promise.all([
        adminService.getCustomerById(id),
        adminService.getCustomerOrders(id, 1, 10),
      ]);
      setCustomerDetail(detail);
      setCustomerOrders(orders.orders || orders || []);
    } catch (err: any) {
      alert(err.message || 'Failed to load customer profile');
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
          Client Directory
        </span>
        <h1 className="font-serif text-3xl font-bold text-[#2C190F]">
          Customer Accounts
        </h1>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 shadow-xs">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, mobile, email, or customer code..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#2D4739]"
          />
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="py-20 bg-white rounded-2xl border border-stone-200/80">
          <LoadingState message="Loading customers..." />
        </div>
      ) : error ? (
        <div className="py-20 bg-white rounded-2xl border border-stone-200/80">
          <ErrorState message={error} onRetry={loadCustomers} />
        </div>
      ) : !data || data.customers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200/80 p-12 text-center text-stone-500 text-sm">
          No registered customer accounts found.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-stone-700">
              <thead className="bg-[#FAF8F5] text-[11px] font-bold uppercase tracking-wider text-stone-500 border-b border-stone-100">
                <tr>
                  <th className="py-3 px-6">Customer Code</th>
                  <th className="py-3 px-6">Name</th>
                  <th className="py-3 px-6">Contact Details</th>
                  <th className="py-3 px-6">Joined Date</th>
                  <th className="py-3 px-6 text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-sans">
                {data.customers.map((c) => (
                  <tr key={c.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-6 font-mono font-bold text-stone-900 text-xs">
                      {c.customerCode || 'N/A'}
                    </td>
                    <td className="py-3.5 px-6 font-medium text-stone-900">
                      {c.fullName}
                    </td>
                    <td className="py-3.5 px-6 text-xs text-stone-600">
                      <div className="flex flex-col">
                        <span className="font-mono">{c.mobile}</span>
                        {c.email && <span className="text-stone-400">{c.email}</span>}
                      </div>
                    </td>
                    <td className="py-3.5 px-6 text-xs text-stone-500">
                      {new Date(c.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => handleOpenDetail(c.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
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
                Page {data.currentPage} of {data.totalPages} ({data.totalRecords} total customers)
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

      {/* Detail Modal */}
      {selectedCustomerId && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-xl border border-stone-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-100">
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Customer Dossier
              </h3>
              <button onClick={() => setSelectedCustomerId(null)} className="text-stone-400 hover:text-stone-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {detailLoading || !customerDetail ? (
              <div className="py-12">
                <LoadingState message="Loading customer profile..." />
              </div>
            ) : (
              <div className="space-y-6">
                {/* Profile Card */}
                <div className="p-4 rounded-xl bg-[#FAF8F5] border border-stone-200/80">
                  <div className="flex items-baseline justify-between mb-2">
                    <h4 className="font-serif text-lg font-bold text-stone-900">
                      {customerDetail.fullName}
                    </h4>
                    <span className="font-mono text-xs font-bold text-[#2D4739] bg-[#2D4739]/10 px-2 py-0.5 rounded">
                      {customerDetail.customerCode}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-600">
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-stone-400" />
                      <span className="font-mono">{customerDetail.mobile}</span>
                    </div>
                    {customerDetail.email && (
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-stone-400" />
                        <span>{customerDetail.email}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-stone-400" />
                      <span>Registered: {new Date(customerDetail.createdAt).toLocaleDateString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* Addresses */}
                <div>
                  <h5 className="font-bold text-xs uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#496845]" />
                    <span>Saved Addresses ({customerDetail.addresses?.length || 0})</span>
                  </h5>
                  {!customerDetail.addresses || customerDetail.addresses.length === 0 ? (
                    <p className="text-xs text-stone-400 italic">No saved addresses on file.</p>
                  ) : (
                    <div className="space-y-2">
                      {customerDetail.addresses.map((a) => (
                        <div key={a.id} className="p-3 rounded-lg border border-stone-200 text-xs text-stone-700">
                          <p className="font-bold text-stone-900">{a.recipientName} ({a.mobile})</p>
                          <p>{a.line1}{a.line2 ? `, ${a.line2}` : ''}</p>
                          <p>{a.city}, {a.state} - {a.postalCode}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Order History */}
                <div>
                  <h5 className="font-bold text-xs uppercase tracking-wider text-stone-500 mb-2 flex items-center gap-1.5">
                    <Package className="w-4 h-4 text-[#496845]" />
                    <span>Order Transactions ({customerOrders.length})</span>
                  </h5>
                  {customerOrders.length === 0 ? (
                    <p className="text-xs text-stone-400 italic">No previous orders found for this customer.</p>
                  ) : (
                    <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden text-xs">
                      {customerOrders.map((ord: any) => (
                        <div key={ord.id} className="p-3 flex items-center justify-between hover:bg-stone-50">
                          <div>
                            <span className="font-mono font-bold text-stone-900">{ord.orderNumber}</span>
                            <span className="text-stone-400 ml-2">
                              {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-serif font-bold text-stone-900">
                              ₹{Number(ord.totalAmount).toLocaleString('en-IN')}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-100 text-stone-700 uppercase">
                              {ord.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-stone-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedCustomerId(null)}
                    className="px-4 py-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
