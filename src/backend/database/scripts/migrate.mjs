import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';
import dotenv from 'dotenv';

// Load environment configuration
dotenv.config();
const { Pool } = pg;

const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;

function maskUrl(url) {
  if (!url) return '[NONE]';
  return url.replace(/:\/\/(.*?):(.*?)@/, '://$1:******@');
}

async function runMigrations() {
  console.log('====================================================');
  console.log('KANNIMAR POSTGRESQL MIGRATION RUNNER (NO PRISMA)');
  console.log('====================================================');

  if (!connectionString) {
    console.error('[ERROR] DATABASE_URL or DIRECT_URL is missing.');
    console.error('Please configure your Neon PostgreSQL connection string in .env.');
    process.exit(1);
  }

  console.log(`[Migrator] Target Database: ${maskUrl(connectionString)}`);

  const isNeon = connectionString.includes('neon.tech') || connectionString.includes('sslmode=require');
  const pool = new Pool({
    connectionString,
    ssl: isNeon ? { rejectUnauthorized: true } : false,
    connectionTimeoutMillis: 10000,
  });

  const client = await pool.connect();

  try {
    // 1. Verify connection
    await client.query('SELECT 1');
    console.log('[Migrator] Database connection verified successfully.');

    // 2. Ensure migration tracking table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS _migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    // 3. Get applied migrations
    const res = await client.query('SELECT name FROM _migrations ORDER BY id ASC');
    const appliedNames = new Set(res.rows.map((r) => r.name));

    // 4. Read migration files
    const migrationsDir = path.resolve('src/backend/database/migrations');
    if (!fs.existsSync(migrationsDir)) {
      console.warn(`[Migrator] Migrations directory not found at ${migrationsDir}`);
      return;
    }

    const files = fs
      .readdirSync(migrationsDir)
      .filter((f) => f.endsWith('.sql'))
      .sort();

    console.log(`[Migrator] Found ${files.length} migration file(s).`);

    let newlyApplied = 0;

    for (const file of files) {
      if (appliedNames.has(file)) {
        console.log(`[Migrator] [SKIP] Migration already applied: ${file}`);
        continue;
      }

      console.log(`[Migrator] [APPLY] Applying migration: ${file}...`);
      const filePath = path.join(migrationsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');

      // Execute migration inside transaction
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO _migrations (name) VALUES ($1)', [file]);
        await client.query('COMMIT');
        console.log(`[Migrator] [SUCCESS] Successfully applied: ${file}`);
        newlyApplied++;
      } catch (err) {
        await client.query('ROLLBACK');
        console.error(`[Migrator] [FAILED] Error applying ${file}:`, err.message);
        throw err;
      }
    }

    console.log('----------------------------------------------------');
    console.log(`[Migrator] Finished. Newly applied: ${newlyApplied}. Total tracked: ${appliedNames.size + newlyApplied}.`);
    console.log('====================================================');
  } finally {
    client.release();
    await pool.end();
  }
}

runMigrations().catch((err) => {
  console.error('[Migrator FATAL]', err.message);
  process.exit(1);
});

