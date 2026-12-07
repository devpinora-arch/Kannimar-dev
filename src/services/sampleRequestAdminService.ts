import { apiClient } from './apiClient';

export interface SampleRequestItem {
  id: string;
  requestNumber: string;
  customerName: string;
  companyName: string | null;
  email: string;
  mobile: string;
  categoryId: string;
  categoryName: string;
  productName: string | null;
  quantity: string | null;
  quantityUnit: string | null;
  intendedApplication: string | null;
  address: string | null;
  country: string | null;
  state: string | null;
  city: string | null;
  message: string | null;
  status: 'OPEN' | 'ACCEPTED' | 'CLOSED' | 'REJECTED';
  rejectionReason: string | null;
  adminRemarks: string | null;
  acceptedAt: string | null;
  deliveredAt: string | null;
  rejectedAt: string | null;
  createdAt: string;
  updatedAt: string;
  statusHistory?: StatusHistoryItem[];
}

export interface StatusHistoryItem {
  id: string;
  sampleRequestId: string;
  previousStatus: string | null;
  newStatus: string;
  remarks: string | null;
  changedByAdminId: string | null;
  adminName: string | null;
  createdAt: string;
}

export interface PaginatedSampleRequestsResponse {
  items: SampleRequestItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface QuerySampleRequestsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  categoryId?: string;
  fromDate?: string;
  toDate?: string;
}

export interface UpdateSampleRequestPayload {
  customerName?: string;
  companyName?: string;
  email?: string;
  mobile?: string;
  categoryId?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  intendedApplication?: string;
  adminRemarks?: string;
}

export interface UpdateSampleRequestStatusPayload {
  status: 'OPEN' | 'ACCEPTED' | 'CLOSED' | 'REJECTED';
  reason?: string;
  remarks?: string;
}

export const sampleRequestAdminService = {
  /**
   * Fetch paginated list of sample requests with filters
   */
  async getSampleRequests(
    params: QuerySampleRequestsParams = {},
  ): Promise<PaginatedSampleRequestsResponse> {
    const query = new URLSearchParams();
    if (params.page) query.set('page', String(params.page));
    if (params.limit) query.set('limit', String(params.limit));
    if (params.search) query.set('search', params.search);
    if (params.status) query.set('status', params.status);
    if (params.categoryId) query.set('categoryId', params.categoryId);
    if (params.fromDate) query.set('fromDate', params.fromDate);
    if (params.toDate) query.set('toDate', params.toDate);

    const queryString = query.toString();
    const endpoint = queryString
      ? `/admin/sample-requests?${queryString}`
      : '/admin/sample-requests';

    return apiClient.get<PaginatedSampleRequestsResponse>(endpoint);
  },

  /**
   * Fetch single sample request with full audit history
   */
  async getSampleRequestById(id: string): Promise<SampleRequestItem> {
    return apiClient.get<SampleRequestItem>(`/admin/sample-requests/${id}`);
  },

  /**
   * Update customer contact and details
   */
  async updateSampleRequest(
    id: string,
    payload: UpdateSampleRequestPayload,
  ): Promise<SampleRequestItem> {
    return apiClient.patch<SampleRequestItem>(`/admin/sample-requests/${id}`, payload);
  },

  /**
   * Transition request status through validated state machine
   */
  async updateStatus(
    id: string,
    payload: UpdateSampleRequestStatusPayload,
  ): Promise<SampleRequestItem> {
    return apiClient.patch<SampleRequestItem>(`/admin/sample-requests/${id}/status`, payload);
  },

  /**
   * Fetch active categories
   */
  async getCategories(): Promise<Array<{ id: string; name: string; slug: string }>> {
    return apiClient.get<Array<{ id: string; name: string; slug: string }>>(
      '/sample-requests/categories',
    );
  },
};

