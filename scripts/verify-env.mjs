import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

console.log('====================================================');
console.log('KANNIMAR ENVIRONMENT CONFIGURATION VALIDATION');
console.log('====================================================');

let successes = 0;
let failures = 0;

function assert(condition, testName, details = '') {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    successes++;
  } else {
    console.error(`[FAIL] ${testName} - ${details}`);
    failures++;
  }
}

// 1. Check Root .env and .env.example
const rootEnvPath = path.resolve('.env');
const rootEnvExamplePath = path.resolve('.env.example');
assert(fs.existsSync(rootEnvPath), 'Root .env exists', `Missing ${rootEnvPath}`);
assert(fs.existsSync(rootEnvExamplePath), 'Root .env.example exists', `Missing ${rootEnvExamplePath}`);

// 2. Check Backend .env and .env.example
const backendEnvPath = path.resolve('src/backend/.env');
const backendEnvExamplePath = path.resolve('src/backend/.env.example');
assert(fs.existsSync(backendEnvPath), 'Backend src/backend/.env exists', `Missing ${backendEnvPath}`);
assert(fs.existsSync(backendEnvExamplePath), 'Backend src/backend/.env.example exists', `Missing ${backendEnvExamplePath}`);

// 3. Verify .gitignore rules
const gitignore = fs.readFileSync('.gitignore', 'utf8');
assert(
  gitignore.includes('.env') &&
  gitignore.includes('!.env.example') &&
  gitignore.includes('!src/backend/.env.example'),
  '.gitignore correctly ignores .env files while whitelisting .env.example templates'
);

// Verify git status / check-ignore output
try {
  const checkIgnored = execSync('git check-ignore .env src/backend/.env', { encoding: 'utf8' }).trim();
  assert(checkIgnored.includes('.env') && checkIgnored.includes('src/backend/.env'), 'Git actively ignores .env files');
} catch (err) {
  assert(false, 'Git check-ignore command failed', err.message);
}

// 4. Verify Root .env required variable names
const rootEnv = fs.readFileSync(rootEnvPath, 'utf8');
const requiredRootVars = [
  'NODE_ENV',
  'PORT',
  'VITE_PORT',
  'VITE_API_BASE_URL',
  'CORS_ORIGIN',
  'DATABASE_URL',
  'VITE_CONTACT_EMAIL',
  'VITE_CONTACT_PHONE',
  'VITE_WHATSAPP_PHONE',
  'NOTIFICATION_RECIPIENT',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'SMTP_SECURE',
  'VITE_SMTP_HOST',
];

for (const v of requiredRootVars) {
  assert(rootEnv.includes(`${v}=`) || rootEnv.includes(`${v} =`), `Root .env declares variable: ${v}`);
}

// 5. Verify Backend .env required variable names
const backendEnv = fs.readFileSync(backendEnvPath, 'utf8');
const requiredBackendVars = [
  'NODE_ENV',
  'PORT',
  'CORS_ORIGIN',
  'DATABASE_URL',
  'NOTIFICATION_RECIPIENT',
  'SMTP_HOST',
  'SMTP_PORT',
  'SMTP_USER',
  'SMTP_PASS',
  'SMTP_SECURE',
];

for (const v of requiredBackendVars) {
  assert(backendEnv.includes(`${v}=`) || backendEnv.includes(`${v} =`), `Backend .env declares variable: ${v}`);
}

// 6. Verify No Real Secrets Invented (Security & Hygiene check)
assert(
  rootEnv.includes('MANUAL CONFIGURATION REQUIRED'),
  'Root .env clearly flags missing secrets for manual configuration'
);
assert(
  backendEnv.includes('MANUAL CONFIGURATION REQUIRED'),
  'Backend .env clearly flags missing secrets for manual configuration'
);
assert(
  rootEnv.includes('SMTP_PASS=""') && backendEnv.includes('SMTP_PASS=""'),
  'Sensitive SMTP password remains uninvented and blank'
);

// 7. Verify Neon PostgreSQL Database Configuration (Zero Prisma)
const dbConfig = fs.readFileSync('src/backend/database/database.config.ts', 'utf8');
assert(
  dbConfig.includes('DATABASE_URL') && dbConfig.includes('neon.tech') && dbConfig.includes('sslmode=require'),
  'Database configuration securely binds to Neon PostgreSQL with SSL'
);

// 8. Verify Frontend Service respects VITE_API_BASE_URL
const enquiryService = fs.readFileSync('src/services/enquiryService.ts', 'utf8');
assert(
  enquiryService.includes('VITE_API_BASE_URL'),
  'EnquiryService implements configurable API_BASE using VITE_API_BASE_URL'
);

console.log('====================================================');
console.log(`ENV VALIDATION SUMMARY: ${successes} PASSED, ${failures} FAILED`);
console.log('====================================================');

if (failures > 0) {
  process.exit(1);
}
