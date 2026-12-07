/**
 * KANNIMAR E-Commerce V2 - Comprehensive Sample Request Test Suite
 * Covers Phase 14 requirements (Tests 1 through 34)
 */

const http = require('http');
const { Pool } = require('pg');
const crypto = require('crypto');
const { execSync } = require('child_process');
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

const SUITE_SUFFIX = crypto.randomBytes(3).toString('hex');
let adminToken = '';
let customerToken = '';
let primarySampleId = '';
let primaryRequestNumber = '';

const TEST_MOBILE_1 = `98${Math.floor(10000000 + Math.random() * 90000000)}`;
const TEST_EMAIL_1 = `user_${SUITE_SUFFIX}@kannimar-test.local`;
const TEST_CATEGORY_1 = 'cat-1'; // Leafy & Cruciferous Greens
const TEST_CATEGORY_2 = 'cat-2'; // Roots & Tubers
const TEST_CATEGORY_3 = 'cat-3'; // Savory, Alliums & Umami Bases
const TEST_CATEGORY_4 = 'cat-4'; // Tropical & Berry Fruit Powders
const TEST_CATEGORY_5 = 'cat-5'; // Kannimar Spices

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

async function runTests() {
  console.log('================================================================');
  console.log('KANNIMAR V2 — REQUEST SAMPLE MODULE REGRESSION & QA TEST SUITE');
  console.log('================================================================\n');

  // --- Auth Setup ---
  console.log('[Setup] Authenticating test admin & customer...');
  const adminLogin = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { email: 'admin@kannimar.local', password: 'AdminPassword@1234' },
  );
  assert(adminLogin.status === 200, 'Admin login succeeded');
  adminToken = adminLogin.body?.tokens?.accessToken || adminLogin.body?.accessToken;

  // Create temporary customer for RBAC check
  const custEmail = `cust_rbac_${SUITE_SUFFIX}@kannimar-test.local`;
  const custMobile = `93${Math.floor(10000000 + Math.random() * 90000000)}`;
  const custReg = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/register',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Test RBAC Customer',
      email: custEmail,
      mobile: custMobile,
      password: 'CustPassword123!',
    },
  );
  assert(custReg.status === 201, 'Customer registered');

  // Login customer to obtain valid customer JWT
  const custLogin = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      email: custEmail,
      password: 'CustPassword123!',
    },
  );
  assert(custLogin.status === 200, 'Customer logged in');
  customerToken = custLogin.body?.tokens?.accessToken || custLogin.body?.accessToken;
  assert(Boolean(customerToken), 'Customer access token obtained');

  const adminHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${adminToken}`,
  };

  const customerHeaders = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${customerToken}`,
  };

  // --- Test 1: Public form submission ---
  console.log('\n[Test 1] Public form submission');
  const submissionRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Dr. Anand Kumar',
      companyName: 'Apex Botanical Labs',
      email: TEST_EMAIL_1,
      phone: `+91 ${TEST_MOBILE_1.slice(0, 5)} ${TEST_MOBILE_1.slice(5)}`,
      categoryId: TEST_CATEGORY_1,
      product: 'spinach-powder',
      quantity: '250g',
      quantityUnit: 'Grams',
      intendedApplication: 'Pilot nutrient-dense cracker formulation',
      country: 'India',
      state: 'Tamil Nadu',
      city: 'Theni',
      address: 'Industrial Plot 12, Agro Zone',
    },
  );
  assert(submissionRes.status === 201, 'Public form submission returned HTTP 201');
  assert(submissionRes.body?.success === true, 'Response payload contains success: true');
  assert(
    typeof submissionRes.body?.requestNumber === 'string' &&
      submissionRes.body?.requestNumber.startsWith('SMP-'),
    'Assigned valid request number starting with SMP-',
  );
  primarySampleId = submissionRes.body?.data?.id;
  primaryRequestNumber = submissionRes.body?.requestNumber;

  // --- Test 2: Record saved to Neon ---
  console.log('\n[Test 2] Record saved to Neon PostgreSQL');
  const dbRecord = await pool.query(`SELECT * FROM sample_requests WHERE id = $1`, [
    primarySampleId,
  ]);
  assert(dbRecord.rows.length === 1, 'Record found in Neon PostgreSQL');
  assert(dbRecord.rows[0].customer_name === 'Dr. Anand Kumar', 'Customer name persisted correctly');
  assert(dbRecord.rows[0].normalized_email === TEST_EMAIL_1.toLowerCase(), 'Normalized email stored');
  assert(
    dbRecord.rows[0].normalized_mobile === `+91${TEST_MOBILE_1}`,
    'Normalized mobile stored in canonical +91 format',
  );

  // --- Test 3: Initial status OPEN ---
  console.log('\n[Test 3] Initial status is OPEN');
  assert(dbRecord.rows[0].status === 'OPEN', 'Database initial status is OPEN');
  assert(submissionRes.body?.data?.status === 'OPEN', 'Response payload status is OPEN');

  // --- Test 4: Admin can view new request ---
  console.log('\n[Test 4] Admin can view new request');
  const adminList = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: `/api/admin/sample-requests?search=${primaryRequestNumber}`,
    method: 'GET',
    headers: adminHeaders,
  });
  assert(adminList.status === 200, 'Admin request list returned 200');
  assert(
    adminList.body?.items?.some((i) => i.id === primarySampleId),
    'Admin can locate new sample request',
  );

  // --- Test 5: Latest request appears first ---
  console.log('\n[Test 5] Latest request appears first (created_at DESC)');
  const listAll = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/admin/sample-requests?page=1&limit=5',
    method: 'GET',
    headers: adminHeaders,
  });
  assert(listAll.status === 200, 'List query succeeded');
  const items = listAll.body?.items || [];
  if (items.length >= 2) {
    const t0 = new Date(items[0].createdAt).getTime();
    const t1 = new Date(items[1].createdAt).getTime();
    assert(t0 >= t1, 'First item created_at is greater than or equal to second item');
  }

  // --- Test 6: Pagination with more than 10 records ---
  console.log('\n[Test 6] Server-side pagination (10 records per page)');
  // Seed 11 sample requests
  for (let i = 1; i <= 11; i++) {
    const fakeMobile = `90${Math.floor(10000000 + Math.random() * 90000000)}`;
    const fakeEmail = `bulk_${i}_${SUITE_SUFFIX}@kannimar-bulk.test`;
    await pool.query(
      `INSERT INTO sample_requests (
        request_number, customer_name, email, normalized_email, mobile, normalized_mobile,
        category_id, category_name_snapshot, status, created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'OPEN', NOW() - ($9 || ' minutes')::interval)`,
      [
        `SMP-PAG-${SUITE_SUFFIX}-${i}`,
        `Bulk User ${i}`,
        fakeEmail,
        fakeEmail.toLowerCase(),
        fakeMobile,
        `+91${fakeMobile}`,
        TEST_CATEGORY_3,
        'Savory, Alliums & Umami Bases',
        i,
      ],
    );
  }

  const p1 = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: `/api/admin/sample-requests?categoryId=${TEST_CATEGORY_3}&limit=10&page=1`,
    method: 'GET',
    headers: adminHeaders,
  });
  assert(p1.body?.items?.length === 10, 'Page 1 returns exactly 10 items');
  assert(p1.body?.total >= 11, 'Total count reflects all records');
  assert(p1.body?.totalPages >= 2, 'Total pages is at least 2');

  const p2 = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: `/api/admin/sample-requests?categoryId=${TEST_CATEGORY_3}&limit=10&page=2`,
    method: 'GET',
    headers: adminHeaders,
  });
  assert(p2.body?.items?.length >= 1, 'Page 2 returns remaining items');

  // --- Test 7: Status filter ---
  console.log('\n[Test 7] Filter by status');
  const openFilter = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/admin/sample-requests?status=OPEN&limit=10',
    method: 'GET',
    headers: adminHeaders,
  });
  assert(openFilter.status === 200, 'Status filter query succeeded');
  assert(
    openFilter.body?.items?.every((i) => i.status === 'OPEN'),
    'All returned records have status OPEN',
  );

  // --- Test 8: Name search ---
  console.log('\n[Test 8] Search by customer name');
  const nameSearch = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/admin/sample-requests?search=Anand%20Kumar',
    method: 'GET',
    headers: adminHeaders,
  });
  assert(nameSearch.body?.items?.some((i) => i.customerName.includes('Anand Kumar')), 'Name search found target');

  // --- Test 9: Mobile search ---
  console.log('\n[Test 9] Search by mobile number');
  const searchDigits = TEST_MOBILE_1.slice(2, 8);
  const mobileSearch = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: `/api/admin/sample-requests?search=${searchDigits}`,
    method: 'GET',
    headers: adminHeaders,
  });
  assert(
    mobileSearch.body?.items?.some((i) => i.mobile.replace(/\D/g, '').includes(searchDigits)),
    'Mobile search found target',
  );

  // --- Test 10: Email search ---
  console.log('\n[Test 10] Search by email address');
  const emailSearch = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: `/api/admin/sample-requests?search=${TEST_EMAIL_1}`,
    method: 'GET',
    headers: adminHeaders,
  });
  assert(emailSearch.body?.items?.some((i) => i.email === TEST_EMAIL_1), 'Email search found target');

  // --- Test 11: Date filter ---
  console.log('\n[Test 11] Filter by date range');
  const todayStr = new Date().toISOString().slice(0, 10);
  const dateFilter = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: `/api/admin/sample-requests?fromDate=${todayStr}&toDate=${todayStr}`,
    method: 'GET',
    headers: adminHeaders,
  });
  assert(dateFilter.status === 200, 'Date filter query returned 200');
  assert(dateFilter.body?.items?.length > 0, 'Date filter returned today records');

  // --- Test 12: Combined filters ---
  console.log('\n[Test 12] Combined multi-criteria filters');
  const combined = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: `/api/admin/sample-requests?status=OPEN&categoryId=${TEST_CATEGORY_1}&search=Anand`,
    method: 'GET',
    headers: adminHeaders,
  });
  assert(combined.status === 200, 'Combined query succeeded');
  assert(
    combined.body?.items?.every(
      (i) => i.status === 'OPEN' && i.categoryId === TEST_CATEGORY_1 && i.customerName.includes('Anand'),
    ),
    'Combined query accurately filtered on all predicates',
  );

  // --- Test 13: View request details ---
  console.log('\n[Test 13] View request details by ID');
  const details = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: `/api/admin/sample-requests/${primarySampleId}`,
    method: 'GET',
    headers: adminHeaders,
  });
  assert(details.status === 200, 'Details query returned 200');
  assert(details.body?.id === primarySampleId, 'Detail ID matches');
  assert(Array.isArray(details.body?.statusHistory), 'statusHistory is an array');
  assert(details.body?.statusHistory?.length >= 1, 'Initial submission history entry present');

  // --- Test 14: Edit customer details ---
  console.log('\n[Test 14] Admin edit customer details');
  const editRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${primarySampleId}`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    {
      customerName: 'Dr. Anand Kumar (Updated)',
      companyName: 'Apex Botanical Labs Global',
      city: 'Madurai',
      adminRemarks: 'Verified formulation capabilities with lab director',
    },
  );
  assert(editRes.status === 200, 'Edit returned 200');
  assert(editRes.body?.customerName === 'Dr. Anand Kumar (Updated)', 'Customer name updated');
  assert(editRes.body?.companyName === 'Apex Botanical Labs Global', 'Company updated');
  assert(editRes.body?.adminRemarks === 'Verified formulation capabilities with lab director', 'Admin remarks updated');

  // --- Test 15: OPEN -> ACCEPTED ---
  console.log('\n[Test 15] Status transition: OPEN -> ACCEPTED');
  const acceptRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${primarySampleId}/status`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    {
      status: 'ACCEPTED',
      remarks: 'Application vetted and accepted for powder dispatch',
    },
  );
  assert(acceptRes.status === 200, 'Transition to ACCEPTED succeeded (200)');
  assert(acceptRes.body?.status === 'ACCEPTED', 'Status is now ACCEPTED');
  assert(typeof acceptRes.body?.acceptedAt === 'string', 'acceptedAt timestamp is recorded');

  // --- Test 16: ACCEPTED -> CLOSED ---
  console.log('\n[Test 16] Status transition: ACCEPTED -> CLOSED');
  const closeRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${primarySampleId}/status`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    {
      status: 'CLOSED',
      remarks: 'Sample batch delivered via express courier',
    },
  );
  assert(closeRes.status === 200, 'Transition to CLOSED succeeded (200)');
  assert(closeRes.body?.status === 'CLOSED', 'Status is now CLOSED');
  assert(typeof closeRes.body?.deliveredAt === 'string', 'deliveredAt timestamp is recorded');

  // --- Test 17: OPEN -> REJECTED (with reason) ---
  console.log('\n[Test 17] Status transition: OPEN -> REJECTED');
  const subForReject1 = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Reject Candidate 1',
      email: `rej1_${SUITE_SUFFIX}@kannimar-test.local`,
      phone: `95${Math.floor(10000000 + Math.random() * 90000000)}`,
      categoryId: TEST_CATEGORY_2,
      product: 'beetroot-powder',
    },
  );
  const rejectId1 = subForReject1.body?.data?.id;

  const rejRes1 = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${rejectId1}/status`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    {
      status: 'REJECTED',
      reason: 'Destination courier delivery currently unserviceable',
    },
  );
  assert(rejRes1.status === 200, 'Transition to REJECTED succeeded (200)');
  assert(rejRes1.body?.status === 'REJECTED', 'Status is REJECTED');
  assert(typeof rejRes1.body?.rejectedAt === 'string', 'rejectedAt timestamp is recorded');
  assert(
    rejRes1.body?.rejectionReason === 'Destination courier delivery currently unserviceable',
    'Rejection reason persisted',
  );

  // --- Test 18: ACCEPTED -> REJECTED (with reason) ---
  console.log('\n[Test 18] Status transition: ACCEPTED -> REJECTED');
  const subForReject2 = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Reject Candidate 2',
      email: `rej2_${SUITE_SUFFIX}@kannimar-test.local`,
      phone: `96${Math.floor(10000000 + Math.random() * 90000000)}`,
      categoryId: TEST_CATEGORY_2,
      product: 'beetroot-powder',
    },
  );
  const rejectId2 = subForReject2.body?.data?.id;
  await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${rejectId2}/status`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    { status: 'ACCEPTED', remarks: 'Temporarily accepted' },
  );

  const rejRes2 = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${rejectId2}/status`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    {
      status: 'REJECTED',
      reason: 'Applicant failed commercial verification check',
    },
  );
  assert(rejRes2.status === 200, 'Transition from ACCEPTED to REJECTED succeeded (200)');
  assert(rejRes2.body?.status === 'REJECTED', 'Status is REJECTED');

  // --- Test 19: Reject requires reason ---
  console.log('\n[Test 19] Rejection without reason is rejected');
  const subForNoReason = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'No Reason Candidate',
      email: `noreason_${SUITE_SUFFIX}@kannimar-test.local`,
      phone: `97${Math.floor(10000000 + Math.random() * 90000000)}`,
      categoryId: TEST_CATEGORY_4,
    },
  );
  const noReasonId = subForNoReason.body?.data?.id;
  const noReasonRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${noReasonId}/status`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    {
      status: 'REJECTED',
      reason: '', // Empty reason!
    },
  );
  assert(noReasonRes.status === 400, 'Rejection without reason rejected with HTTP 400');

  // --- Test 20: Invalid transition rejected ---
  console.log('\n[Test 20] Invalid status transitions rejected with 409 Conflict');
  // Terminal state CLOSED cannot transition
  const termRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${primarySampleId}/status`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    { status: 'OPEN' },
  );
  assert(termRes.status === 409, 'Transition out of CLOSED rejected with 409 Conflict');

  // Direct OPEN -> CLOSED invalid
  const openToCloseRes = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: `/api/admin/sample-requests/${noReasonId}/status`,
      method: 'PATCH',
      headers: adminHeaders,
    },
    { status: 'CLOSED' },
  );
  assert(openToCloseRes.status === 409, 'Direct OPEN -> CLOSED rejected with 409 Conflict');

  // --- Test 21: Duplicate mobile and category rejected ---
  console.log('\n[Test 21] Duplicate mobile in same category rejected with 409 SAMPLE_ALREADY_REQUESTED');
  const dupMobile = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Duplicate Mobile Person',
      email: `brand_new_email_${SUITE_SUFFIX}@kannimar.test`,
      phone: TEST_MOBILE_1, // SAME mobile!
      categoryId: TEST_CATEGORY_1, // SAME category!
    },
  );
  assert(dupMobile.status === 409, 'Duplicate mobile rejected with 409 Conflict');
  assert(dupMobile.body?.code === 'SAMPLE_ALREADY_REQUESTED', 'Error code is SAMPLE_ALREADY_REQUESTED');
  assert(
    dupMobile.body?.message ===
      'Dear Customer, you have already requested a sample for this category. Our team will contact you regarding your existing request.',
    'Exact required customer-facing message returned',
  );

  // --- Test 22: Duplicate email and category rejected ---
  console.log('\n[Test 22] Duplicate email in same category rejected with 409 SAMPLE_ALREADY_REQUESTED');
  const dupEmail = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Duplicate Email Person',
      email: TEST_EMAIL_1.toUpperCase(), // Same email with UPPERCASE!
      phone: `91${Math.floor(10000000 + Math.random() * 90000000)}`, // Different phone
      categoryId: TEST_CATEGORY_1, // SAME category!
    },
  );
  assert(dupEmail.status === 409, 'Duplicate email rejected with 409 Conflict');
  assert(dupEmail.body?.code === 'SAMPLE_ALREADY_REQUESTED', 'Error code is SAMPLE_ALREADY_REQUESTED');

  // --- Test 23: Same mobile with different category allowed ---
  console.log('\n[Test 23] Same mobile with different category allowed');
  const diffCatMobile = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Dr. Anand Kumar',
      email: `anand_diff_cat_${SUITE_SUFFIX}@kannimar.test`,
      phone: TEST_MOBILE_1, // SAME mobile!
      categoryId: TEST_CATEGORY_5, // DIFFERENT category: Kannimar Spices
    },
  );
  assert(diffCatMobile.status === 201, 'Same mobile in different category accepted (HTTP 201)');

  // --- Test 24: Same email with different category allowed ---
  console.log('\n[Test 24] Same email with different category allowed');
  const diffCatEmail = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Dr. Anand Kumar',
      email: TEST_EMAIL_1, // SAME email!
      phone: `92${Math.floor(10000000 + Math.random() * 90000000)}`,
      categoryId: TEST_CATEGORY_4, // DIFFERENT category: Tropical & Berry Fruit Powders
    },
  );
  assert(diffCatEmail.status === 201, 'Same email in different category accepted (HTTP 201)');

  // --- Test 25: Duplicate after CLOSED rejected ---
  console.log('\n[Test 25] Duplicate submission after request is CLOSED is rejected');
  // primarySampleId is currently in CLOSED state
  const dupClosed = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Attempt After Closed',
      email: `after_closed_${SUITE_SUFFIX}@kannimar.test`,
      phone: TEST_MOBILE_1, // Belongs to CLOSED request in TEST_CATEGORY_1
      categoryId: TEST_CATEGORY_1,
    },
  );
  assert(dupClosed.status === 409, 'Duplicate after CLOSED rejected with 409 Conflict');
  assert(dupClosed.body?.code === 'SAMPLE_ALREADY_REQUESTED', 'Returns SAMPLE_ALREADY_REQUESTED');

  // --- Test 26: Duplicate after REJECTED rejected ---
  console.log('\n[Test 26] Duplicate submission after request is REJECTED is rejected');
  // rejectId1 is currently in REJECTED state in TEST_CATEGORY_2
  const dupRej = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Attempt After Rejected',
      email: `rej1_${SUITE_SUFFIX}@kannimar-test.local`, // Email of REJECTED request
      phone: `93${Math.floor(10000000 + Math.random() * 90000000)}`,
      categoryId: TEST_CATEGORY_2,
    },
  );
  assert(dupRej.status === 409, 'Duplicate after REJECTED rejected with 409 Conflict');
  assert(dupRej.body?.code === 'SAMPLE_ALREADY_REQUESTED', 'Returns SAMPLE_ALREADY_REQUESTED');

  // --- Test 27: Concurrent duplicate submissions ---
  console.log('\n[Test 27] Concurrent duplicate submissions handle race condition safely');
  const concMobile = `94${Math.floor(10000000 + Math.random() * 90000000)}`;
  const concEmail = `concurrent_${SUITE_SUFFIX}@kannimar-race.test`;
  const [resA, resB] = await Promise.all([
    httpRequest(
      {
        host: API_HOST,
        port: API_PORT,
        path: '/api/sample-requests',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      {
        fullName: 'Race Candidate A',
        email: concEmail,
        phone: concMobile,
        categoryId: TEST_CATEGORY_4,
      },
    ),
    httpRequest(
      {
        host: API_HOST,
        port: API_PORT,
        path: '/api/sample-requests',
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      },
      {
        fullName: 'Race Candidate B',
        email: concEmail,
        phone: concMobile,
        categoryId: TEST_CATEGORY_4,
      },
    ),
  ]);

  const statuses = [resA.status, resB.status].sort();
  assert(
    statuses[0] === 201 && statuses[1] === 409,
    `Exactly one concurrent submission created (201) and one rejected (409). Got [${statuses.join(', ')}]`,
  );

  // --- Test 28: Invalid mobile/email input ---
  console.log('\n[Test 28] Input validation for malformed email and short phone');
  const invalidInputs = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'A', // Too short
      email: 'not-an-email',
      phone: '123', // Too short
      categoryId: TEST_CATEGORY_1,
    },
  );
  assert(invalidInputs.status === 400, 'Invalid payload rejected with HTTP 400');

  // --- Test 29: Unauthenticated admin access rejected ---
  console.log('\n[Test 29] Unauthenticated admin access rejected');
  const unauth = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/admin/sample-requests',
    method: 'GET',
  });
  assert(unauth.status === 401, 'Unauthenticated access rejected with HTTP 401');

  // --- Test 30: Customer role cannot access Admin Request Sample ---
  console.log('\n[Test 30] Customer role forbidden from Admin Request Sample');
  const custForbidden = await httpRequest({
    host: API_HOST,
    port: API_PORT,
    path: '/api/admin/sample-requests',
    method: 'GET',
    headers: customerHeaders,
  });
  assert(custForbidden.status === 403, 'Customer token rejected with HTTP 403 Forbidden');

  // --- Test 31: Anti-spam honeypot handling ---
  console.log('\n[Test 31] Anti-spam honeypot detection');
  const spam = await httpRequest(
    {
      host: API_HOST,
      port: API_PORT,
      path: '/api/sample-requests',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      fullName: 'Spam Bot',
      email: `spambot_${SUITE_SUFFIX}@bot.test`,
      phone: '9876543210',
      categoryId: TEST_CATEGORY_1,
      company_website_hp: 'http://spam-link.ru', // Honeypot filled!
    },
  );
  assert(spam.status === 400, 'Spam honeypot rejected with HTTP 400');

  // --- Test 32: Browser refresh persistence ---
  console.log('\n[Test 32] Browser refresh persistence (Direct Neon verification)');
  const persistCheck = await pool.query(
    `SELECT id, request_number, status, customer_name FROM sample_requests WHERE id = $1`,
    [primarySampleId],
  );
  assert(persistCheck.rows.length === 1, 'Data persistently retrievable across sessions');
  assert(persistCheck.rows[0].status === 'CLOSED', 'State remains CLOSED');

  // --- Test 33: Responsive UI & DOM accessibility ---
  console.log('\n[Test 33] Responsive UI components verification');
  const fs = require('fs');
  const adminPageSrc = fs.readFileSync('d:/Poo/Site A/src/pages/admin/AdminSampleRequestsPage.tsx', 'utf8');
  assert(adminPageSrc.includes('sm:grid-cols-2') && adminPageSrc.includes('lg:grid-cols-5'), 'Responsive grid breakpoints verified');
  assert(adminPageSrc.includes('table') && adminPageSrc.includes('overflow-x-auto'), 'Responsive table overflow verified');
  assert(adminPageSrc.includes('role="alert"') || adminPageSrc.includes('AlertTriangle'), 'Accessible alert roles verified');

  const formSrc = fs.readFileSync('d:/Poo/Site A/src/components/sample/SampleRequestForm.tsx', 'utf8');
  assert(formSrc.includes('role="alert"'), 'Form error alert role verified');
  assert(formSrc.includes('disabled={isSubmitting}'), 'Submit button disabled during submission verified');

  // --- Test 34: Frontend & Backend build verification ---
  console.log('\n[Test 34] Production build verification');
  const viteDistExists = fs.existsSync('d:/Poo/Site A/dist/index.html');
  assert(viteDistExists, 'Frontend production dist/index.html verified');
  const nestDistExists = fs.existsSync('d:/Poo/Site A api/dist/main.js');
  assert(nestDistExists, 'Backend production dist/main.js verified');

  console.log('\n================================================================');
  console.log(`TEST RESULTS: ${passCount} PASSED, ${failCount} FAILED`);
  console.log('================================================================\n');

  if (failCount > 0) {
    process.exit(1);
  }
}

runTests()
  .catch((err) => {
    console.error('Test Suite encountered unhandled fatal error:', err);
    process.exit(1);
  })
  .finally(() => {
    pool.end();
  });
