import { apiClient } from './apiClient';

export interface DashboardMetrics {
  totalOrders: number;
  totalAmountReceived: number;
  thisMonthOrderCount: number;
  thisMonthAmountReceived: number;
  totalCustomers: number;
  totalProducts: number;
}

export interface LatestOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerMobile: string;
  status: string;
  totalAmount: number;
  currency: string;
  createdAt: string;
}

export interface AdminProductImage {
  id: string;
  productId: string;
  cloudinaryPublicId: string;
  imageUrl: string;
  sortOrder: number;
  isPrimary: boolean;
  createdAt: string;
}

export interface AdminProduct {
  id: string;
  productCode: string;
  productName: string;
  description: string;
  unitPrice: number;
  currency: string;
  gstMode: 'GST_INCLUDED' | 'GST_EXCLUDED';
  gstPercentage: number;
  hsnCode?: string | null;
  isActive: boolean;
  inactiveRemark?: string | null;
  images: AdminProductImage[];
  createdBy?: string | null;
  updatedBy?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminProductsListResponse {
  totalRecords: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  products: AdminProduct[];
}

export interface AdminCustomer {
  id: string;
  customerCode: string;
  fullName: string;
  email?: string;
  mobile: string;
  createdAt: string;
  orderCount?: number;
  totalSpent?: number;
}

export interface AdminCustomersListResponse {
  totalRecords: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  customers: AdminCustomer[];
}

export interface CustomerDetail {
  id: string;
  customerCode: string;
  fullName: string;
  email?: string;
  mobile: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  addresses?: Array<{
    id: string;
    recipientName: string;
    mobile: string;
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    isDefault: boolean;
  }>;
}

export const adminService = {
  /**
   * Dashboard KPIs (GET /api/admin/dashboard)
   */
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    return apiClient.get<DashboardMetrics>('/admin/dashboard');
  },

  /**
   * Dashboard Latest 10 Orders (GET /api/admin/dashboard/latest-orders)
   */
  async getLatestOrders(): Promise<LatestOrder[]> {
    return apiClient.get<LatestOrder[]>('/admin/dashboard/latest-orders');
  },

  /**
   * List Products (GET /api/admin/products)
   */
  async getProducts(params?: {
    page?: number;
    limit?: number;
    status?: 'active' | 'inactive';
    search?: string;
  }): Promise<AdminProductsListResponse> {
    const q = new URLSearchParams();
    if (params?.page) q.append('page', params.page.toString());
    if (params?.limit) q.append('limit', params.limit.toString());
    if (params?.status) q.append('status', params.status);
    if (params?.search) q.append('search', params.search);

    return apiClient.get<AdminProductsListResponse>(`/admin/products?${q.toString()}`);
  },

  /**
   * Get single product (GET /api/admin/products/:id)
   */
  async getProductById(id: string): Promise<AdminProduct> {
    return apiClient.get<AdminProduct>(`/admin/products/${id}`);
  },

  /**
   * Create product (POST /api/admin/products)
   */
  async createProduct(payload: {
    productCode: string;
    productName: string;
    description?: string;
    unitPrice: number;
    gstMode?: 'GST_INCLUDED' | 'GST_EXCLUDED';
    gstPercentage?: number;
    hsnCode?: string;
    isActive?: boolean;
    remark?: string;
  }): Promise<AdminProduct> {
    return apiClient.post<AdminProduct>('/admin/products', payload);
  },

  /**
   * Edit product (PATCH /api/admin/products/:id)
   */
  async updateProduct(
    id: string,
    payload: {
      productCode?: string;
      productName?: string;
      description?: string;
      unitPrice?: number;
      gstMode?: 'GST_INCLUDED' | 'GST_EXCLUDED';
      gstPercentage?: number;
      hsnCode?: string;
    }
  ): Promise<AdminProduct> {
    return apiClient.patch<AdminProduct>(`/admin/products/${id}`, payload);
  },

  /**
   * Activate / Deactivate product (PATCH /api/admin/products/:id/status)
   */
  async updateProductStatus(
    id: string,
    payload: { isActive: boolean; remark?: string }
  ): Promise<AdminProduct> {
    return apiClient.patch<AdminProduct>(`/admin/products/${id}/status`, payload);
  },

  /**
   * Upload product image (POST /api/admin/products/:id/images)
   */
  async uploadProductImage(
    productId: string,
    file: File,
    isPrimary = false
  ): Promise<AdminProductImage> {
    const formData = new FormData();
    formData.append('file', file);
    if (isPrimary) {
      formData.append('isPrimary', 'true');
    }

    const token = localStorage.getItem('kannimar_access_token');
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';
    
    const response = await fetch(`${baseUrl}/admin/products/${productId}/images`, {
      method: 'POST',
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
      },
      body: formData,
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.message || 'Failed to upload product image');
    }

    return response.json();
  },

  /**
   * List product images (GET /api/admin/products/:id/images)
   */
  async getProductImages(productId: string): Promise<AdminProductImage[]> {
    return apiClient.get<AdminProductImage[]>(`/admin/products/${productId}/images`);
  },

  /**
   * Set primary or update sort order (PATCH /api/admin/products/:id/images/:imageId)
   */
  async updateProductImage(
    productId: string,
    imageId: string,
    payload: { isPrimary?: boolean; sortOrder?: number }
  ): Promise<AdminProductImage> {
    return apiClient.patch<AdminProductImage>(
      `/admin/products/${productId}/images/${imageId}`,
      payload
    );
  },

  /**
   * Delete product image (DELETE /api/admin/products/:id/images/:imageId)
   */
  async deleteProductImage(
    productId: string,
    imageId: string
  ): Promise<{ success: boolean; message: string }> {
    return apiClient.delete<{ success: boolean; message: string }>(
      `/admin/products/${productId}/images/${imageId}`
    );
  },

  /**
   * List customers (GET /api/admin/customers)
   */
  async getCustomers(params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<AdminCustomersListResponse> {
    const q = new URLSearchParams();
    if (params?.page) q.append('page', params.page.toString());
    if (params?.limit) q.append('limit', params.limit.toString());
    if (params?.search) q.append('search', params.search);

    return apiClient.get<AdminCustomersListResponse>(`/admin/customers?${q.toString()}`);
  },

  /**
   * View customer profile (GET /api/admin/customers/:id)
   */
  async getCustomerById(id: string): Promise<CustomerDetail> {
    return apiClient.get<CustomerDetail>(`/admin/customers/${id}`);
  },

  /**
   * View customer orders (GET /api/admin/customers/:id/orders)
   */
  async getCustomerOrders(id: string, page = 1, limit = 10): Promise<any> {
    return apiClient.get(`/admin/customers/${id}/orders?page=${page}&limit=${limit}`);
  },
};

