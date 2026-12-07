import { apiClient } from './apiClient';

export interface DeliveryAddress {
  recipientName: string;
  mobile: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
}

export interface OrderItem {
  id: string;
  orderId?: string;
  productId: string;
  productCode: string;
  productCodeSnapshot?: string;
  productName: string;
  productNameSnapshot?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  lineTotal?: number;
  gstModeSnapshot?: string | null;
  gstPercentageSnapshot?: number | null;
  hsnCodeSnapshot?: string | null;
  taxableAmount?: number | null;
  gstAmount?: number | null;
  currency?: string;
  imageUrl?: string;
}

export interface OrderStatusHistory {
  id: string;
  fromStatus: string | null;
  oldStatus?: string | null;
  toStatus: string;
  newStatus?: string;
  remark: string | null;
  changedBy?: string | null;
  createdAt: string;
  changedAt?: string;
}

export interface PaymentRecord {
  id: string;
  orderId: string;
  amount: number;
  currency?: string;
  status: 'PENDING' | 'VERIFIED' | 'RECEIVED' | 'REJECTED' | 'REFUNDED';
  method?: string;
  paymentMethod?: string;
  referenceNumber: string;
  remark?: string;
  verificationNotes?: string;
  verifiedAt?: string;
  createdAt: string;
}

export interface OrderCustomerInfo {
  id: string;
  userCode: string;
  fullName: string;
  email?: string;
  mobile?: string;
}

