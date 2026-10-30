import type { DatabaseConfig } from './database.types';

/**
 * Masks sensitive credentials (password, auth token) from connection strings for safe logging.
 */
export function maskConnectionString(rawUrl?: string): string {
  if (!rawUrl) return '[EMPTY]';
  try {
    const parsed = new URL(rawUrl);
    if (parsed.password) {
      parsed.password = '******';
    }
    return parsed.toString();
  } catch {
    // Regex fallback if URL parser fails on non-standard connection string
    return rawUrl.replace(/:\/\/(.*?):(.*?)@/, '://$1:******@');
  }
}

/**
 * Validates and constructs database pool configuration for Neon PostgreSQL.
 */
export function getDatabaseConfig(): DatabaseConfig {
  const connectionString = process.env.DATABASE_URL || process.env.DIRECT_URL;

  if (!connectionString) {
    throw new Error(
      'Missing DATABASE_URL environment variable. Neon PostgreSQL connection string must be configured.'
    );
  }

  // Neon requires SSL. Ensure sslmode is present or configure SSL object.
  const isNeonHost = connectionString.includes('neon.tech');
  const hasSslMode = connectionString.includes('sslmode=');

  let finalUrl = connectionString;
  if (isNeonHost && !hasSslMode) {
    finalUrl += connectionString.includes('?') ? '&sslmode=require' : '?sslmode=require';
  }

  return {
    connectionString: finalUrl,
    max: process.env.DB_POOL_MAX ? parseInt(process.env.DB_POOL_MAX, 10) : 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
    statementTimeoutMillis: 10000,
    ssl: isNeonHost || finalUrl.includes('sslmode=require')
      ? { rejectUnauthorized: true }
      : false,
  };
}

