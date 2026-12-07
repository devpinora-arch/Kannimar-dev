import { apiRequest } from './apiClient';

export interface CartItem {
  id: string;
  productId: string;
  productCode: string;
  productName: string;
  unitPrice: number;
  currency: string;
  imageUrl: string | null;
  quantity: number;
  lineTotal: number;
  totalPrice: number;
  gstMode?: 'GST_INCLUDED' | 'GST_EXCLUDED';
  gstPercentage?: number;
  hsnCode?: string | null;
  taxableAmount?: number;
  gstAmount?: number;
  isActive: boolean;
}

export interface CartResponse {
  id: string;
  items: CartItem[];
  subtotal: number;
  grandTotal: number;
  totalTaxableAmount?: number;
  totalGstAmount?: number;
  totalQuantity: number;
  itemCount: number;
  distinctItemCount: number;
  distinctProductCount: number;
}

function normalizeCartItem(raw: any): CartItem {
  const unitPrice = typeof raw.unitPrice === 'number' ? raw.unitPrice : parseFloat(raw.unitPrice) || 0;
  const quantity = typeof raw.quantity === 'number' ? raw.quantity : parseInt(raw.quantity, 10) || 1;
  const lineTotal = typeof raw.lineTotal === 'number'
    ? raw.lineTotal
    : (typeof raw.totalPrice === 'number' ? raw.totalPrice : unitPrice * quantity);

  return {
    id: raw.id || '',
    productId: raw.productId || raw.product_id || '',
    productCode: raw.productCode || raw.product_code || '',
    productName: raw.productName || raw.product_name || '',
    unitPrice,
    currency: raw.currency || 'INR',
    imageUrl: raw.imageUrl || raw.image_url || null,
    quantity,
    lineTotal,
    totalPrice: lineTotal,
    gstMode: raw.gstMode || raw.gst_mode || 'GST_INCLUDED',
    gstPercentage:
      raw.gstPercentage !== undefined
        ? Number(raw.gstPercentage)
        : raw.gst_percentage !== undefined
          ? parseFloat(raw.gst_percentage)
          : 5,
    hsnCode: raw.hsnCode || raw.hsn_code || '1515',
    taxableAmount:
      typeof raw.taxableAmount === 'number'
        ? raw.taxableAmount
        : raw.taxable_amount
          ? parseFloat(raw.taxable_amount)
          : undefined,
    gstAmount:
      typeof raw.gstAmount === 'number'
        ? raw.gstAmount
        : raw.gst_amount
          ? parseFloat(raw.gst_amount)
          : undefined,
    isActive: raw.isActive !== false,
  };
}

function normalizeCartResponse(raw: any): CartResponse {
  if (!raw) {
    return {
      id: '',
      items: [],
      subtotal: 0,
      grandTotal: 0,
      totalQuantity: 0,
      itemCount: 0,
      distinctItemCount: 0,
      distinctProductCount: 0,
    };
  }

  const rawItems = Array.isArray(raw.items) ? raw.items : [];
  const items = rawItems.map(normalizeCartItem);

  const totalQuantity =
    typeof raw.totalItemQuantity === 'number'
      ? raw.totalItemQuantity
      : typeof raw.totalQuantity === 'number'
        ? raw.totalQuantity
        : items.reduce((acc, it) => acc + it.quantity, 0);

  const distinctItemCount =
    typeof raw.distinctProductCount === 'number'
      ? raw.distinctProductCount
      : typeof raw.distinctItemCount === 'number'
        ? raw.distinctItemCount
        : items.length;

  const subtotal =
    typeof raw.subtotal === 'number'
      ? raw.subtotal
      : items.reduce((acc, it) => acc + it.lineTotal, 0);

  const grandTotal =
    typeof raw.grandTotal === 'number' ? raw.grandTotal : subtotal;

  const totalTaxableAmount =
    typeof raw.totalTaxableAmount === 'number'
      ? raw.totalTaxableAmount
      : raw.total_taxable_amount
        ? parseFloat(raw.total_taxable_amount)
        : undefined;

  const totalGstAmount =
    typeof raw.totalGstAmount === 'number'
      ? raw.totalGstAmount
      : raw.total_gst_amount
        ? parseFloat(raw.total_gst_amount)
        : undefined;

  return {
    id: raw.id || '',
    items,
    subtotal,
    grandTotal,
    totalTaxableAmount,
    totalGstAmount,
    totalQuantity,
    itemCount: totalQuantity,
    distinctItemCount,
    distinctProductCount: distinctItemCount,
  };
}

export const CartService = {
  async getCart(): Promise<CartResponse> {
    const raw = await apiRequest<any>('/cart');
    return normalizeCartResponse(raw);
  },

  async addItem(productId: string, quantity = 1): Promise<CartResponse> {
    const raw = await apiRequest<any>('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
    return normalizeCartResponse(raw);
  },

  async addToCart(productId: string, quantity = 1): Promise<CartResponse> {
    return this.addItem(productId, quantity);
  },

  async updateItemQuantity(itemId: string, quantity: number): Promise<CartResponse> {
    const raw = await apiRequest<any>(`/cart/items/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    });
    return normalizeCartResponse(raw);
  },

  async removeItem(itemId: string): Promise<CartResponse> {
    const raw = await apiRequest<any>(`/cart/items/${itemId}`, {
      method: 'DELETE',
    });
    return normalizeCartResponse(raw);
  },
};
