import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;
const DATA_DIR = path.resolve('data');
const STORAGE_FILE = path.resolve('data/enquiries.json');

// Direct PostgreSQL connection pool for Neon
let dbPool = null;
function getPool() {
  if (dbPool) return dbPool;

  const url = process.env.DATABASE_URL || process.env.DIRECT_URL;
  if (!url || url.includes('YOUR_PASSWORD') || url.includes('username:password')) {
    return null;
  }

  try {
    const isNeon = url.includes('neon.tech') || url.includes('sslmode=require');
    dbPool = new Pool({
      connectionString: url,
      ssl: isNeon ? { rejectUnauthorized: true } : false,
      connectionTimeoutMillis: 5000,
    });
    dbPool.on('error', (err) => {
      console.warn('[ViteApi] Database pool client warning:', err.message);
    });
  } catch (err) {
    console.warn('[ViteApi] Pool init deferred:', err.message);
  }
  return dbPool;
}

function initStorage() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORAGE_FILE)) {
    fs.writeFileSync(
      STORAGE_FILE,
      JSON.stringify({ contactEnquiries: [], sampleRequests: [] }, null, 2),
      'utf8'
    );
  }
}

function readStorage() {
  initStorage();
  try {
    return JSON.parse(fs.readFileSync(STORAGE_FILE, 'utf8'));
  } catch {
    return { contactEnquiries: [], sampleRequests: [] };
  }
}

