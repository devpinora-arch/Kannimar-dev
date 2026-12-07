/**
 * KANNIMAR E-Commerce V2 - Comprehensive Authentication Test Suite
 * Covers Phase 5 requirements (Tests 1 through 12)
 */

const http = require('http');
const { Pool } = require('pg');
const crypto = require('crypto');
const argon2 = require('d:/Poo/Site A api/node_modules/argon2');
require('dotenv').config({ path: 'd:/Poo/Site A api/.env' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const API_PORT = 3001;
const API_HOST = 'localhost';

function httpRequest(options, body) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(data) });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, body: data });
        }
      });
    });
    req.on('error', reject);
    if (body) {
      req.write(typeof body === 'string' ? body : JSON.stringify(body));
    }
    req.end();
  });
}

function parseJwtPayload(token) {
  const parts = token.split('.');
  if (parts.length < 2) return null;
  const decoded = Buffer.from(parts[1], 'base64').toString('utf8');
  return JSON.parse(decoded);
}

let passCount = 0;
let failCount = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ PASS: ${message}`);
    passCount++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    failCount++;
    throw new Error(`Assertion failed: ${message}`);
  }
}

async function runAuthSuite() {
  console.log('================================================================');
  console.log('KANNIMAR V2 — COMPREHENSIVE AUTHENTICATION & RBAC TEST SUITE');
  console.log('================================================================\n');

  const testSuffix = crypto.randomBytes(4).toString('hex');

  // --- Test 1: Existing admin with valid password ---
  console.log('[Test 1] Existing admin with valid password');
  const adminLoginRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      email: 'admin@kannimar.local',
      password: 'AdminPassword@1234',
    },
  );
  assert(adminLoginRes.status === 200, 'Admin login returned HTTP 200 OK');
  assert(Boolean(adminLoginRes.body?.accessToken), 'Valid access token returned');
  assert(Boolean(adminLoginRes.body?.refreshToken), 'Valid refresh token returned');
  assert(adminLoginRes.body?.user?.email === 'admin@kannimar.local', 'User email verified');
  assert(adminLoginRes.body?.user?.role === 'ADMIN', 'User role is ADMIN');
  assert(adminLoginRes.body?.user?.isActive === true, 'User is active');

  let adminAccessToken = adminLoginRes.body?.accessToken;
  let adminRefreshToken = adminLoginRes.body?.refreshToken;

  // --- Test 2: Admin with invalid password ---
  console.log('\n[Test 2] Admin with invalid password');
  const invalidPwdRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      email: 'admin@kannimar.local',
      password: 'IncorrectPassword@999',
    },
  );
  assert(invalidPwdRes.status === 401, 'Invalid password returned HTTP 401');
  assert(invalidPwdRes.body?.message === 'Invalid email or password', 'Exact generic error message');

  // --- Test 3: Nonexistent email ---
  console.log('\n[Test 3] Nonexistent email address');
  const nonexistentRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      email: `nobody_${testSuffix}@kannimar.local`,
      password: 'SomePassword123#',
    },
  );
  assert(nonexistentRes.status === 401, 'Nonexistent email returned HTTP 401');
  assert(nonexistentRes.body?.message === 'Invalid email or password', 'Exact generic error message');

  // --- Test 4: Inactive account ---
  console.log('\n[Test 4] Inactive account login attempt');
  const inactiveEmail = `inactive_${testSuffix}@kannimar-test.local`;
  const inactiveMobile = `91${Math.floor(10000000 + Math.random() * 90000000)}`;
  const inactiveHash = await argon2.hash('InactivePass123#', {
    type: argon2.argon2id,
    memoryCost: 65536,
    timeCost: 3,
    parallelism: 4,
  });

  await pool.query(
    `INSERT INTO users (user_code, full_name, email, mobile, password_hash, role, is_active)
     VALUES ($1, 'Inactive Test User', $2, $3, $4, 'CUSTOMER', false)`,
    [`INACT-${testSuffix.toUpperCase()}`, inactiveEmail, inactiveMobile, inactiveHash],
  );

  const inactiveLogin = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      email: inactiveEmail,
      password: 'InactivePass123#',
    },
  );
  assert(inactiveLogin.status === 401, 'Inactive account returned HTTP 401');
  assert(
    inactiveLogin.body?.message?.includes('deactivated'),
    'Deactivated account message returned',
  );

  // --- Test 5: Customer login ---
  console.log('\n[Test 5] Customer registration and login');
  const customerEmail = `cust_${testSuffix}@kannimar-test.local`;
  const customerMobile = `92${Math.floor(10000000 + Math.random() * 90000000)}`;
  const customerPassword = 'CustomerPassword123#';

  const regRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Valid Customer Account',
      email: customerEmail,
      mobile: customerMobile,
      password: customerPassword,
    },
  );
  assert(regRes.status === 201, 'Customer registered successfully');

  const custLoginRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      email: customerEmail,
      password: customerPassword,
    },
  );
  assert(custLoginRes.status === 200, 'Customer login returned HTTP 200');
  assert(custLoginRes.body?.user?.role === 'CUSTOMER', 'Customer role verified');
  const customerAccessToken = custLoginRes.body?.accessToken;

  // --- Test 6: JWT access token generation & claims ---
  console.log('\n[Test 6] JWT access token claims verification');
  const claims = parseJwtPayload(adminAccessToken);
  assert(Boolean(claims?.sub), 'JWT contains subject sub');
  assert(claims?.role === 'ADMIN', 'JWT role claim is ADMIN');
  assert(Boolean(claims?.user_code), 'JWT contains user_code');
  assert(Boolean(claims?.session_id), 'JWT contains session_id');

  // --- Test 7: Refresh token flow ---
  console.log('\n[Test 7] Refresh token rotation flow');
  const refreshRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/refresh',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      refreshToken: adminRefreshToken,
    },
  );
  assert(refreshRes.status === 200, 'Refresh returned HTTP 200');
  assert(Boolean(refreshRes.body?.accessToken), 'New access token issued');
  assert(Boolean(refreshRes.body?.refreshToken), 'New refresh token issued');
  assert(
    refreshRes.body?.refreshToken !== adminRefreshToken,
    'Refresh token was rotated atomically',
  );

  // Rotate admin tokens to the newly issued active tokens
  adminAccessToken = refreshRes.body.accessToken;
  adminRefreshToken = refreshRes.body.refreshToken;

  // --- Test 8: Admin RBAC ---
  console.log('\n[Test 8] Admin RBAC authorization');
  const adminOnlyRes = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/auth/admin-only',
    method: 'GET',
    headers: { Authorization: `Bearer ${adminAccessToken}` },
  });
  assert(adminOnlyRes.status === 200, 'Admin accessed /api/auth/admin-only (HTTP 200)');
  assert(adminOnlyRes.body?.message === 'Welcome Admin', 'Admin welcome message confirmed');

  const adminDashboardRes = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/admin/dashboard',
    method: 'GET',
    headers: { Authorization: `Bearer ${adminAccessToken}` },
  });
  assert(adminDashboardRes.status === 200, 'Admin accessed /api/admin/dashboard (HTTP 200)');

  // --- Test 9: Customer RBAC (Blocked from Admin) ---
  console.log('\n[Test 9] Customer RBAC forbidden from Admin resources');
  const custForbiddenAdminOnly = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/auth/admin-only',
    method: 'GET',
    headers: { Authorization: `Bearer ${customerAccessToken}` },
  });
  assert(custForbiddenAdminOnly.status === 403, 'Customer blocked with HTTP 403 Forbidden on admin-only');

  const custForbiddenDashboard = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/admin/dashboard',
    method: 'GET',
    headers: { Authorization: `Bearer ${customerAccessToken}` },
  });
  assert(custForbiddenDashboard.status === 403, 'Customer blocked with HTTP 403 Forbidden on dashboard');

  // --- Test 10: Password change ---
  console.log('\n[Test 10] Authenticated password change');
  const pwdUserEmail = `pwduser_${testSuffix}@kannimar-test.local`;
  const pwdUserMobile = `94${Math.floor(10000000 + Math.random() * 90000000)}`;
  const initPassword = 'InitialPassword123#';
  const newPassword = 'NewSecretPassword123#';

  await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Password Change User',
      email: pwdUserEmail,
      mobile: pwdUserMobile,
      password: initPassword,
    },
  );

  const pwdLoginRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { email: pwdUserEmail, password: initPassword },
  );
  const pwdUserToken = pwdLoginRes.body?.accessToken;

  const changePwdRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/change-password',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${pwdUserToken}`,
      },
    },
    {
      currentPassword: initPassword,
      newPassword: newPassword,
      confirmPassword: newPassword,
    },
  );
  assert(changePwdRes.status === 200, 'Password change returned HTTP 200');
  assert(changePwdRes.body?.success === true, 'Password change success: true');

  // --- Test 11: Login after password change ---
  console.log('\n[Test 11] Login after password change');
  const oldPwdAttempt = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { email: pwdUserEmail, password: initPassword },
  );
  assert(oldPwdAttempt.status === 401, 'Login with old password fails (HTTP 401)');

  const newPwdAttempt = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { email: pwdUserEmail, password: newPassword },
  );
  assert(newPwdAttempt.status === 200, 'Login with new password succeeds (HTTP 200)');
  const newPwdSessionToken = newPwdAttempt.body?.accessToken;
  const newPwdRefreshToken = newPwdAttempt.body?.refreshToken;

  // --- Test 12: Logout and token invalidation ---
  console.log('\n[Test 12] Logout and session invalidation');
  const logoutRes = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/auth/logout',
    method: 'POST',
    headers: { Authorization: `Bearer ${newPwdSessionToken}` },
  });
  assert(logoutRes.status === 200, 'Logout returned HTTP 200');
  assert(logoutRes.body?.success === true, 'Logout success: true confirmed');
  assert(logoutRes.body?.message === 'Logged out successfully', 'Logged out message confirmed');

  // Attempting to refresh with the revoked session refresh token must fail with 401
  const revokedRefresh = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/refresh',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { refreshToken: newPwdRefreshToken },
  );
  assert(revokedRefresh.status === 401, 'Revoked session cannot refresh (HTTP 401)');

  console.log('\n================================================================');
  console.log(`AUTH SUITE RESULTS: ${passCount} PASSED, ${failCount} FAILED`);
  console.log('================================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

runAuthSuite()
  .catch((err) => {
    console.error('Auth Suite Fatal Error:', err);
    process.exit(1);
  })
  .finally(() => {
    pool.end();
  });
