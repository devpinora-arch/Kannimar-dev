# Neon PostgreSQL Database Architecture (Direct pg Driver)

> **Platform**: KANNIMAR Agro Processing Platform  
> **Database Engine**: Neon PostgreSQL (Serverless Cloud PostgreSQL)  
> **Driver**: Node.js `pg` (`pg.Pool`)  
> **ORM Status**: Zero ORM / Zero Prisma Dependencies  
> **Architecture Style**: Direct Parameterized SQL Queries & Lightweight Versioned Migrations

---

## 1. Architectural Overview

The KANNIMAR application connects directly to **Neon PostgreSQL** using the standard Node.js `pg` driver with connection pooling (`pg.Pool`). All Prisma ORM layers (`prisma`, `@prisma/client`, `prisma.config.ts`, `schema.prisma`) have been completely decommissioned and excised from the runtime and build toolchain.

```
┌────────────────────────────────────────────────────────┐
│                   React 19 Frontend                    │
│   (Home, Products, Quality, About, Contact, Sample)   │
└───────────────────────────┬────────────────────────────┘
                            │ HTTP / REST API
┌───────────────────────────▼────────────────────────────┐
│      Vite Backend API Middleware / NestJS Services     │
│       (/api/v1/enquiries/*, /api/v1/health, etc.)      │
└───────────────────────────┬────────────────────────────┘
                            │ Parameterized Queries ($1, $2...)
┌───────────────────────────▼────────────────────────────┐
│         DatabaseService (src/backend/database)         │
│          pg.Pool (Max 10, SSL: rejectUnauthorized)     │
└───────────────────────────┬────────────────────────────┘
                            │ SSL Connection (sslmode=require)
┌───────────────────────────▼────────────────────────────┐
│             Neon Serverless PostgreSQL                 │
│      - Pooled URL (ep-*-pooler.neon.tech) for app      │
│      - Direct URL (ep-*.neon.tech) for migrations      │
└────────────────────────────────────────────────────────┘
```

---

## 2. Neon Connection Strategy

Neon provides two distinct connection endpoints for each PostgreSQL project:

1. **`DATABASE_URL` (Connection Pooler)**:
   - Contains `-pooler` in the host name.
   - Powered by PgBouncer to handle high concurrency with low memory footprint.
   - **Used by**: Application runtime queries in `DatabaseService` and `viteApiPlugin.js`.
   - **Example**:
     ```env
     DATABASE_URL="postgresql://neondb_owner:YOUR_PASSWORD@ep-sample-pooler.us-east-2.aws.neon.tech/neondb?sslmode=require"
     ```

2. **`DIRECT_URL` (Direct Connection)**:
   - Does NOT contain `-pooler`.
   - Connects directly to the PostgreSQL compute node.
   - **Used by**: Migration scripts (`npm run db:migrate`) requiring transactional DDL operations.
   - **Example**:
     ```env
     DIRECT_URL="postgresql://neondb_owner:YOUR_PASSWORD@ep-sample.us-east-2.aws.neon.tech/neondb?sslmode=require"
     ```

---

## 3. Database Module Architecture

All database access logic is organized cleanly under `src/backend/database/` (and aliased at `apps/api/src/database/` for monorepo readiness):

- [`database.types.ts`](file:///d:/Poo/Site%20A/src/backend/database/database.types.ts): TypeScript interfaces for tables (`ContactEnquiryRow`, `SampleRequestRow`, `CategoryRow`, `ProductRow`, `SiteConfigRow`), pool configs, and health status.
- [`database.config.ts`](file:///d:/Poo/Site%20A/src/backend/database/database.config.ts): Configuration parser, SSL policy validator, connection timeout settings, and credential masking for safe logging.
- [`database.service.ts`](file:///d:/Poo/Site%20A/src/backend/database/database.service.ts): Singleton connection service managing the shared `pg.Pool`, query execution, transactional blocks (`BEGIN`, `COMMIT`, `ROLLBACK`), and health checks.
- [`database.module.ts`](file:///d:/Poo/Site%20A/src/backend/database/database.module.ts): NestJS-compatible module container for dependency injection.
- [`scripts/migrate.mjs`](file:///d:/Poo/Site%20A/src/backend/database/scripts/migrate.mjs): Pure SQL migration runner tracking applied migrations in `_migrations`.
- [`scripts/check-connection.mjs`](file:///d:/Poo/Site%20A/src/backend/database/scripts/check-connection.mjs): Connectivity diagnostic tool testing live Neon PostgreSQL connection and latency.

---

## 4. Query Safety & Parameterization

Every query executed against Neon PostgreSQL uses strict parameter substitution:

```typescript
// Parameterized SQL query ensures 100% SQL injection immunity
const insertSql = `
  INSERT INTO contact_enquiries (
    id, reference_id, full_name, company_name, email, phone,
    subject, category_id, message, status, notification_status,
    created_at, updated_at
  ) VALUES (
    $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13
  )
`;

await db.query(insertSql, [
  id,
  referenceId,
  dto.fullName.trim(),
  dto.companyName?.trim() || null,
  dto.email.trim(),
  dto.phone.trim(),
  dto.subject.trim(),
  dto.categoryId || null,
  dto.message.trim(),
  'NEW',
  'PENDING',
  timestamp,
  timestamp,
]);
```

---

## 5. Migration System (Without Prisma)

The custom SQL migration runner operates deterministically without Prisma:

1. Migrations are stored as plain SQL files in `src/backend/database/migrations/`:
   - `001_initial_schema.sql`: Table definitions, foreign keys, and indexes.
   - `002_seed_initial_catalogue.sql`: Non-destructive seed using `ON CONFLICT DO NOTHING`.
2. Applied migrations are recorded in the `_migrations` table.
3. Each migration is executed inside a database transaction (`BEGIN` / `COMMIT`). If an error occurs, it is rolled back automatically (`ROLLBACK`).
4. To execute migrations:
   ```bash
   npm run db:migrate
   ```

---

## 6. Preserved Database Tables

| Table Name | Description | Key Indexes |
| :--- | :--- | :--- |
| `contact_enquiries` | Commercial customer enquiries | `status`, `email`, `created_at` |
| `sample_requests` | Sample evaluation tickets | `status`, `email`, `product_id`, `created_at` |
| `categories` | Product family catalogue taxonomy | `slug`, `display_order` |
| `products` | Core B2B products | `slug`, `category_id`, `is_active` |
| `site_config` | Dynamic key-value configuration | `key` (PRIMARY KEY) |
| `_migrations` | Migration version history table | `name` (UNIQUE) |

