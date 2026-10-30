import type { CreateContactEnquiryDto } from '../backend/dto/create-contact-enquiry.dto';
import type { CreateSampleRequestDto } from '../backend/dto/create-sample-request.dto';

export interface EnquirySubmissionResult {
  success: boolean;
  referenceId: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, unknown>;
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export const EnquiryService = {
  /**
   * Submit Contact Enquiry
   * Dispatches payload to /api/v1/enquiries/contact.
   */
  async submitContact(data: CreateContactEnquiryDto): Promise<EnquirySubmissionResult> {
    const response = await fetch(`${API_BASE}/api/v1/enquiries/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      return (await response.json()) as EnquirySubmissionResult;
    }

    const errJson = await response.json().catch(() => ({}));
    const message = (errJson as ApiErrorResponse).message || 'Failed to submit commercial enquiry.';
    throw new Error(message);
  },

  /**
   * Submit Sample Request
   * Dispatches payload to /api/v1/enquiries/sample.
   */
  async submitSampleRequest(data: CreateSampleRequestDto): Promise<EnquirySubmissionResult> {
    const response = await fetch(`${API_BASE}/api/v1/enquiries/sample`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      return (await response.json()) as EnquirySubmissionResult;
    }

    const errJson = await response.json().catch(() => ({}));
    const message = (errJson as ApiErrorResponse).message || 'Failed to submit sample request.';
    throw new Error(message);
  },

  /**
   * Reference Lookup
   */
  async getReference(referenceId: string) {
    const response = await fetch(`${API_BASE}/api/v1/enquiries/reference/${encodeURIComponent(referenceId)}`);
    if (response.ok) {
      return await response.json();
    }
    const errJson = await response.json().catch(() => ({}));
    throw new Error((errJson as ApiErrorResponse).message || 'Reference ticket not found.');
  },
};