export interface OrderDetails {
  id: string;
  orderNumber: string;
  customerId: string;
  userId?: string;
  customer?: OrderCustomerInfo;
  customerName?: string;
  customerEmail?: string;
  customerMobile?: string;
  customerCode?: string;
  status: 'INITIATED' | 'CONFIRMED' | 'READY_TRANSIT' | 'SHIPPED' | 'CLOSED' | 'CANCELLED';
  subtotal: number;
  totalAmount: number;
  totalTaxableAmount?: number | null;
  totalGstAmount?: number | null;
  amountReceived?: number;
  outstandingBalance?: number;
  paymentStatus?: string;
  currency: string;
  cancellationRemark?: string | null;
  items: OrderItem[];
  statusHistory: OrderStatusHistory[];
  deliveryAddress: DeliveryAddress;
  payments?: PaymentRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface OrderListResponse {
  totalRecords: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  orders: Array<{
    id: string;
    orderNumber: string;
    customerId?: string;
    customerName?: string;
    status: string;
    totalAmount: number;
    currency: string;
    itemCount: number;
    createdAt: string;
  }>;
}

export interface CreateOrderPayload {
  idempotencyKey: string;
  deliveryAddress: DeliveryAddress;
}

/**
 * Normalizes raw API response into a safe OrderDetails structure with fallbacks
 */
function normalizeOrderDetails(raw: any): OrderDetails {
  const items: OrderItem[] = Array.isArray(raw?.items)
    ? raw.items.map((it: any) => {
        const qty = Number(it.quantity || 1);
        const unit = Number(it.unitPrice || 0);
        const total =
          it.totalPrice !== undefined
            ? Number(it.totalPrice)
            : it.lineTotal !== undefined
            ? Number(it.lineTotal)
            : qty * unit;

        return {
          id: it.id || '',
          orderId: it.orderId || raw.id,
          productId: it.productId || '',
          productCode: it.productCode || it.productCodeSnapshot || 'N/A',
          productCodeSnapshot: it.productCodeSnapshot || it.productCode || 'N/A',
          productName: it.productName || it.productNameSnapshot || 'Product',
          productNameSnapshot: it.productNameSnapshot || it.productName || 'Product',
          quantity: qty,
          unitPrice: unit,
          totalPrice: total,
          lineTotal: total,
          gstModeSnapshot: it.gstModeSnapshot || it.gst_mode_snapshot || null,
          gstPercentageSnapshot:
            it.gstPercentageSnapshot !== undefined &&
            it.gstPercentageSnapshot !== null
              ? Number(it.gstPercentageSnapshot)
              : it.gst_percentage_snapshot !== undefined &&
                it.gst_percentage_snapshot !== null
              ? Number(it.gst_percentage_snapshot)
              : null,
          hsnCodeSnapshot: it.hsnCodeSnapshot || it.hsn_code_snapshot || null,
          taxableAmount:
            it.taxableAmount !== undefined && it.taxableAmount !== null
              ? Number(it.taxableAmount)
              : it.taxable_amount !== undefined && it.taxable_amount !== null
              ? Number(it.taxable_amount)
              : null,
          gstAmount:
            it.gstAmount !== undefined && it.gstAmount !== null
              ? Number(it.gstAmount)
              : it.gst_amount !== undefined && it.gst_amount !== null
              ? Number(it.gst_amount)
              : null,
          currency: it.currency || raw.currency || 'INR',
          imageUrl: it.imageUrl,
        };
      })
    : [];

  const statusHistory: OrderStatusHistory[] = Array.isArray(raw?.statusHistory)
    ? raw.statusHistory.map((h: any) => ({
        id: h.id || '',
        fromStatus: h.fromStatus || h.oldStatus || null,
        oldStatus: h.oldStatus || h.fromStatus || null,
        toStatus: h.toStatus || h.newStatus || '',
        newStatus: h.newStatus || h.toStatus || '',
        remark: h.remark || null,
        changedBy: h.changedBy || null,
        createdAt: h.createdAt || h.changedAt || new Date().toISOString(),
        changedAt: h.changedAt || h.createdAt || new Date().toISOString(),
      }))
    : [];

  const customerName =
    raw?.customer?.fullName || raw?.customerName || (raw?.deliveryAddress?.recipientName ? `${raw.deliveryAddress.recipientName} (Customer)` : 'Customer');
  const customerEmail = raw?.customer?.email || raw?.customerEmail || '';
  const customerMobile = raw?.customer?.mobile || raw?.customerMobile || raw?.deliveryAddress?.mobile || '';
  const customerCode = raw?.customer?.userCode || raw?.customerCode || 'N/A';

  const cancellationEntry = statusHistory
    .slice()
    .reverse()
    .find((h) => (h.newStatus || h.toStatus) === 'CANCELLED');

  return {
    id: raw?.id || '',
    orderNumber: raw?.orderNumber || '',
    customerId: raw?.userId || raw?.customerId || raw?.customer?.id || '',
    userId: raw?.userId || raw?.customerId || '',
    customer: raw?.customer,
    customerName,
    customerEmail,
    customerMobile,
    customerCode,
    status: (raw?.status || 'INITIATED') as any,
    subtotal: Number(raw?.subtotal || raw?.totalAmount || 0),
    totalAmount: Number(raw?.totalAmount || 0),
    totalTaxableAmount:
      raw?.totalTaxableAmount !== undefined && raw?.totalTaxableAmount !== null
        ? Number(raw.totalTaxableAmount)
        : raw?.total_taxable_amount !== undefined &&
          raw?.total_taxable_amount !== null
        ? Number(raw.total_taxable_amount)
        : null,
    totalGstAmount:
      raw?.totalGstAmount !== undefined && raw?.totalGstAmount !== null
        ? Number(raw.totalGstAmount)
        : raw?.total_gst_amount !== undefined && raw?.total_gst_amount !== null
        ? Number(raw.total_gst_amount)
        : null,
    amountReceived: Number(raw?.amountReceived || 0),
    outstandingBalance: Number(raw?.outstandingBalance || 0),
    paymentStatus: raw?.paymentStatus || 'UNPAID',
    currency: raw?.currency || 'INR',
    cancellationRemark: raw?.cancellationRemark || cancellationEntry?.remark || null,
    items,
    statusHistory,
    deliveryAddress: raw?.deliveryAddress || {
      recipientName: '',
      mobile: '',
      line1: '',
      city: '',
      state: '',
      postalCode: '',
      country: 'India',
    },
    payments: Array.isArray(raw?.payments) ? raw.payments : undefined,
    createdAt: raw?.createdAt || new Date().toISOString(),
    updatedAt: raw?.updatedAt || new Date().toISOString(),
  };
}

export const orderService = {
  /**
   * Customer: Place Order from active cart (POST /api/orders)
   */
  async createOrder(payload: CreateOrderPayload): Promise<OrderDetails> {
    const res = await apiClient.post<any>('/orders', payload);
    return normalizeOrderDetails(res);
  },

  /**
   * Customer: Get order history (GET /api/orders/my)
   */
  async getMyOrders(page = 1, limit = 10): Promise<OrderListResponse> {
    return apiClient.get<OrderListResponse>(`/orders/my?page=${page}&limit=${limit}`);
  },

  /**
   * Customer: Get single order details (GET /api/orders/my/:id)
   */
  async getMyOrderDetails(id: string): Promise<OrderDetails> {
    const res = await apiClient.get<any>(`/orders/my/${id}`);
    return normalizeOrderDetails(res);
  },

  /**
   * Admin: List orders with filters (GET /api/admin/orders)
   */
  async getAdminOrders(params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
  }): Promise<OrderListResponse> {
    const q = new URLSearchParams();
    if (params?.page) q.append('page', params.page.toString());
    if (params?.limit) q.append('limit', params.limit.toString());
    if (params?.status) q.append('status', params.status);
    if (params?.search) q.append('search', params.search);

    return apiClient.get<OrderListResponse>(`/admin/orders?${q.toString()}`);
  },

