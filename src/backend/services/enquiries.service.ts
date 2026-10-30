import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { PRODUCTS } from '../../data/productsData';
import { NotificationService } from './notification.service';
import { DatabaseService } from '../database/database.service';
import type { CreateContactEnquiryDto } from '../dto/create-contact-enquiry.dto';
import type { CreateSampleRequestDto } from '../dto/create-sample-request.dto';

export interface StoredContactEnquiry extends CreateContactEnquiryDto {
  id: string;
  referenceId: string;
  status: 'NEW' | 'IN_REVIEW' | 'RESPONDED' | 'CLOSED';
  notificationStatus: 'PENDING' | 'SENT' | 'FAILED';
  createdAt: string;
  updatedAt: string;
}

export interface StoredSampleRequest extends CreateSampleRequestDto {
  id: string;
  referenceId: string;
  productName: string;
  status: 'NEW' | 'REVIEWING' | 'APPROVED' | 'DECLINED' | 'FULFILLED';
  notificationStatus: 'PENDING' | 'SENT' | 'FAILED';
  createdAt: string;
  updatedAt: string;
}

interface EnquiriesStore {
  contactEnquiries: StoredContactEnquiry[];
  sampleRequests: StoredSampleRequest[];
}

export class EnquiriesService {
  private static instance: EnquiriesService;
  private storagePath: string;
  private rateLimitMap: Map<string, number[]>;
  private db: DatabaseService;

  private constructor() {
    this.storagePath = path.resolve('data/enquiries.json');
    this.rateLimitMap = new Map();
    this.db = DatabaseService.getInstance();
    this.initStorage();
  }

  public static getInstance(): EnquiriesService {
    if (!EnquiriesService.instance) {
      EnquiriesService.instance = new EnquiriesService();
    }
    return EnquiriesService.instance;
  }

  private initStorage(): void {
    const dataDir = path.dirname(this.storagePath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(this.storagePath)) {
      const initial: EnquiriesStore = {
        contactEnquiries: [],
        sampleRequests: [],
      };
      fs.writeFileSync(this.storagePath, JSON.stringify(initial, null, 2), 'utf8');
    }
  }

  private readStorage(): EnquiriesStore {
    try {
      const content = fs.readFileSync(this.storagePath, 'utf8');
      return JSON.parse(content) as EnquiriesStore;
    } catch {
      return { contactEnquiries: [], sampleRequests: [] };
    }
  }

  private writeStorage(data: EnquiriesStore): void {
    fs.writeFileSync(this.storagePath, JSON.stringify(data, null, 2), 'utf8');
  }

  /**
   * Rate limiting verification (max 10 requests per minute per IP/client)
   */
  public checkRateLimit(clientIdentifier: string): boolean {
    const now = Date.now();
    const windowMs = 60 * 1000;
    const timestamps = this.rateLimitMap.get(clientIdentifier) || [];
    const valid = timestamps.filter((t) => now - t < windowMs);

    if (valid.length >= 10) {
      return false; // Rate limit exceeded
    }

    valid.push(now);
    this.rateLimitMap.set(clientIdentifier, valid);
    return true;
  }

