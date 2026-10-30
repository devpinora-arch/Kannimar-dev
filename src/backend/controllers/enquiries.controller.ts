import { EnquiriesService } from '../services/enquiries.service';
import { CreateContactEnquirySchema } from '../dto/create-contact-enquiry.dto';
import { CreateSampleRequestSchema } from '../dto/create-sample-request.dto';

export class EnquiriesController {
  private enquiriesService: EnquiriesService;

  constructor() {
    this.enquiriesService = EnquiriesService.getInstance();
  }

  /**
   * Handle POST /api/v1/enquiries/contact
   */
  async handleContactSubmission(body: unknown, clientIp = '127.0.0.1') {
    const parseResult = CreateContactEnquirySchema.safeParse(body);
    if (!parseResult.success) {
      const formattedErrors = parseResult.error.format();
      return {
        statusCode: 400,
        body: {
          success: false,
          message: 'Invalid inquiry data. Please check required fields.',
          errors: formattedErrors,
        },
      };
    }

    try {
      const result = await this.enquiriesService.submitContact(parseResult.data, clientIp);
      return {
        statusCode: 201,
        body: result,
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to submit inquiry.';
      const statusCode = message.includes('Rate limit') ? 429 : 400;
      return {
        statusCode,
        body: {
          success: false,
          message,
        },
      };
    }
  }

  /**
   * Handle POST /api/v1/enquiries/sample
   */
  async handleSampleSubmission(body: unknown, clientIp = '127.0.0.1') {
    const parseResult = CreateSampleRequestSchema.safeParse(body);
    if (!parseResult.success) {
      const formattedErrors = parseResult.error.format();
      return {
        statusCode: 400,
        body: {
          success: false,
          message: 'Invalid sample request data. Please review the form.',
          errors: formattedErrors,
        },
      };
    }

    try {
      const result = await this.enquiriesService.submitSample(parseResult.data, clientIp);
      return {
        statusCode: 201,
        body: result,
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to register sample request.';
      const statusCode = message.includes('Rate limit') ? 429 : 400;
      return {
        statusCode,
        body: {
          success: false,
          message,
        },
      };
    }
  }

  /**
   * Handle GET /api/v1/enquiries/reference/:id
   */
  async handleReferenceLookup(referenceId: string) {
    if (!referenceId || referenceId.trim() === '') {
      return {
        statusCode: 400,
        body: { success: false, message: 'Reference ID is required.' },
      };
    }

    const record = await this.enquiriesService.getReference(referenceId.trim().toUpperCase());
    if (!record) {
      return {
        statusCode: 404,
        body: { success: false, message: 'Reference ticket not found.' },
      };
    }

    return {
      statusCode: 200,
      body: {
        success: true,
        data: record,
      },
    };
  }

  /**
   * Handle GET /api/v1/health
   */
  async handleHealthCheck() {
    const health = await this.enquiriesService.getDatabaseHealth();
    return {
      statusCode: health.status === 'healthy' ? 200 : 503,
      body: health,
    };
  }
}