  /**
   * Admin: View full order details (GET /api/admin/orders/:id)
   */
  async getAdminOrderDetails(id: string): Promise<OrderDetails> {
    const res = await apiClient.get<any>(`/admin/orders/${id}`);
    return normalizeOrderDetails(res);
  },

  /**
   * Admin: Get payment receipts for an order (GET /api/admin/orders/:id/payments)
   */
  async getAdminOrderPayments(orderId: string): Promise<PaymentRecord[]> {
    try {
      const res = await apiClient.get<any[]>(`/admin/orders/${orderId}/payments`);
      if (!Array.isArray(res)) return [];
      return res.map((p) => ({
        id: p.id,
        orderId: p.orderId,
        amount: Number(p.amount || 0),
        currency: p.currency || 'INR',
        status: p.status,
        method: p.method || p.paymentMethod || 'UPI',
        paymentMethod: p.method || p.paymentMethod || 'UPI',
        referenceNumber: p.referenceNumber || '',
        remark: p.remark,
        verificationNotes: p.remark,
        verifiedAt: p.verifiedAt,
        createdAt: p.createdAt,
      }));
    } catch {
      return [];
    }
  },

  /**
   * Admin: Update order status (PATCH /api/admin/orders/:id/status)
   */
  async updateAdminOrderStatus(
    id: string,
    status: string,
    remark?: string
  ): Promise<OrderDetails> {
    const res = await apiClient.patch<any>(`/admin/orders/${id}/status`, { status, remark });
    return normalizeOrderDetails(res);
  },

  /**
   * Admin: Update item quantities (PATCH /api/admin/orders/:id/items)
   */
  async updateAdminOrderItems(
    id: string,
    items: Array<{ id?: string; orderItemId?: string; quantity: number }>
  ): Promise<OrderDetails> {
    const res = await apiClient.patch<any>(`/admin/orders/${id}/items`, { items });
    return normalizeOrderDetails(res);
  },

  /**
   * Admin: Record manual payment (POST /api/admin/orders/:id/payments)
   */
  async recordAdminPayment(
    orderId: string,
    payload: {
      amount: number;
      method: string;
      referenceNumber?: string;
      remark?: string;
    }
  ): Promise<any> {
    return apiClient.post(`/admin/orders/${orderId}/payments`, payload);
  },

  /**
   * Admin: Verify payment (PATCH /api/admin/payments/:id/verify)
   */
  async verifyAdminPayment(
    paymentId: string,
    remark?: string
  ): Promise<any> {
    return apiClient.patch(`/admin/payments/${paymentId}/verify`, {
      remark,
    });
  },
};
