import React, { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Package,
  MapPin,
  User,
  CreditCard,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Edit3,
  RefreshCw,
  Plus,
  ShieldAlert,
} from 'lucide-react';
import {
  orderService,
  type OrderDetails,
  type PaymentRecord,
} from '../../services/orderService';
import { LoadingState, ErrorState } from '../../components/common/LayoutUtils';
import { queryClient } from '../../query/queryClient';

export const AdminOrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Status transition state
  const [selectedNextStatus, setSelectedNextStatus] = useState<string>('');
  const [cancellationRemark, setCancellationRemark] = useState<string>('');
  const [statusUpdating, setStatusUpdating] = useState<boolean>(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Item quantity editing state (allowed in INITIATED and CONFIRMED)
  const [isEditingItems, setIsEditingItems] = useState<boolean>(false);
  const [editableItems, setEditableItems] = useState<Array<{ id: string; quantity: number }>>([]);
  const [itemsUpdating, setItemsUpdating] = useState<boolean>(false);
  const [itemsError, setItemsError] = useState<string | null>(null);

  // Record manual payment modal/form state
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState<boolean>(false);
  const [paymentForm, setPaymentForm] = useState({
    amount: 0,
    method: 'UPI',
    referenceNumber: '',
    remark: '',
  });
  const [paymentSubmitting, setPaymentSubmitting] = useState<boolean>(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const loadOrder = useCallback(async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      setError(null);
      const [orderRes, paymentsRes] = await Promise.all([
        orderService.getAdminOrderDetails(id),
        orderService.getAdminOrderPayments(id),
      ]);
      setOrder(orderRes);
      setPayments(paymentsRes);
      setEditableItems(orderRes.items.map((it) => ({ id: it.id, quantity: it.quantity })));
      setPaymentForm((prev) => ({
        ...prev,
        amount: orderRes.outstandingBalance > 0 ? orderRes.outstandingBalance : orderRes.totalAmount,
      }));
      document.title = `Manage Order ${orderRes.orderNumber} | KANNIMAR Admin`;
    } catch (err: any) {
      setError(err.message || 'Failed to load order details');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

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

  /**
   * Permitted state transitions according to KANNIMAR state machine
   */
  const getAllowedTransitions = (currentStatus: string): string[] => {
    switch (currentStatus) {
      case 'INITIATED':
        return ['CONFIRMED', 'CANCELLED'];
      case 'CONFIRMED':
        return ['READY_TRANSIT', 'CANCELLED'];
      case 'READY_TRANSIT':
        return ['SHIPPED', 'CANCELLED'];
      case 'SHIPPED':
        return ['CLOSED'];
      default:
        return [];
    }
  };

  const handleStatusChange = async () => {
    if (!order || !selectedNextStatus) return;
    setStatusError(null);

    // Enforce mandatory cancellation remark
    if (selectedNextStatus === 'CANCELLED' && !cancellationRemark.trim()) {
      setStatusError('A remark is strictly required when cancelling an order.');
      return;
    }

    try {
      setStatusUpdating(true);
      const updated = await orderService.updateAdminOrderStatus(
        order.id,
        selectedNextStatus,
        selectedNextStatus === 'CANCELLED' ? cancellationRemark.trim() : undefined
      );
      setOrder(updated);
      setSelectedNextStatus('');
      setCancellationRemark('');
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
      // Reload payments and status history
      const updatedPayments = await orderService.getAdminOrderPayments(order.id);
      setPayments(updatedPayments);
    } catch (err: any) {
      setStatusError(err.message || 'Status transition rejected');
    } finally {
      setStatusUpdating(false);
    }
  };

  const handleSaveItemQuantities = async () => {
    if (!order) return;
    setItemsError(null);

    // Validate quantities
    const hasInvalid = editableItems.some((it) => it.quantity < 1);
    if (hasInvalid) {
      setItemsError('All item quantities must be at least 1.');
      return;
    }

    try {
      setItemsUpdating(true);
      const updated = await orderService.updateAdminOrderItems(order.id, editableItems);
      setOrder(updated);
      setIsEditingItems(false);
    } catch (err: any) {
      setItemsError(err.message || 'Failed to update order items');
    } finally {
      setItemsUpdating(false);
    }
  };

  const handleRecordPaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!order) return;
    setPaymentError(null);

    if (paymentForm.amount <= 0) {
      setPaymentError('Payment amount must be greater than zero.');
      return;
    }

    try {
      setPaymentSubmitting(true);
      await orderService.recordAdminPayment(order.id, {
        amount: Number(paymentForm.amount),
        method: paymentForm.method,
        referenceNumber: paymentForm.referenceNumber.trim() || undefined,
        remark: paymentForm.remark.trim() || undefined,
      });

      setIsPaymentModalOpen(false);
      setPaymentForm({
        amount: 0,
        method: 'UPI',
        referenceNumber: '',
        remark: '',
      });

      // Reload order and payments
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
      await loadOrder();
    } catch (err: any) {
      setPaymentError(err.message || 'Failed to record payment');
    } finally {
      setPaymentSubmitting(false);
    }
  };

  const handleVerifyPayment = async (paymentId: string) => {
    if (!order) return;
    const remark = prompt('Enter optional verification note (e.g. Bank statement credited):') || '';
    try {
      await orderService.verifyAdminPayment(paymentId, remark || undefined);
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['admin'] });
      await loadOrder();
    } catch (err: any) {
      alert(err.message || 'Failed to verify payment');
    }
  };

  if (isLoading) {
    return (
      <div className="py-20">
        <LoadingState message="Loading order specification and ledger..." />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="py-12">
        <div className="mb-4">
          <Link
            to="/admin/orders"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#496845] hover:text-[#2C190F]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Orders List</span>
          </Link>
        </div>
        <ErrorState message={error || 'Order not found'} onRetry={loadOrder} />
      </div>
    );
  }

  const steps = ['INITIATED', 'CONFIRMED', 'READY_TRANSIT', 'SHIPPED', 'CLOSED'];
  const currentStepIndex = steps.indexOf(order.status);
  const isCancelled = order.status === 'CANCELLED';
  const allowedTransitions = getAllowedTransitions(order.status);
  const canEditItems = ['INITIATED', 'CONFIRMED'].includes(order.status);

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <Link
          to="/admin/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#496845] hover:text-[#2C190F] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Orders</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadOrder}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-50 text-xs font-semibold text-stone-700 shadow-xs transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Main Order Header Banner */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-[#ED8619] block mb-1">
            Order Reference
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-mono text-2xl sm:text-3xl font-bold text-[#2C190F]">
              {order.orderNumber}
            </h1>
            {getStatusBadge(order.status)}
          </div>
          <p className="text-xs text-stone-500 mt-1">
            Placed on{' '}
            {new Date(order.createdAt).toLocaleDateString('en-IN', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <div className="text-left md:text-right">
            <span className="text-[11px] uppercase font-bold tracking-wider text-stone-500 block mb-0.5">
              Total Order Amount
            </span>
            <span className="font-serif font-bold text-2xl text-[#2D4739]">
              ₹{(order.totalAmount || 0).toLocaleString('en-IN')}
            </span>
          </div>

          <div className="text-left md:text-right border-l pl-6 border-stone-200">
            <span className="text-[11px] uppercase font-bold tracking-wider text-stone-500 block mb-0.5">
              Outstanding Balance
            </span>
            <span
              className={`font-serif font-bold text-2xl ${
                (order.outstandingBalance || 0) > 0 ? 'text-amber-700' : 'text-emerald-700'
              }`}
            >
              ₹{(order.outstandingBalance || 0).toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

      {/* Status Workflow & Transition Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-serif text-lg font-bold text-[#2C190F] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#496845]" />
            <span>Order Lifecycle Progression</span>
          </h2>

          {/* Status Transition Control */}
          {allowedTransitions.length > 0 && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <select
                value={selectedNextStatus}
                onChange={(e) => {
                  setSelectedNextStatus(e.target.value);
                  setStatusError(null);
                }}
                className="px-3 py-2 rounded-xl border border-stone-300 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#2D4739] bg-stone-50"
              >
                <option value="">Transition Status...</option>
                {allowedTransitions.map((st) => (
                  <option key={st} value={st}>
                    {st === 'CANCELLED' ? 'Cancel Order' : `Advance to ${st.replace('_', ' ')}`}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleStatusChange}
                disabled={!selectedNextStatus || statusUpdating}
                className="px-4 py-2 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white text-xs font-semibold transition-colors disabled:opacity-40"
              >
                {statusUpdating ? 'Updating...' : 'Apply Transition'}
              </button>
            </div>
          )}
        </div>

        {/* Cancellation Remark Input (if CANCELLED selected) */}
        {selectedNextStatus === 'CANCELLED' && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-red-800">
              Cancellation Remark (Strictly Mandatory) *
            </label>
            <input
              type="text"
              required
              value={cancellationRemark}
              onChange={(e) => setCancellationRemark(e.target.value)}
              placeholder="State reason for cancelling (e.g. Customer requested cancellation, stockout)..."
              className="w-full px-3.5 py-2 rounded-lg border border-red-300 text-xs focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>
        )}

        {statusError && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-red-600" />
            <span>{statusError}</span>
          </div>
        )}

        {/* Status Stepper Tracker */}
        {isCancelled ? (
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-sm">This order has been CANCELLED</p>
                {order.cancellationRemark && (
                  <p className="text-xs mt-1">
                    <strong>Cancellation Remark:</strong> {order.cancellationRemark}
                  </p>
                )}
              </div>
            </div>

            {(order.amountReceived || 0) > 0 && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <p className="font-bold text-sm text-amber-950">Financial Reconciliation / Refund Required</p>
                  <p>
                    Verified payments totaling <strong className="font-semibold">₹{(order.amountReceived || 0).toLocaleString('en-IN')}</strong> exist on this cancelled order.
                  </p>
                  <p className="text-stone-600">
                    Payment receipts and audit logs are immutably preserved in the ledger for accounts reconciliation and manual offline refund processing.
                  </p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto pb-2">
            <div className="flex items-center justify-between min-w-[550px]">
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
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs relative z-10 transition-colors ${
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
                        isCurrent ? 'text-[#2D4739] font-bold' : isPassed ? 'text-stone-800' : 'text-stone-400'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Status History Timeline */}
        {order.statusHistory && order.statusHistory.length > 0 && (
          <div className="pt-4 border-t border-stone-100">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block mb-2">
              Audit Event Log
            </span>
            <ul className="space-y-1.5 text-xs text-stone-600">
              {order.statusHistory.map((hist) => (
                <li key={hist.id} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#496845] mt-1.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-stone-900">
                      {(hist.newStatus || hist.toStatus || '').replace('_', ' ')}
                    </span>
                    {hist.remark && <span className="text-stone-600"> — {hist.remark}</span>}
                    <span className="text-stone-400 ml-2">
                      ({new Date(hist.changedAt || hist.createdAt).toLocaleString('en-IN')})
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Order Items Table & Quantity Editing */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <h2 className="font-serif text-lg font-bold text-[#2C190F] flex items-center gap-2">
            <Package className="w-5 h-5 text-[#496845]" />
            <span>Order Line Items ({order.items.length})</span>
          </h2>

          {canEditItems && (
            <button
              type="button"
              onClick={() => {
                setIsEditingItems(!isEditingItems);
                setItemsError(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#496845] hover:text-[#2C190F] transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditingItems ? 'Cancel Item Editing' : 'Edit Quantities'}</span>
            </button>
          )}
        </div>

        {itemsError && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
            {itemsError}
          </div>
        )}

        <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden">
          {order.items.map((item, idx) => {
            const linePrice = item.totalPrice !== undefined ? item.totalPrice : (item.lineTotal || (item.unitPrice * item.quantity));
            return (
              <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-stone-50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center shrink-0 overflow-hidden">
                    {item.imageUrl ? (
                      <img src={item.imageUrl} alt={item.productName} className="w-full h-full object-cover" />
                    ) : (
                      <Package className="w-6 h-6 text-stone-400" />
                    )}
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-stone-400 uppercase">
                      {item.productCode || item.productCodeSnapshot || 'N/A'}
                    </span>
                    <p className="font-bold text-stone-900 text-sm">
                      {item.productName || item.productNameSnapshot || 'Product'}
                    </p>
                    <p className="text-xs text-stone-500">
                      Unit Price: ₹{(item.unitPrice || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      {item.gstPercentageSnapshot !== null && item.gstPercentageSnapshot !== undefined && (
                        <span className="ml-1 text-[11px] text-stone-600 font-medium">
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

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  {isEditingItems ? (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-stone-600 font-semibold">Qty:</span>
                      <input
                        type="number"
                        min={1}
                        max={999}
                        value={editableItems[idx]?.quantity || 1}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10) || 1;
                          const updated = [...editableItems];
                          updated[idx] = { ...updated[idx], quantity: val };
                          setEditableItems(updated);
                        }}
                        className="w-20 px-2 py-1 rounded border border-stone-300 font-bold text-center text-xs"
                      />
                    </div>
                  ) : (
                    <div className="text-right">
                      <span className="text-xs text-stone-500 block">Quantity: {item.quantity}</span>
                      <span className="font-serif font-bold text-base text-stone-900">
                        ₹{linePrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      {item.taxableAmount !== null && item.taxableAmount !== undefined && (
                        <div className="text-[10px] text-stone-500 font-sans font-normal mt-0.5">
                          Taxable: ₹{item.taxableAmount.toFixed(2)} | GST: ₹{item.gstAmount?.toFixed(2)}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {isEditingItems && (
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={handleSaveItemQuantities}
              disabled={itemsUpdating}
              className="px-4 py-2 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white text-xs font-semibold transition-colors disabled:opacity-40"
            >
              {itemsUpdating ? 'Recalculating...' : 'Save Updated Quantities'}
            </button>
          </div>
        )}

        <div className="pt-4 border-t border-stone-100 space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600">
            <span>Snapshot prices, GST rates, and HSN codes are immutably preserved in order records.</span>
            <div className="flex items-baseline gap-2">
              <span className="font-semibold text-stone-700">Subtotal:</span>
              <span className="font-mono font-bold text-stone-900">
                ₹{(order.subtotal || order.totalAmount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
          {order.totalTaxableAmount !== null && order.totalTaxableAmount !== undefined && (
            <div className="flex justify-end items-center gap-4 text-xs text-stone-500">
              <span>Total Taxable Value:</span>
              <span className="font-mono font-medium text-stone-700">
                ₹{order.totalTaxableAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          )}
          {order.totalGstAmount !== null && order.totalGstAmount !== undefined && (
            <div className="flex justify-end items-center gap-4 text-xs text-stone-500">
              <span>Total GST Snapshot:</span>
              <span className="font-mono font-medium text-stone-700">
                ₹{order.totalGstAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          )}
          <div className="pt-2 border-t border-stone-100 flex justify-end items-baseline gap-3">
            <span className="font-bold text-stone-800 text-sm">Order Total:</span>
            <span className="font-serif font-bold text-2xl text-[#2D4739]">
              ₹{(order.totalAmount || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* 2-Columns: Customer Details & Delivery Address */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Customer Information */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-3">
          <h3 className="font-serif text-base font-bold text-[#2C190F] flex items-center gap-2 pb-2 border-b border-stone-100">
            <User className="w-4 h-4 text-[#496845]" />
            <span>Customer Account Details</span>
          </h3>

          <div className="text-xs space-y-1.5 text-stone-700">
            <div className="flex justify-between py-1 border-b border-stone-50">
              <span className="text-stone-400">Account Name:</span>
              <span className="font-bold text-stone-900">{order.customerName || order.customer?.fullName || 'Customer'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-50">
              <span className="text-stone-400">Customer Code:</span>
              <span className="font-mono font-bold text-[#2D4739]">{order.customerCode || order.customer?.userCode || 'N/A'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-stone-50">
              <span className="text-stone-400">Contact Mobile:</span>
              <span className="font-mono">{order.customerMobile || order.customer?.mobile || order.deliveryAddress?.mobile || 'N/A'}</span>
            </div>
            {order.customerEmail && (
              <div className="flex justify-between py-1">
                <span className="text-stone-400">Email Address:</span>
                <span>{order.customerEmail}</span>
              </div>
            )}
          </div>
        </div>

        {/* Delivery Address */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs space-y-3">
          <h3 className="font-serif text-base font-bold text-[#2C190F] flex items-center gap-2 pb-2 border-b border-stone-100">
            <MapPin className="w-4 h-4 text-[#496845]" />
            <span>Delivery Address Snapshot</span>
          </h3>

          {order.deliveryAddress ? (
            <div className="text-xs text-stone-700 space-y-1">
              <p className="font-bold text-stone-900 text-sm">{order.deliveryAddress.recipientName}</p>
              <p className="font-mono text-stone-500">Mobile: {order.deliveryAddress.mobile}</p>
              <p className="pt-1">{order.deliveryAddress.line1}</p>
              {order.deliveryAddress.line2 && <p>{order.deliveryAddress.line2}</p>}
              <p>
                {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.postalCode}
              </p>
              <p className="text-stone-500 font-medium">{order.deliveryAddress.country || 'India'}</p>
            </div>
          ) : (
            <p className="text-xs text-stone-400 italic">No address snapshot recorded.</p>
          )}
        </div>
      </div>

      {/* Payment Ledger & Recording */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-stone-100">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#2C190F] flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#496845]" />
              <span>Payment Receipts & Verification</span>
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Status: <span className="font-bold text-stone-800">{order.paymentStatus || 'UNPAID'}</span> | Received: ₹{(order.amountReceived || 0).toLocaleString('en-IN')}
            </p>
          </div>

          {!isCancelled ? (
            <button
              type="button"
              onClick={() => {
                setIsPaymentModalOpen(true);
                setPaymentError(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2D4739] hover:bg-[#1E3026] text-white text-xs font-semibold transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Record Payment</span>
            </button>
          ) : (
            <span className="text-xs text-stone-400 italic">Payments closed (Order Cancelled)</span>
          )}
        </div>

        {/* Payment list */}
        {payments.length === 0 ? (
          <p className="text-xs text-stone-400 italic py-4 text-center">
            No payment receipts recorded for this order yet.
          </p>
        ) : (
          <div className="space-y-3">
            {payments.map((pmt) => {
              const isReceived = pmt.status === 'RECEIVED' || pmt.status === 'VERIFIED';
              return (
                <div
                  key={pmt.id}
                  className="p-4 rounded-xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs bg-stone-50/50"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-900 text-sm">
                        ₹{(pmt.amount || 0).toLocaleString('en-IN')} via {pmt.method || pmt.paymentMethod}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          isReceived
                            ? 'bg-emerald-100 text-emerald-800'
                            : pmt.status === 'REJECTED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {pmt.status}
                      </span>
                    </div>
                    {pmt.referenceNumber && (
                      <p className="font-mono text-stone-500 mt-0.5">Ref: {pmt.referenceNumber}</p>
                    )}
                    {pmt.remark && <p className="text-stone-600 mt-0.5">Remark: {pmt.remark}</p>}
                    <span className="text-[10px] text-stone-400">
                      Logged on {new Date(pmt.createdAt).toLocaleString('en-IN')}
                    </span>
                  </div>

                  {pmt.status === 'PENDING' && (
                    <button
                      type="button"
                      onClick={() => handleVerifyPayment(pmt.id)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors self-start sm:self-auto"
                    >
                      Verify Receipt
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Modal: Record Offline Payment */}
        {isPaymentModalOpen && (
          <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-3 text-xs mt-4">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-stone-900 text-sm">Record Offline / Manual Payment</h4>
              <button
                type="button"
                onClick={() => setIsPaymentModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 font-bold"
              >
                ✕
              </button>
            </div>

            {paymentError && (
              <div className="p-2.5 rounded bg-red-100 border border-red-300 text-red-700">
                {paymentError}
              </div>
            )}

            <form onSubmit={handleRecordPaymentSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Payment Amount (INR) *</label>
                  <input
                    type="number"
                    required
                    min={0.01}
                    step="0.01"
                    value={paymentForm.amount}
                    onChange={(e) =>
                      setPaymentForm({ ...paymentForm, amount: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-stone-300 bg-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Payment Method *</label>
                  <select
                    value={paymentForm.method}
                    onChange={(e) => setPaymentForm({ ...paymentForm, method: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg border border-stone-300 bg-white font-semibold"
                  >
                    <option value="UPI">UPI / GPay / PhonePe</option>
                    <option value="BANK_TRANSFER">Bank Transfer (NEFT/RTGS)</option>
                    <option value="CASH">Cash on Delivery / Dispatch</option>
                    <option value="OTHER">Other / Cheque</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Reference / UTR Number</label>
                  <input
                    type="text"
                    value={paymentForm.referenceNumber}
                    onChange={(e) => setPaymentForm({ ...paymentForm, referenceNumber: e.target.value })}
                    placeholder="e.g. UTR-98765432"
                    className="w-full px-3 py-1.5 rounded-lg border border-stone-300 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Payment Remark / Note</label>
                <input
                  type="text"
                  value={paymentForm.remark}
                  onChange={(e) => setPaymentForm({ ...paymentForm, remark: e.target.value })}
                  placeholder="Optional note for records..."
                  className="w-full px-3 py-1.5 rounded-lg border border-stone-300 bg-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsPaymentModalOpen(false)}
                  className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white font-semibold text-stone-600 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={paymentSubmitting}
                  className="px-4 py-1.5 rounded-lg bg-[#2D4739] text-white font-semibold hover:bg-[#1E3026] disabled:opacity-50"
                >
                  {paymentSubmitting ? 'Recording...' : 'Submit Payment Entry'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