function writeStorage(data) {
  initStorage();
  fs.writeFileSync(STORAGE_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// In-memory rate limiting map: ip -> array of timestamps
const rateLimits = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 60 * 1000;
  const timestamps = (rateLimits.get(ip) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= 15) {
    return true;
  }
  timestamps.push(now);
  rateLimits.set(ip, timestamps);
  return false;
}

export function kannimarApiPlugin() {
  return {
    name: 'kannimar-backend-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // Health check endpoint
        if (req.method === 'GET' && req.url === '/api/v1/health') {
          res.setHeader('Content-Type', 'application/json');
          const pool = getPool();
          if (!pool) {
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                status: 'standby',
                database: 'audit-store',
                message: 'Neon PostgreSQL credentials unconfigured. Running on audit store.',
              })
            );
            return;
          }

          const start = Date.now();
          try {
            await pool.query('SELECT 1');
            res.statusCode = 200;
            res.end(
              JSON.stringify({
                status: 'healthy',
                database: 'neon-postgresql',
                latencyMs: Date.now() - start,
              })
            );
          } catch (err) {
            res.statusCode = 503;
            res.end(
              JSON.stringify({
                status: 'unhealthy',
                database: 'neon-postgresql',
                error: err.message,
              })
            );
          }
          return;
        }

        if (!req.url.startsWith('/api/v1/enquiries')) {
          return next();
        }

        const clientIp = req.socket.remoteAddress || '127.0.0.1';

        // Rate limiting check
        if (isRateLimited(clientIp)) {
          res.statusCode = 429;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              success: false,
              message: 'Rate limit exceeded. Please wait a moment before sending another request.',
            })
          );
          return;
        }

        // 1. GET /api/v1/enquiries/reference/:id
        if (req.method === 'GET' && req.url.startsWith('/api/v1/enquiries/reference/')) {
          const parts = req.url.split('/');
          const referenceId = decodeURIComponent(parts[parts.length - 1] || '').trim().toUpperCase();

          // Try direct PostgreSQL parameterized query first
          const pool = getPool();
          if (pool) {
            try {
              const contactQuery = `SELECT reference_id, status, created_at FROM contact_enquiries WHERE reference_id = $1 LIMIT 1`;
              const contactRes = await pool.query(contactQuery, [referenceId]);
              if (contactRes.rows.length > 0) {
                const row = contactRes.rows[0];
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    success: true,
                    data: {
                      referenceId: row.reference_id,
                      type: 'CONTACT',
                      status: row.status,
                      receivedAt: row.created_at,
                    },
                  })
                );
                return;
              }

              const sampleQuery = `SELECT reference_id, status, created_at FROM sample_requests WHERE reference_id = $1 LIMIT 1`;
              const sampleRes = await pool.query(sampleQuery, [referenceId]);
              if (sampleRes.rows.length > 0) {
                const row = sampleRes.rows[0];
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    success: true,
                    data: {
                      referenceId: row.reference_id,
                      type: 'SAMPLE',
                      status: row.status,
                      receivedAt: row.created_at,
                    },
                  })
                );
                return;
              }
            } catch {
              // Proceed to local fallback on query error
            }
          }

          // Fallback to local audit storage
          const store = readStorage();
          const contact = store.contactEnquiries.find((c) => c.referenceId === referenceId);
          if (contact) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                success: true,
                data: {
                  referenceId: contact.referenceId,
                  type: 'CONTACT',
                  status: contact.status,
                  receivedAt: contact.createdAt,
                },
              })
            );
            return;
          }

          const sample = store.sampleRequests.find((s) => s.referenceId === referenceId);
          if (sample) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(
              JSON.stringify({
                success: true,
                data: {
                  referenceId: sample.referenceId,
                  type: 'SAMPLE',
                  status: sample.status,
                  receivedAt: sample.createdAt,
                },
              })
            );
            return;
          }

          res.statusCode = 404;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: false, message: 'Reference ticket not found.' }));
          return;
        }

        // 2. Parse Body for POST endpoints
        if (req.method === 'POST') {
          let body = '';
          let sizeExceeded = false;
          const MAX_SIZE = 100 * 1024; // 100KB max payload

          req.on('data', (chunk) => {
            body += chunk;
            if (body.length > MAX_SIZE) {
              sizeExceeded = true;
            }
          });

          req.on('end', async () => {
            if (sizeExceeded) {
              res.statusCode = 413;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, message: 'Payload too large.' }));
              return;
            }

            let payload;
            try {
              payload = JSON.parse(body || '{}');
            } catch {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, message: 'Malformed JSON payload.' }));
              return;
            }

            // POST /api/v1/enquiries/contact
            if (req.url === '/api/v1/enquiries/contact') {
              // Honeypot spam check
              const hp = payload.website_hp || payload._website_hp;
              if (hp && hp.trim() !== '') {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: 'Spam detected.' }));
                return;
              }

              // Required fields check
              if (!payload.fullName || !payload.email || !payload.phone || !payload.subject || !payload.message || !payload.privacyConsent) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: 'Missing required inquiry fields.' }));
                return;
              }

              const id = crypto.randomUUID();
              const referenceId = `KAP-CNT-2026-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
              const timestamp = new Date().toISOString();

              // Write to Neon PostgreSQL via pg parameterized query if available
              const pool = getPool();
              if (pool) {
                try {
                  const sql = `
                    INSERT INTO contact_enquiries (
                      id, reference_id, full_name, company_name, email, phone,
                      subject, category_id, message, status, notification_status,
                      created_at, updated_at
                    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
                  `;
                  await pool.query(sql, [
                    id,
                    referenceId,
                    payload.fullName.trim(),
                    payload.companyName ? payload.companyName.trim() : null,
                    payload.email.trim(),
                    payload.phone.trim(),
                    payload.subject.trim(),
                    payload.categoryId || null,
                    payload.message.trim(),
                    'NEW',
                    'PENDING',
                    timestamp,
                    timestamp,
                  ]);
                } catch (e) {
                  console.warn('[ViteApi] Database write fallback:', e.message);
                }
              }

              // Also persist to audit store
              const store = readStorage();
              store.contactEnquiries.push({
                id,
                referenceId,
                fullName: payload.fullName.trim(),
                companyName: payload.companyName ? payload.companyName.trim() : '',
                email: payload.email.trim(),
                phone: payload.phone.trim(),
                subject: payload.subject.trim(),
                categoryId: payload.categoryId || '',
                message: payload.message.trim(),
                privacyConsent: true,
                status: 'NEW',
                notificationStatus: 'PENDING',
                emailNotificationStatus: 'PENDING',
                createdAt: timestamp,
                updatedAt: timestamp,
              });
              writeStorage(store);

              res.statusCode = 201;
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: true,
                  referenceId,
                  message: 'Your commercial inquiry has been received. Our sales desk will respond within 24 business hours.',
                })
              );
              return;
            }

            // POST /api/v1/enquiries/sample
            if (req.url === '/api/v1/enquiries/sample') {
              const sampleHp = payload.company_website_hp || payload.website_hp || payload._website_hp;
              if (sampleHp && sampleHp.trim() !== '') {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: 'Spam detected.' }));
                return;
              }

              if (!payload.fullName || !payload.email || !payload.phone || !payload.country || !payload.product || !payload.intendedApplication || !payload.privacyConsent) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ success: false, message: 'Missing required sample request fields.' }));
                return;
              }

              const id = crypto.randomUUID();
              const referenceId = `KAP-SMP-2026-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
              const timestamp = new Date().toISOString();

              const pool = getPool();
              if (pool) {
                try {
                  const sql = `
                    INSERT INTO sample_requests (
                      id, reference_id, full_name, company_name, email, phone,
                      country, state, city, product_id, product_name, quantity,
                      quantity_unit, intended_application, additional_requirements,
                      status, notification_status, created_at, updated_at
                    ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)
                  `;
                  await pool.query(sql, [
                    id,
                    referenceId,
                    payload.fullName.trim(),
                    payload.companyName ? payload.companyName.trim() : null,
                    payload.email.trim(),
                    payload.phone.trim(),
                    payload.country.trim(),
                    payload.state ? payload.state.trim() : null,
                    payload.city ? payload.city.trim() : null,
                    payload.product.trim(),
                    payload.product.trim(),
                    payload.quantity || '250g',
                    payload.quantityUnit || 'Grams',
                    payload.intendedApplication.trim(),
                    payload.additionalRequirements ? payload.additionalRequirements.trim() : null,
                    'NEW',
                    'PENDING',
                    timestamp,
                    timestamp,
                  ]);
                } catch (e) {
                  console.warn('[ViteApi] Database write fallback:', e.message);
                }
              }

              const store = readStorage();
              store.sampleRequests.push({
                id,
                referenceId,
                fullName: payload.fullName.trim(),
                companyName: payload.companyName ? payload.companyName.trim() : '',
                email: payload.email.trim(),
                phone: payload.phone.trim(),
                country: payload.country.trim(),
                state: payload.state ? payload.state.trim() : '',
                city: payload.city ? payload.city.trim() : '',
                productCategory: payload.productCategory || '',
                product: payload.product.trim(),
                productName: payload.product.trim(),
                quantity: payload.quantity || '250g',
                quantityUnit: payload.quantityUnit || 'Grams',
                intendedApplication: payload.intendedApplication.trim(),
                additionalRequirements: payload.additionalRequirements ? payload.additionalRequirements.trim() : '',
                privacyConsent: true,
                status: 'NEW',
                notificationStatus: 'PENDING',
                emailNotificationStatus: 'PENDING',
                createdAt: timestamp,
                updatedAt: timestamp,
              });
              writeStorage(store);

              res.statusCode = 201;
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: true,
                  referenceId,
                  message: 'Your sample request has been registered. Our technical team will verify testing requirements and confirm courier dispatch.',
                })
              );
              return;
            }

            next();
          });
          return;
        }

        next();
      });
    },
  };
}