  /**
   * Submit Contact Enquiry
   * Executes parameterized PostgreSQL INSERT to Neon with fallback audit store.
   */
  async submitContact(
    dto: CreateContactEnquiryDto,
    clientIp = '127.0.0.1'
  ): Promise<{ success: boolean; referenceId: string; message: string }> {
    if (!this.checkRateLimit(clientIp)) {
      throw new Error('Rate limit exceeded. Please wait a moment before sending another message.');
    }

    // Honeypot spam protection
    if (dto.website_hp && dto.website_hp.trim() !== '') {
      throw new Error('Spam submission detected.');
    }

    const id = crypto.randomUUID();
    const randomHex = crypto.randomBytes(3).toString('hex').toUpperCase();
    const referenceId = `KAP-CNT-2026-${randomHex}`;
    const timestamp = new Date().toISOString();

    // Trigger notification
    const notification = await NotificationService.getInstance().notifyContactEnquiry({
      referenceId,
      fullName: dto.fullName,
      email: dto.email,
      subject: dto.subject,
    });

    const status = 'NEW';
    const notificationStatus = notification.status;

    // 1. Direct PostgreSQL parameterized insert
    try {
      const insertSql = `
        INSERT INTO contact_enquiries (
          id, reference_id, full_name, company_name, email, phone,
          subject, category_id, message, status, notification_status,
          created_at, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13
        )
      `;
      await this.db.query(insertSql, [
        id,
        referenceId,
        dto.fullName.trim(),
        dto.companyName ? dto.companyName.trim() : null,
        dto.email.trim(),
        dto.phone.trim(),
        dto.subject.trim(),
        dto.categoryId || null,
        dto.message.trim(),
        status,
        notificationStatus,
        timestamp,
        timestamp,
      ]);
    } catch (dbErr) {
      const message = dbErr instanceof Error ? dbErr.message : String(dbErr);
      console.warn(`[EnquiriesService] Neon PostgreSQL write bypassed: ${message}. Using audit store fallback.`);
    }

    // 2. Local audit storage update (preserves audit trail in development/offline)
    const record: StoredContactEnquiry = {
      ...dto,
      id,
      referenceId,
      status,
      notificationStatus,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    const store = this.readStorage();
    store.contactEnquiries.push(record);
    this.writeStorage(store);

    return {
      success: true,
      referenceId,
      message: 'Your commercial inquiry has been received. Our sales desk will respond within 24 business hours.',
    };
  }

  /**
   * Submit Sample Request
   * Executes parameterized PostgreSQL INSERT to Neon with fallback audit store.
   */
  async submitSample(
    dto: CreateSampleRequestDto,
    clientIp = '127.0.0.1'
  ): Promise<{ success: boolean; referenceId: string; message: string }> {
    if (!this.checkRateLimit(clientIp)) {
      throw new Error('Rate limit exceeded. Please wait a moment before submitting another request.');
    }

    // Honeypot spam protection
    if (dto.company_website_hp && dto.company_website_hp.trim() !== '') {
      throw new Error('Spam submission detected.');
    }

    // Validate product selection against catalogue
    const matchedProduct = PRODUCTS.find(
      (p) => p.slug === dto.product || p.id === dto.product || p.name.toLowerCase() === dto.product.toLowerCase()
    );
    const productName = matchedProduct ? matchedProduct.name : dto.product;

    const id = crypto.randomUUID();
    const randomHex = crypto.randomBytes(3).toString('hex').toUpperCase();
    const referenceId = `KAP-SMP-2026-${randomHex}`;
    const timestamp = new Date().toISOString();

    const notification = await NotificationService.getInstance().notifySampleRequest({
      referenceId,
      fullName: dto.fullName,
      companyName: dto.companyName,
      email: dto.email,
      product: productName,
    });

    const status = 'NEW';
    const notificationStatus = notification.status;

    // 1. Direct PostgreSQL parameterized insert
    try {
      const insertSql = `
        INSERT INTO sample_requests (
          id, reference_id, full_name, company_name, email, phone,
          country, state, city, product_id, product_name, quantity,
          quantity_unit, intended_application, additional_requirements,
          status, notification_status, created_at, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19
        )
      `;
      await this.db.query(insertSql, [
        id,
        referenceId,
        dto.fullName.trim(),
        dto.companyName ? dto.companyName.trim() : null,
        dto.email.trim(),
        dto.phone.trim(),
        dto.country.trim(),
        dto.state ? dto.state.trim() : null,
        dto.city ? dto.city.trim() : null,
        dto.product.trim(),
        productName,
        dto.quantity || '250g',
        dto.quantityUnit || 'Grams',
        dto.intendedApplication.trim(),
        dto.additionalRequirements ? dto.additionalRequirements.trim() : null,
        status,
        notificationStatus,
        timestamp,
        timestamp,
      ]);
    } catch (dbErr) {
      const message = dbErr instanceof Error ? dbErr.message : String(dbErr);
      console.warn(`[EnquiriesService] Neon PostgreSQL write bypassed: ${message}. Using audit store fallback.`);
    }

    // 2. Local audit storage update
    const record: StoredSampleRequest = {
      ...dto,
      id,
      referenceId,
      productName,
      status,
      notificationStatus,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    const store = this.readStorage();
    store.sampleRequests.push(record);
    this.writeStorage(store);

    return {
      success: true,
      referenceId,
      message: 'Your sample request has been registered. Our technical team will verify testing requirements and confirm courier dispatch.',
    };
  }

  /**
   * Secure Reference Lookup
   * Queries Neon PostgreSQL first with parameterized query; falls back to audit store.
   * Only returns non-sensitive status parameters (no customer PII).
   */
  async getReference(referenceId: string): Promise<{
    referenceId: string;
    type: 'CONTACT' | 'SAMPLE';
    status: string;
    receivedAt: string;
  } | null> {
    const cleanId = referenceId.trim().toUpperCase();

    // 1. Attempt lookup in Neon PostgreSQL via parameterized queries
    try {
      const contactRes = await this.db.query<{
        reference_id: string;
        status: string;
        created_at: Date | string;
      }>(
        'SELECT reference_id, status, created_at FROM contact_enquiries WHERE reference_id = $1 LIMIT 1',
        [cleanId]
      );
      if (contactRes.rows.length > 0) {
        const row = contactRes.rows[0];
        return {
          referenceId: row.reference_id,
          type: 'CONTACT',
          status: row.status,
          receivedAt: new Date(row.created_at).toISOString(),
        };
      }

      const sampleRes = await this.db.query<{
        reference_id: string;
        status: string;
        created_at: Date | string;
      }>(
        'SELECT reference_id, status, created_at FROM sample_requests WHERE reference_id = $1 LIMIT 1',
        [cleanId]
      );
      if (sampleRes.rows.length > 0) {
        const row = sampleRes.rows[0];
        return {
          referenceId: row.reference_id,
          type: 'SAMPLE',
          status: row.status,
          receivedAt: new Date(row.created_at).toISOString(),
        };
      }
    } catch {
      // In offline / fallback mode, proceed to audit store lookup
    }

    // 2. Fallback to audit store
    const store = this.readStorage();
    const contact = store.contactEnquiries.find((c) => c.referenceId === cleanId);
    if (contact) {
      return {
        referenceId: contact.referenceId,
        type: 'CONTACT',
        status: contact.status,
        receivedAt: contact.createdAt,
      };
    }

    const sample = store.sampleRequests.find((s) => s.referenceId === cleanId);
    if (sample) {
      return {
        referenceId: sample.referenceId,
        type: 'SAMPLE',
        status: sample.status,
        receivedAt: sample.createdAt,
      };
    }

    return null;
  }

  /**
   * Health check delegate
   */
  async getDatabaseHealth() {
    return this.db.healthCheck();
  }
}
