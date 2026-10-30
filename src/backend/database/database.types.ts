import type { QueryResult, PoolClient } from 'pg';

export interface DatabaseConfig {
  connectionString: string;
  max?: number;
  idleTimeoutMillis?: number;
  connectionTimeoutMillis?: number;
  statementTimeoutMillis?: number;
  ssl?: boolean | { rejectUnauthorized: boolean };
}

export interface DatabaseHealth {
  status: 'healthy' | 'unhealthy';
  database: 'neon-postgresql';
  latencyMs: number;
  timestamp: string;
  error?: string;
}

export interface ContactEnquiryRow {
  id: string;
  reference_id: string;
  full_name: string;
  company_name: string | null;
  email: string;
  phone: string;
  subject: string;
  category_id: string | null;
  message: string;
  status: 'NEW' | 'IN_REVIEW' | 'RESPONDED' | 'CLOSED';
  notification_status: 'PENDING' | 'SENT' | 'FAILED';
  created_at: Date;
  updated_at: Date;
}

export interface SampleRequestRow {
  id: string;
  reference_id: string;
  full_name: string;
  company_name: string | null;
  email: string;
  phone: string;
  country: string;
  state: string | null;
  city: string | null;
  product_id: string;
  product_name: string;
  quantity: string | null;
  quantity_unit: string | null;
  intended_application: string;
  additional_requirements: string | null;
  status: 'NEW' | 'REVIEWING' | 'APPROVED' | 'DECLINED' | 'FULFILLED';
  notification_status: 'PENDING' | 'SENT' | 'FAILED';
  created_at: Date;
  updated_at: Date;
}

export interface SiteConfigRow {
  key: string;
  value: string;
  description: string | null;
  updated_at: Date;
}

export interface CategoryRow {
  id: string;
  slug: string;
  name: string;
  tagline: string | null;
  description: string | null;
  icon: string | null;
  hero_image: string | null;
  display_order: number;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface ProductRow {
  id: string;
  slug: string;
  name: string;
  botanical_name: string | null;
  category_id: string;
  short_description: string;
  full_description: string;
  form: string;
  applications: string[];
  certifications: string[];
  shelf_life: string | null;
  storage: string | null;
  specifications: Record<string, string>;
  is_active: boolean;
  display_order: number;
  created_at: Date;
  updated_at: Date;
}

export type { QueryResult, PoolClient };

