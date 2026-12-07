import React, { useEffect, useState } from 'react';
import {
  Search,
  Eye,
  Edit2,
  Filter,
  RotateCcw,
  CheckCircle,
  XCircle,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  X,
  FileText,
  User,
  FlaskConical,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  sampleRequestAdminService,
  type SampleRequestItem,
  type PaginatedSampleRequestsResponse,
  type UpdateSampleRequestPayload,
} from '../../services/sampleRequestAdminService';
import { LoadingState, ErrorState } from '../../components/common/LayoutUtils';

export const AdminSampleRequestsPage: React.FC = () => {
  const queryClient = useQueryClient();

  // Filter & Pagination States
  const [page, setPage] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [fromDate, setFromDate] = useState<string>('');
  const [toDate, setToDate] = useState<string>('');

  // Modals
  const [viewItem, setViewItem] = useState<SampleRequestItem | null>(null);
  const [isViewOpen, setIsViewOpen] = useState<boolean>(false);

  const [editItem, setEditItem] = useState<SampleRequestItem | null>(null);
  const [editForm, setEditForm] = useState<UpdateSampleRequestPayload>({});
  const [editError, setEditError] = useState<string | null>(null);
  const [isEditOpen, setIsEditOpen] = useState<boolean>(false);

  // Status Transition Dialog
  const [statusActionItem, setStatusActionItem] = useState<SampleRequestItem | null>(null);
  const [targetStatus, setTargetStatus] = useState<'ACCEPTED' | 'CLOSED' | 'REJECTED' | null>(null);
  const [rejectionReason, setRejectionReason] = useState<string>('');
  const [statusRemarks, setStatusRemarks] = useState<string>('');
  const [statusError, setStatusError] = useState<string | null>(null);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState<boolean>(false);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Query categories
  const { data: categories = [] } = useQuery({
    queryKey: ['sample-categories'],
    queryFn: () => sampleRequestAdminService.getCategories(),
    staleTime: 1000 * 60 * 10,
  });

  // Query Sample Requests with TanStack Query
  const {
    data: sampleData,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<PaginatedSampleRequestsResponse>({
    queryKey: [
      'admin',
      'sample-requests',
      { page, search: debouncedSearch, status: statusFilter, categoryId: categoryFilter, fromDate, toDate },
    ],
    queryFn: () =>
      sampleRequestAdminService.getSampleRequests({
        page,
        limit: 10,
        search: debouncedSearch.trim() || undefined,
        status: statusFilter || undefined,
        categoryId: categoryFilter || undefined,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
      }),
  });

  // Mutations
  const updateMutation = useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: UpdateSampleRequestPayload }) =>
      sampleRequestAdminService.updateSampleRequest(id, payload),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'sample-requests'] });
      setIsEditOpen(false);
      setEditError(null);
      if (viewItem?.id === updated.id) {
        setViewItem(updated);
      }
    },
    onError: (err: any) => {
      setEditError(err.message || 'Failed to update sample request details');
    },
  });

  const statusMutation = useMutation({
    mutationFn: ({
      id,
      status,
      reason,
      remarks,
    }: {
      id: string;
      status: 'ACCEPTED' | 'CLOSED' | 'REJECTED';
      reason?: string;
      remarks?: string;
    }) =>
      sampleRequestAdminService.updateStatus(id, {
        status,
        reason,
        remarks,
      }),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'sample-requests'] });
      setIsStatusDialogOpen(false);
      setStatusActionItem(null);
      setTargetStatus(null);
      setRejectionReason('');
      setStatusRemarks('');
      setStatusError(null);
      if (viewItem?.id === updated.id) {
        // Refresh view item with updated status history
        sampleRequestAdminService.getSampleRequestById(updated.id).then(setViewItem);
      }
    },
    onError: (err: any) => {
      setStatusError(err.message || 'Status transition failed');
    },
  });

  // Reset all filters
  const handleResetFilters = () => {
    setSearchTerm('');
    setDebouncedSearch('');
    setStatusFilter('');
    setCategoryFilter('');
    setFromDate('');
    setToDate('');
    setPage(1);
  };

  // Open View Details Modal
  const handleOpenView = async (item: SampleRequestItem) => {
    try {
      const fullDetail = await sampleRequestAdminService.getSampleRequestById(item.id);
      setViewItem(fullDetail);
      setIsViewOpen(true);
    } catch {
      setViewItem(item);
      setIsViewOpen(true);
    }
  };

  // Open Edit Details Modal
  const handleOpenEdit = (item: SampleRequestItem) => {
    setEditItem(item);
    setEditForm({
      customerName: item.customerName,
      companyName: item.companyName || '',
      email: item.email,
      mobile: item.mobile,
      categoryId: item.categoryId,
      address: item.address || '',
      country: item.country || 'India',
      state: item.state || '',
      city: item.city || '',
      intendedApplication: item.intendedApplication || '',
      adminRemarks: item.adminRemarks || '',
    });
    setEditError(null);
    setIsEditOpen(true);
  };

  // Open Status Transition Dialog
  const handleOpenStatusDialog = (
    item: SampleRequestItem,
    target: 'ACCEPTED' | 'CLOSED' | 'REJECTED',
  ) => {
    setStatusActionItem(item);
    setTargetStatus(target);
    setRejectionReason('');
    setStatusRemarks('');
    setStatusError(null);
    setIsStatusDialogOpen(true);
  };

  const handleConfirmStatus = () => {
    if (!statusActionItem || !targetStatus) return;
    if (targetStatus === 'REJECTED' && !rejectionReason.trim()) {
      setStatusError('Rejection reason is mandatory.');
      return;
    }
    statusMutation.mutate({
      id: statusActionItem.id,
      status: targetStatus,
      reason: rejectionReason.trim() || undefined,
      remarks: statusRemarks.trim() || undefined,
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editItem) return;
    updateMutation.mutate({
      id: editItem.id,
      payload: editForm,
    });
  };

  // Status Badge Helper
  const renderStatusBadge = (status: string) => {
    switch (status) {
      case 'OPEN':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5" />
            OPEN
          </span>
        );
      case 'ACCEPTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <CheckCircle className="w-3.5 h-3.5" />
            ACCEPTED
          </span>
        );
      case 'CLOSED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            CLOSED
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <XCircle className="w-3.5 h-3.5" />
            REJECTED
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-stone-100 text-stone-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
            B2B Commercial Inquiries
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#2C190F] flex items-center gap-3">
            <FlaskConical className="w-8 h-8 text-[#2D4739]" />
            Request Sample Management
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs font-semibold text-stone-700 transition-colors shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {/* Filters Card */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {/* Search */}
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, mobile, email, or request number..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-stone-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#2D4739] placeholder:text-stone-400"
            />
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs bg-white focus:outline-hidden focus:ring-2 focus:ring-[#2D4739]"
            >
              <option value="">All Statuses</option>
              <option value="OPEN">OPEN</option>
              <option value="ACCEPTED">ACCEPTED</option>
              <option value="CLOSED">CLOSED</option>
              <option value="REJECTED">REJECTED</option>
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs bg-white focus:outline-hidden focus:ring-2 focus:ring-[#2D4739]"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Action */}
          <div>
            <button
              type="button"
              onClick={handleResetFilters}
              className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-100 text-xs font-semibold text-stone-600 transition-colors"
            >
              <Filter className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        </div>

        {/* Date Range Row */}
        <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-stone-100 text-xs text-stone-600">
          <span className="font-semibold text-stone-500">Date Range:</span>
          <div className="flex items-center gap-2">
            <label htmlFor="fromDate" className="text-stone-400">
              From:
            </label>
            <input
              id="fromDate"
              type="date"
              value={fromDate}
              onChange={(e) => {
                setFromDate(e.target.value);
                setPage(1);
              }}
              className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs"
            />
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="toDate" className="text-stone-400">
              To:
            </label>
            <input
              id="toDate"
              type="date"
              value={toDate}
              onChange={(e) => {
                setToDate(e.target.value);
                setPage(1);
              }}
              className="px-2.5 py-1.5 rounded-lg border border-stone-200 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-white rounded-2xl border border-stone-200/80 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="py-20">
            <LoadingState message="Loading sample requests..." />
          </div>
        ) : isError ? (
          <div className="p-8">
            <ErrorState
              message={(error as any)?.message || 'Failed to load sample requests.'}
              onRetry={() => refetch()}
            />
          </div>
        ) : sampleData?.items?.length === 0 ? (
          <div className="py-20 text-center">
            <FlaskConical className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="font-serif text-lg font-bold text-stone-700">No Sample Requests Found</h3>
            <p className="text-xs text-stone-400 max-w-sm mx-auto mt-1">
              No commercial sample inquiries matched your current filter criteria.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8F5] text-stone-600 font-bold uppercase tracking-wider border-b border-stone-200">
                <tr>
                  <th className="py-3.5 px-4">Request No</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Customer Name</th>
                  <th className="py-3.5 px-4">Company</th>
                  <th className="py-3.5 px-4">Mobile</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {sampleData?.items?.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#2C190F]">
                      {item.requestNumber}
                    </td>
                    <td className="py-3.5 px-4 text-stone-500 whitespace-nowrap">
                      {new Date(item.createdAt).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-stone-900">
                      {item.customerName}
                    </td>
                    <td className="py-3.5 px-4 text-stone-600">
                      {item.companyName || <span className="text-stone-300">—</span>}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-stone-600">{item.mobile}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2 py-0.5 rounded bg-stone-100 text-[11px] font-medium text-stone-700">
                        {item.categoryName}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {renderStatusBadge(item.status)}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenView(item)}
                          className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-600 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenEdit(item)}
                          className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-600 transition-colors"
                          title="Edit Details"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Status Transition Action Buttons */}
                        {item.status === 'OPEN' && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleOpenStatusDialog(item, 'ACCEPTED')}
                              className="px-2 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-semibold border border-blue-200 transition-colors"
                            >
                              Accept
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenStatusDialog(item, 'REJECTED')}
                              className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-semibold border border-rose-200 transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {item.status === 'ACCEPTED' && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleOpenStatusDialog(item, 'CLOSED')}
                              className="px-2 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-semibold border border-emerald-200 transition-colors"
                            >
                              Close
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenStatusDialog(item, 'REJECTED')}
                              className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-semibold border border-rose-200 transition-colors"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {(item.status === 'CLOSED' || item.status === 'REJECTED') && (
                          <span className="text-[10px] text-stone-400 italic">Terminal</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Controls */}
        {sampleData && sampleData.totalPages > 1 && (
          <div className="p-4 border-t border-stone-200/80 flex items-center justify-between bg-[#FAF8F5]">
            <p className="text-xs text-stone-500">
              Showing page <strong className="font-semibold text-stone-800">{sampleData.page}</strong> of{' '}
              <strong className="font-semibold text-stone-800">{sampleData.totalPages}</strong> ({sampleData.total} requests)
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={sampleData.page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold bg-white hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <button
                type="button"
                disabled={sampleData.page >= sampleData.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-semibold bg-white hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 1. VIEW DETAILS MODAL */}
      {/* ========================================================================= */}
      {isViewOpen && viewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-3xl w-full border border-stone-200 shadow-xl overflow-hidden my-8">
            <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-[#FAF8F5]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EBF2EC] text-[#2D4739] flex items-center justify-center">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#2C190F]">
                    Sample Request: {viewItem.requestNumber}
                  </h3>
                  <span className="text-xs text-stone-500">
                    Logged on {new Date(viewItem.createdAt).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsViewOpen(false)}
                className="p-1 rounded-lg hover:bg-stone-200 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              {/* Status Header */}
              <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#D9CABE] flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider font-bold text-stone-500 block mb-0.5">
                    Lifecycle Status
                  </span>
                  <div className="mt-1">{renderStatusBadge(viewItem.status)}</div>
                </div>
                <div className="text-right text-xs text-stone-500 space-y-0.5">
                  {viewItem.acceptedAt && (
                    <p>
                      Accepted:{' '}
                      <span className="font-semibold text-stone-700">
                        {new Date(viewItem.acceptedAt).toLocaleDateString('en-IN')}
                      </span>
                    </p>
                  )}
                  {viewItem.deliveredAt && (
                    <p>
                      Delivered:{' '}
                      <span className="font-semibold text-emerald-700">
                        {new Date(viewItem.deliveredAt).toLocaleDateString('en-IN')}
                      </span>
                    </p>
                  )}
                  {viewItem.rejectedAt && (
                    <p>
                      Rejected:{' '}
                      <span className="font-semibold text-rose-700">
                        {new Date(viewItem.rejectedAt).toLocaleDateString('en-IN')}
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {/* Rejection Alert if present */}
              {viewItem.rejectionReason && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                  <strong className="block font-bold mb-1 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    Rejection Reason:
                  </strong>
                  <p>{viewItem.rejectionReason}</p>
                </div>
              )}

              {/* Section 1: Customer Contact Coordinates */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 pb-1 border-b border-stone-100 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  Commercial Contact
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-stone-400 block mb-0.5">Contact Name</span>
                    <strong className="font-semibold text-stone-800">{viewItem.customerName}</strong>
                  </div>
                  <div>
                    <span className="text-stone-400 block mb-0.5">Company / Enterprise</span>
                    <span className="font-medium text-stone-700">
                      {viewItem.companyName || 'Not specified'}
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-400 block mb-0.5">Corporate Email</span>
                    <a
                      href={`mailto:${viewItem.email}`}
                      className="text-[#2D4739] hover:underline font-mono"
                    >
                      {viewItem.email}
                    </a>
                  </div>
                  <div>
                    <span className="text-stone-400 block mb-0.5">Mobile / WhatsApp</span>
                    <a
                      href={`tel:${viewItem.mobile}`}
                      className="text-[#2D4739] hover:underline font-mono"
                    >
                      {viewItem.mobile}
                    </a>
                  </div>
                </div>
              </div>

              {/* Section 2: Destination Geography */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 pb-1 border-b border-stone-100 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  Delivery Destination
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-stone-400 block mb-0.5">Country</span>
                    <span className="font-medium text-stone-700">{viewItem.country || 'India'}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block mb-0.5">State / Region</span>
                    <span className="font-medium text-stone-700">{viewItem.state || '—'}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block mb-0.5">City / Town</span>
                    <span className="font-medium text-stone-700">{viewItem.city || '—'}</span>
                  </div>
                  {viewItem.address && (
                    <div className="sm:col-span-3">
                      <span className="text-stone-400 block mb-0.5">Street Address</span>
                      <p className="font-medium text-stone-700">{viewItem.address}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Section 3: Formulation & Product Requirements */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 pb-1 border-b border-stone-100 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  Sample Specifications &amp; Application
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-stone-400 block mb-0.5">Category</span>
                    <span className="font-semibold text-stone-800">{viewItem.categoryName}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block mb-0.5">Target Product</span>
                    <span className="font-semibold text-stone-800">
                      {viewItem.productName || 'General Product Trial'}
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-400 block mb-0.5">Sample Quantity</span>
                    <span className="font-medium text-stone-700">
                      {viewItem.quantity || '250g'} ({viewItem.quantityUnit || 'Grams'})
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-400 block mb-0.5">Intended Application</span>
                    <span className="font-medium text-stone-700">
                      {viewItem.intendedApplication || 'Commercial R&D'}
                    </span>
                  </div>
                  {viewItem.message && (
                    <div className="sm:col-span-2">
                      <span className="text-stone-400 block mb-0.5">
                        Technical Requirements / Notes
                      </span>
                      <p className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-stone-700 font-mono text-[11px] whitespace-pre-wrap">
                        {viewItem.message}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Section 4: Admin Remarks */}
              {viewItem.adminRemarks && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                    Admin Remarks
                  </h4>
                  <p className="p-3 bg-amber-50/60 rounded-xl border border-amber-200 text-xs text-amber-900 whitespace-pre-wrap">
                    {viewItem.adminRemarks}
                  </p>
                </div>
              )}

              {/* Section 5: Status Audit Timeline */}
              {viewItem.statusHistory && viewItem.statusHistory.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 pb-1 border-b border-stone-100 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Status Audit History
                  </h4>
                  <div className="space-y-2.5">
                    {viewItem.statusHistory.map((h) => (
                      <div
                        key={h.id}
                        className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 flex items-start justify-between text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-stone-700">
                              {h.previousStatus ? `${h.previousStatus} → ` : ''}
                              {h.newStatus}
                            </span>
                            <span className="text-[10px] text-stone-400">
                              by {h.adminName || 'System'}
                            </span>
                          </div>
                          {h.remarks && (
                            <p className="text-stone-600 mt-1 text-[11px] italic">
                              &ldquo;{h.remarks}&rdquo;
                            </p>
                          )}
                        </div>
                        <span className="text-[10px] text-stone-400 shrink-0 font-mono">
                          {new Date(h.createdAt).toLocaleString('en-IN', {
                            dateStyle: 'short',
                            timeStyle: 'short',
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-stone-100 flex justify-end gap-2 bg-[#FAF8F5]">
              <button
                type="button"
                onClick={() => setIsViewOpen(false)}
                className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition-colors"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. EDIT DETAILS MODAL */}
      {/* ========================================================================= */}
      {isEditOpen && editItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-stone-200 shadow-xl overflow-hidden my-8">
            <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-[#FAF8F5]">
              <h3 className="font-serif text-lg font-bold text-[#2C190F]">
                Edit Sample Request Details ({editItem.requestNumber})
              </h3>
              <button
                type="button"
                onClick={() => setIsEditOpen(false)}
                className="p-1 rounded-lg hover:bg-stone-200 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-6 space-y-4">
              {editError && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{editError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editForm.customerName || ''}
                    onChange={(e) => setEditForm({ ...editForm, customerName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Company</label>
                  <input
                    type="text"
                    value={editForm.companyName || ''}
                    onChange={(e) => setEditForm({ ...editForm, companyName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={editForm.email || ''}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Mobile / Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={editForm.mobile || ''}
                    onChange={(e) => setEditForm({ ...editForm, mobile: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Category *</label>
                  <select
                    value={editForm.categoryId || ''}
                    onChange={(e) => setEditForm({ ...editForm, categoryId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs bg-white focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Intended Application
                  </label>
                  <input
                    type="text"
                    value={editForm.intendedApplication || ''}
                    onChange={(e) =>
                      setEditForm({ ...editForm, intendedApplication: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">City</label>
                  <input
                    type="text"
                    value={editForm.city || ''}
                    onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">State</label>
                  <input
                    type="text"
                    value={editForm.state || ''}
                    onChange={(e) => setEditForm({ ...editForm, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={editForm.address || ''}
                    onChange={(e) => setEditForm({ ...editForm, address: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Admin Remarks
                  </label>
                  <textarea
                    rows={3}
                    value={editForm.adminRemarks || ''}
                    onChange={(e) => setEditForm({ ...editForm, adminRemarks: e.target.value })}
                    placeholder="Enter internal follow-up notes..."
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-[#2D4739] outline-hidden resize-y"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditOpen(false)}
                  className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateMutation.isPending}
                  className="px-5 py-2 rounded-xl bg-[#ED8619] hover:bg-[#D77611] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs disabled:opacity-50"
                >
                  {updateMutation.isPending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. STATUS TRANSITION DIALOG WITH CONFIRMATION */}
      {/* ========================================================================= */}
      {isStatusDialogOpen && statusActionItem && targetStatus && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full border border-stone-200 shadow-xl overflow-hidden">
            <div className="p-6 border-b border-stone-100 flex items-center justify-between bg-[#FAF8F5]">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h3 className="font-serif text-base font-bold text-[#2C190F]">
                  Confirm Status Change
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsStatusDialogOpen(false)}
                className="p-1 rounded-lg hover:bg-stone-200 text-stone-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {statusError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-2">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>{statusError}</span>
                </div>
              )}

              <p className="text-stone-600">
                Are you sure you want to transition request{' '}
                <strong className="font-mono text-stone-900">{statusActionItem.requestNumber}</strong>{' '}
                from <strong className="font-semibold text-stone-800">{statusActionItem.status}</strong>{' '}
                to <strong className="font-bold text-[#2D4739]">{targetStatus}</strong>?
              </p>

              {/* Mandatory Rejection Reason */}
              {targetStatus === 'REJECTED' && (
                <div>
                  <label className="block font-bold text-stone-800 mb-1">
                    Rejection Reason <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Specify reason (e.g. Insufficient formulation volume, unsupported destination)..."
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-[#2D4739] outline-hidden text-xs"
                  />
                </div>
              )}

              {/* Optional Transition Remarks */}
              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  Transition Remarks (Optional)
                </label>
                <input
                  type="text"
                  value={statusRemarks}
                  onChange={(e) => setStatusRemarks(e.target.value)}
                  placeholder="e.g. Approved for lab dispatch, AWB# tracking..."
                  className="w-full px-3 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-[#2D4739] outline-hidden text-xs"
                />
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsStatusDialogOpen(false)}
                  className="px-4 py-2 rounded-xl border border-stone-300 text-stone-700 font-semibold hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={statusMutation.isPending}
                  onClick={handleConfirmStatus}
                  className={`px-5 py-2 rounded-xl text-white font-semibold flex items-center gap-1.5 shadow-xs disabled:opacity-50 ${
                    targetStatus === 'REJECTED'
                      ? 'bg-rose-600 hover:bg-rose-700'
                      : targetStatus === 'CLOSED'
                      ? 'bg-emerald-600 hover:bg-emerald-700'
                      : 'bg-[#2D4739] hover:bg-[#1E3026]'
                  }`}
                >
                  {statusMutation.isPending ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Updating...
                    </>
                  ) : (
                    `Confirm ${targetStatus}`
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSampleRequestsPage;

