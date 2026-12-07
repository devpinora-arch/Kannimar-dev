import { API_BASE_URL } from './apiClient';
import { queryClient } from '../query/queryClient';
import type { CreateContactEnquiryDto } from '../backend/dto/create-contact-enquiry.dto';
import type { CreateSampleRequestDto } from '../backend/dto/create-sample-request.dto';

export interface EnquirySubmissionResult {
  success: boolean;
  referenceId: string;
  requestNumber?: string;
  message: string;
}

export interface ApiErrorResponse {
  statusCode?: number;
  code?: string;
  message: string | string[];
  error?: string;
}

export const EnquiryService = {
  /**
   * Submit Contact Enquiry
   * Dispatches payload to /api/v1/enquiries/contact
   */
  async submitContact(data: CreateContactEnquiryDto): Promise<EnquirySubmissionResult> {
    const payload = {
      fullName: data.fullName,
      companyName: data.companyName,
      email: data.email,
      phone: data.phone,
      categoryId: data.categoryId || 'cat-1',
      subject: data.subject,
      message: data.message,
      website_hp: data.website_hp,
    };

    const response = await fetch(`${API_BASE_URL}/v1/enquiries/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const resData = await response.json();
      try {
        queryClient.invalidateQueries({ queryKey: ['admin', 'sample-requests'] });
      } catch {
        // QueryClient not initialized yet
      }
      return {
        success: true,
        referenceId: resData.requestNumber || resData.referenceId || 'SMP-LOGGED',
        requestNumber: resData.requestNumber,
        message: resData.message || 'Commercial inquiry registered successfully.',
      };
    }

    const errJson = (await response.json().catch(() => ({}))) as ApiErrorResponse;
    const rawMsg = errJson.message || errJson.error || 'Failed to submit commercial inquiry.';
    const msg = Array.isArray(rawMsg) ? rawMsg.join(', ') : rawMsg;
    const error = new Error(msg);
    (error as any).statusCode = response.status;
    (error as any).code = errJson.code;
    throw error;
  },

  /**
   * Submit Sample Request
   * Dispatches payload to /api/sample-requests
   */
  async submitSampleRequest(data: CreateSampleRequestDto): Promise<EnquirySubmissionResult> {
    const payload = {
      fullName: data.fullName,
      companyName: data.companyName,
      email: data.email,
      phone: data.phone,
      categoryId: (data as any).categoryId || data.productCategory || 'cat-1',
      product: data.product,
      quantity: data.quantity,
      quantityUnit: data.quantityUnit,
      intendedApplication: data.intendedApplication,
      country: data.country,
      state: data.state,
      city: data.city,
      additionalRequirements: data.additionalRequirements,
      company_website_hp: data.company_website_hp,
    };

    const response = await fetch(`${API_BASE_URL}/sample-requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const resData = await response.json();
      try {
        queryClient.invalidateQueries({ queryKey: ['admin', 'sample-requests'] });
      } catch {
        // QueryClient not initialized yet
      }
      return {
        success: true,
        referenceId: resData.requestNumber || resData.referenceId || 'SMP-LOGGED',
        requestNumber: resData.requestNumber,
        message:
          resData.message ||
          'Your sample request has been registered successfully. Our technical team will review your application and coordinate dispatch.',
      };
    }

    const errJson = (await response.json().catch(() => ({}))) as ApiErrorResponse;
    const rawMsg = errJson.message || errJson.error || 'Failed to submit sample request.';
    const msg = Array.isArray(rawMsg) ? rawMsg.join(', ') : rawMsg;
    const error = new Error(msg);
    (error as any).statusCode = response.status;
    (error as any).code = errJson.code;
    throw error;
  },

  /**
   * Reference Lookup
   */
  async getReference(referenceId: string) {
    const response = await fetch(
      `${API_BASE_URL}/sample-requests/${encodeURIComponent(referenceId)}`,
    );
    if (response.ok) {
      return await response.json();
    }
    const errJson = (await response.json().catch(() => ({}))) as ApiErrorResponse;
    const rawMsg = errJson.message || 'Reference ticket not found.';
    throw new Error(Array.isArray(rawMsg) ? rawMsg.join(', ') : rawMsg);
  },
};
