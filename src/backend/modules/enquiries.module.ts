import { EnquiriesController } from '../controllers/enquiries.controller';
import { EnquiriesService } from '../services/enquiries.service';
import { NotificationService } from '../services/notification.service';

/**
 * EnquiriesModule
 * Encapsulates enquiry and sample ticket ingestion, validation, persistence,
 * and transactional notification routing.
 */
export class EnquiriesModule {
  static getController(): EnquiriesController {
    return new EnquiriesController();
  }

  static getEnquiriesService(): EnquiriesService {
    return EnquiriesService.getInstance();
  }

  static getNotificationService(): NotificationService {
    return NotificationService.getInstance();
  }
}
