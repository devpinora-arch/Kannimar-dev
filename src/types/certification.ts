/**
 * Certification and Compliance Data Models
 * Strictly typed structures for managing food safety certifications and audit records.
 *
 * Rule: Only certifications with verificationStatus === 'VERIFIED' and isPublic === true
 * are permitted to be rendered publicly.
 */

export type VerificationStatus = 'VERIFIED' | 'PENDING_AUDIT' | 'UNVERIFIED';

export interface Certification {
  id: string;
  name: string;
  issuingAuthority: string;
  certificateNumber?: string;
  issueDate?: string;
  expiryDate?: string;
  documentUrl?: string;
  verificationStatus: VerificationStatus;
  isPublic: boolean;
  description?: string;
  category?: 'Food Safety' | 'Trade & Export' | 'Dietary' | 'Quality Management';
}

export interface QualityAssessmentArea {
  id: string;
  title: string;
  category: string;
  description: string;
  parameters: string[];
}

export interface ProcessingStep {
  stepNumber: string;
  title: string;
  summary: string;
  details: string;
  tag: string;
}

export interface RawMaterialTopic {
  id: string;
  number: string;
  title: string;
  summary: string;
  considerations: string[];
}
