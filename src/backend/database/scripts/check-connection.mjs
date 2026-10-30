import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();
const { Pool } = pg;

const connectionString = process.env.DATABASE_URL || process.env.DIRECT_URL;

function maskUrl(url) {
  if (!url) return '[NONE]';
  return url.replace(/:\/\/(.*?):(.*?)@/, '://$1:******@');
}

async function checkConnection() {
  console.log('====================================================');
  console.log('KANNIMAR NEON POSTGRESQL CONNECTIVITY CHECK');
  console.log('====================================================');

  if (!connectionString) {
    console.error('[FAIL] DATABASE_URL is not set.');
    console.error('Please configure your Neon connection string in .env.');
    process.exit(1);
  }

  console.log(`Target: ${maskUrl(connectionString)}`);

  // Detect placeholder
  if (connectionString.includes('YOUR_PASSWORD') || connectionString.includes('username:password')) {
    console.warn('[NOTICE] Connection string contains unconfigured placeholder credentials.');
    console.warn('Real database operations require live credentials from your Neon console.');
    process.exit(0);
  }

  const isNeon = connectionString.includes('neon.tech') || connectionString.includes('sslmode=require');
  const pool = new Pool({
    connectionString,
    ssl: isNeon ? { rejectUnauthorized: true } : false,
    connectionTimeoutMillis: 5000,
  });

  const start = Date.now();
  try {
    const res = await pool.query('SELECT NOW() as current_time, current_database() as db_name, version() as pg_version');
    const latency = Date.now() - start;
    console.log(`[PASS] Connected successfully in ${latency}ms.`);
    console.log(`Database: ${res.rows[0].db_name}`);
    console.log(`Server Time: ${res.rows[0].current_time}`);
    console.log(`PostgreSQL Version: ${res.rows[0].pg_version.split(',')[0]}`);
  } catch (err) {
    console.error(`[FAIL] Connection failed: ${err.message}`);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

checkConnection();

