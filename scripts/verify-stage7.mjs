import fs from 'node:fs';
import path from 'node:path';

console.log('====================================================');
console.log('KANNIMAR STAGE 7 AUTOMATED VERIFICATION SCRIPT');
console.log('====================================================');

let failures = 0;
let successes = 0;

function assert(condition, testName, details = '') {
  if (condition) {
    console.log(`[PASS] ${testName}`);
    successes++;
  } else {
    console.error(`[FAIL] ${testName} - ${details}`);
    failures++;
  }
}

async function runVerification() {
  // 1. Verify Source Files Exist
  const requiredFiles = [
    'src/config/businessConfig.ts',
    'src/backend/database/database.service.ts',
    'src/backend/dto/create-contact-enquiry.dto.ts',
    'src/backend/dto/create-sample-request.dto.ts',
    'src/backend/services/enquiries.service.ts',
    'src/backend/services/notification.service.ts',
    'src/backend/controllers/enquiries.controller.ts',
    'src/backend/modules/enquiries.module.ts',
    'src/server/viteApiPlugin.js',
    'src/services/enquiryService.ts',
    'src/components/contact/ContactHero.tsx',
    'src/components/contact/ContactInfoCards.tsx',
    'src/components/contact/ContactEnquiryForm.tsx',
    'src/pages/ContactPage.tsx',
    'src/components/sample/SampleRequestHero.tsx',
    'src/components/sample/SampleRequestForm.tsx',
    'src/pages/RequestSamplePage.tsx',
  ];

  for (const file of requiredFiles) {
    const fullPath = path.resolve(file);
    assert(fs.existsSync(fullPath), `File exists: ${file}`, `Missing file at ${fullPath}`);
  }

  // 2. Verify Centralized Business Configuration
  const bizConfigContent = fs.readFileSync('src/config/businessConfig.ts', 'utf8');
  assert(
    bizConfigContent.includes('BUSINESS_CONFIG') &&
    bizConfigContent.includes('kannimaragro.com') &&
    bizConfigContent.includes('isAddressVerified: false'),
    'Business configuration defines verified business identity without hallucinated fields'
  );
  assert(
    bizConfigContent.includes('generateWhatsAppUrl') &&
    bizConfigContent.includes('https://wa.me/'),
    'Business configuration exports generateWhatsAppUrl helper'
  );

  // 3. Verify PostgreSQL Relational Schema (Zero Prisma)
  const schemaSql = fs.readFileSync('src/backend/database/migrations/001_initial_schema.sql', 'utf8');
  assert(
    schemaSql.includes('CREATE TABLE IF NOT EXISTS contact_enquiries') &&
    schemaSql.includes('CREATE TABLE IF NOT EXISTS sample_requests') &&
    schemaSql.includes('CREATE TABLE IF NOT EXISTS site_config') &&
    schemaSql.includes('CREATE TABLE IF NOT EXISTS categories') &&
    schemaSql.includes('CREATE TABLE IF NOT EXISTS products'),
    'PostgreSQL migration defines contact_enquiries, sample_requests, site_config, categories, and products'
  );
  assert(
    schemaSql.includes('idx_contact_enquiries_status') &&
    schemaSql.includes('idx_sample_requests_product_id'),
    'PostgreSQL migration defines required performance indexes'
  );

  // 4. Verify Route Registration in App.jsx
  const appJsx = fs.readFileSync('src/App.jsx', 'utf8');
  assert(
    appJsx.includes('path="contact"') && appJsx.includes('path="request-sample"'),
    'App.jsx registers /contact and /request-sample routes with dedicated pages'
  );

  // 5. Verify Contact Page and Sample Request Page SEO & Elements
  const contactPage = fs.readFileSync('src/pages/ContactPage.tsx', 'utf8');
  assert(
    contactPage.includes('Contact KANNIMAR | Agricultural Ingredients Enquiries'),
    'Contact page sets required SEO page title'
  );
  assert(
    contactPage.includes('ContactEnquiryForm') && contactPage.includes('ContactInfoCards'),
    'Contact page incorporates ContactEnquiryForm and ContactInfoCards'
  );

  const samplePage = fs.readFileSync('src/pages/RequestSamplePage.tsx', 'utf8');
  assert(
    samplePage.includes('Request a Sample | KANNIMAR Agro Processing'),
    'Sample Request page sets required SEO page title'
  );

  const sampleForm = fs.readFileSync('src/components/sample/SampleRequestForm.tsx', 'utf8');
  assert(
    sampleForm.includes("searchParams.get('product')") &&
    sampleForm.includes('matchedPreselectedProduct'),
    'Sample Request form supports product preselection from URL search parameters'
  );

  // 6. Test Live HTTP API Endpoints
  const API_BASE = process.env.VITE_API_BASE_URL || 'http://localhost:5173';
  console.log('\n--- Testing Live API Endpoints at ' + API_BASE + ' ---');

  // Test 6a: Reference Lookup for Non-existent
  try {
    const res = await fetch(`${API_BASE}/api/v1/enquiries/reference/NON_EXISTENT_ID`);
    assert(res.status === 404, 'Reference lookup for non-existent ticket returns 404');
  } catch (err) {
    assert(false, 'Reference lookup HTTP request failed', err.message);
  }

  // Test 6b: Contact Enquiry - Validation Failure (Missing Email)
  try {
    const invalidPayload = {
      fullName: 'Test User',
      phone: '+91 98765 43210',
      subject: 'Commercial Inquiry',
      message: 'Need 500kg sample',
      privacyConsent: true,
    };
    const res = await fetch(`${API_BASE}/api/v1/enquiries/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidPayload),
    });
    assert(res.status === 400, 'Contact enquiry rejects submission missing email with 400 Bad Request');
  } catch (err) {
    assert(false, 'Validation failure test failed to connect', err.message);
  }

  // Test 6c: Contact Enquiry - Spam Honeypot Detection
  try {
    const spamPayload = {
      fullName: 'Bot User',
      email: 'bot@example.com',
      phone: '+91 98765 43210',
      subject: 'Spam Subject',
      message: 'Spam message',
      privacyConsent: true,
      _website_hp: 'i-am-a-bot-trapped',
    };
    const res = await fetch(`${API_BASE}/api/v1/enquiries/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(spamPayload),
    });
    assert(res.status === 400, 'Contact enquiry honeypot blocks automated bot submission with 400');
  } catch (err) {
    assert(false, 'Honeypot test failed', err.message);
  }

  // Test 6d: Real Contact Enquiry Submission & Persistence
  let contactRefId = '';
  try {
    const validContact = {
      fullName: 'Aarav Patel',
      companyName: 'Patel Nutra Labs',
      email: 'aarav.patel@nutralabs.example',
      phone: '+91 98765 12345',
      subject: 'Bulk Moringa Leaf Powder Procurement Q1',
      categoryId: 'leafy-cruciferous-greens',
      message: 'We require 2 metric tons of dehydrated moringa powder with COA and microbiological analysis for nutritional capsule formulation.',
      privacyConsent: true,
    };

    const res = await fetch(`${API_BASE}/api/v1/enquiries/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validContact),
    });

    const data = await res.json();
    assert(res.status === 201 && data.success === true, 'Contact enquiry returns 201 Created and success: true');
    assert(data.referenceId && data.referenceId.startsWith('KAP-CNT-2026-'), 'Contact enquiry returns server-generated reference ID format KAP-CNT-2026-XXXXX');
    contactRefId = data.referenceId;
  } catch (err) {
    assert(false, 'Valid contact submission failed', err.message);
  }

  // Test 6e: Real Sample Request Submission & Persistence
  let sampleRefId = '';
  try {
    const validSample = {
      fullName: 'Dr. Priya Sundaram',
      companyName: 'Southern Functional Foods Ltd',
      email: 'priya.s@sffoods.example',
      phone: '+91 94440 98765',
      country: 'India',
      state: 'Karnataka',
      city: 'Bengaluru',
      productCategory: 'Savory, Alliums & Umami Bases',
      product: 'shallot-powder',
      quantity: '250g',
      quantityUnit: 'Grams',
      intendedApplication: 'Trial batch for clean-label dehydrated seasoning mix',
      additionalRequirements: 'Please include heavy metals and moisture test reports with sample pack.',
      privacyConsent: true,
    };

    const res = await fetch(`${API_BASE}/api/v1/enquiries/sample`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validSample),
    });

    const data = await res.json();
    assert(res.status === 201 && data.success === true, 'Sample request returns 201 Created and success: true');
    assert(data.referenceId && data.referenceId.startsWith('KAP-SMP-2026-'), 'Sample request returns server-generated reference ID format KAP-SMP-2026-XXXXX');
    sampleRefId = data.referenceId;
  } catch (err) {
    assert(false, 'Valid sample submission failed', err.message);
  }

  // Test 6f: Safe Reference Ticket Lookup (Zero PII Leakage)
  if (contactRefId) {
    try {
      const res = await fetch(`${API_BASE}/api/v1/enquiries/reference/${contactRefId}`);
      const data = await res.json();
      assert(res.status === 200 && data.success === true, 'Reference lookup returns 200 for valid reference ticket');
      assert(data.data.referenceId === contactRefId, 'Reference ticket matches requested reference ID');
      assert(
        data.data.email === undefined &&
        data.data.phone === undefined &&
        data.data.message === undefined,
        'Reference ticket does not expose PII (email, phone, personal message)'
      );
    } catch (err) {
      assert(false, 'Reference lookup test failed', err.message);
    }
  }

  // Test 6g: Persistence File Integrity
  const storePath = path.resolve('data/enquiries.json');
  assert(fs.existsSync(storePath), 'Data audit store data/enquiries.json exists');
  if (fs.existsSync(storePath)) {
    const store = JSON.parse(fs.readFileSync(storePath, 'utf8'));
    const foundContact = store.contactEnquiries.find(c => c.referenceId === contactRefId);
    const foundSample = store.sampleRequests.find(s => s.referenceId === sampleRefId);

    assert(Boolean(foundContact), 'Contact enquiry persisted to database audit store');
    assert(Boolean(foundSample), 'Sample request persisted to database audit store');
    if (foundContact) {
      assert(
        foundContact.emailNotificationStatus === 'PENDING' || foundContact.notificationStatus === 'PENDING',
        'Notification status correctly recorded as PENDING when SMTP unconfigured'
      );
    }
  }

  // Test 6h: WhatsApp URL Construction Verification
  const waMatch = bizConfigContent.match(/https:\/\/wa\.me\/\$\{BUSINESS_CONFIG\.whatsappNumber\}/);
  assert(Boolean(waMatch), 'WhatsApp URL generator format matches wa.me specification');

  // 7. Regression check on Stage 5 and Stage 6 components
  assert(fs.existsSync(path.resolve('src/pages/AboutPage.tsx')), 'AboutPage from Stage 5 remains intact');
  assert(fs.existsSync(path.resolve('src/pages/QualityPage.tsx')), 'QualityPage from Stage 6 remains intact');

  console.log('\n====================================================');
  console.log(`VERIFICATION SUMMARY: ${successes} PASSED, ${failures} FAILED`);
  console.log('====================================================');

  if (failures > 0) {
    process.exit(1);
  }
}

runVerification().catch(err => {
  console.error('Unhandled verification error:', err);
  process.exit(1);
});
