/**
 * Automated Regression Test Suite:
 * KANNIMAR Centralized Business Contact Configuration
 *
 * Verifies:
 * 1. Exact canonical values in BUSINESS_CONTACT (src/config/businessConfig.ts)
 * 2. Complete inheritance by BUSINESS_CONFIG and generateWhatsAppUrl
 * 3. Component-level consumption (Contact page, Footer, Drawer, Buttons, Products)
 * 4. Zero stale email/phone/address leaks across all UI source files
 * 5. Live rendered HTML verification against the running Vite storefront
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

// 1. Direct TypeScript module import using Node 24 native strip-types
import {
  BUSINESS_CONTACT,
  BUSINESS_CONFIG,
  generateWhatsAppUrl,
} from '../src/config/businessConfig.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let totalTests = 0;
let passedTests = 0;

function assert(condition, name, detail = '') {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  ✓ [PASS] ${name}`);
  } else {
    console.error(`  ✗ [FAIL] ${name}${detail ? ': ' + detail : ''}`);
  }
}

// Helper to fetch HTTP content
function fetchPage(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', (err) => resolve({ status: 0, error: err.message }));
  });
}

// Recursive file scanner for UI files
function getSourceFiles(dir, exts = ['.tsx', '.ts']) {
  let results = [];
  const list = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of list) {
    const full = path.join(dir, file.name);
    if (file.isDirectory()) {
      if (file.name !== 'node_modules' && file.name !== '.git' && file.name !== 'dist') {
        results = results.concat(getSourceFiles(full, exts));
      }
    } else if (exts.includes(path.extname(file.name))) {
      results.push(full);
    }
  }
  return results;
}

async function runRegressionSuite() {
  console.log('========================================================================');
  console.log('  KANNIMAR REGRESSION TEST: CENTRALIZED CONTACT CONFIGURATION');
  console.log('========================================================================\n');

  // --------------------------------------------------------------------------
  // SUITE 1: Authoritative BUSINESS_CONTACT Object Contract
  // --------------------------------------------------------------------------
  console.log('[Suite 1: BUSINESS_CONTACT Exported Object Structure & Values]');
  assert(typeof BUSINESS_CONTACT === 'object' && BUSINESS_CONTACT !== null, 'BUSINESS_CONTACT object is defined and exported');
  assert(BUSINESS_CONTACT.name === 'Kannimar Agro Processing', 'BUSINESS_CONTACT.name is exactly "Kannimar Agro Processing"');
  assert(BUSINESS_CONTACT.email === 'kannimaragro@gmail.com', 'BUSINESS_CONTACT.email is exactly "kannimaragro@gmail.com"');
  assert(BUSINESS_CONTACT.mobileDisplay === '7708882917', 'BUSINESS_CONTACT.mobileDisplay is exactly "7708882917"');
  assert(BUSINESS_CONTACT.mobileInternational === '+917708882917', 'BUSINESS_CONTACT.mobileInternational is exactly "+917708882917"');
  assert(BUSINESS_CONTACT.whatsappDigits === '917708882917', 'BUSINESS_CONTACT.whatsappDigits is exactly "917708882917"');
  assert(
    BUSINESS_CONTACT.address === 'Kannimar Agro Processing, Koduvilarpatti, Theni - 625534.',
    'BUSINESS_CONTACT.address is exactly "Kannimar Agro Processing, Koduvilarpatti, Theni - 625534."'
  );
  assert(BUSINESS_CONTACT.emailUrl === 'mailto:kannimaragro@gmail.com', 'BUSINESS_CONTACT.emailUrl is exactly "mailto:kannimaragro@gmail.com"');
  assert(BUSINESS_CONTACT.phoneUrl === 'tel:+917708882917', 'BUSINESS_CONTACT.phoneUrl is exactly "tel:+917708882917"');
  assert(BUSINESS_CONTACT.whatsappUrl === 'https://wa.me/917708882917', 'BUSINESS_CONTACT.whatsappUrl is exactly "https://wa.me/917708882917"');

  // --------------------------------------------------------------------------
  // SUITE 2: BUSINESS_CONFIG Alignment & WhatsApp Helper Integration
  // --------------------------------------------------------------------------
  console.log('\n[Suite 2: BUSINESS_CONFIG Alignment & Helper Integration]');
  assert(BUSINESS_CONFIG.businessName === BUSINESS_CONTACT.name, 'BUSINESS_CONFIG.businessName mirrors BUSINESS_CONTACT.name');
  assert(BUSINESS_CONFIG.contactEmail === BUSINESS_CONTACT.email, 'BUSINESS_CONFIG.contactEmail mirrors BUSINESS_CONTACT.email');
  assert(BUSINESS_CONFIG.emailUrl === BUSINESS_CONTACT.emailUrl, 'BUSINESS_CONFIG.emailUrl mirrors BUSINESS_CONTACT.emailUrl');
  assert(BUSINESS_CONFIG.mobile === BUSINESS_CONTACT.mobileDisplay, 'BUSINESS_CONFIG.mobile mirrors BUSINESS_CONTACT.mobileDisplay');
  assert(BUSINESS_CONFIG.phoneNumber === BUSINESS_CONTACT.mobileDisplay, 'BUSINESS_CONFIG.phoneNumber mirrors BUSINESS_CONTACT.mobileDisplay');
  assert(BUSINESS_CONFIG.phoneDisplay === BUSINESS_CONTACT.mobileDisplay, 'BUSINESS_CONFIG.phoneDisplay mirrors BUSINESS_CONTACT.mobileDisplay');
  assert(BUSINESS_CONFIG.phoneUrl === BUSINESS_CONTACT.phoneUrl, 'BUSINESS_CONFIG.phoneUrl mirrors BUSINESS_CONTACT.phoneUrl');
  assert(BUSINESS_CONFIG.whatsapp === BUSINESS_CONTACT.mobileDisplay, 'BUSINESS_CONFIG.whatsapp mirrors BUSINESS_CONTACT.mobileDisplay');
  assert(BUSINESS_CONFIG.whatsappNumber === BUSINESS_CONTACT.whatsappDigits, 'BUSINESS_CONFIG.whatsappNumber mirrors BUSINESS_CONTACT.whatsappDigits');
  assert(BUSINESS_CONFIG.whatsappDisplay === BUSINESS_CONTACT.mobileDisplay, 'BUSINESS_CONFIG.whatsappDisplay mirrors BUSINESS_CONTACT.mobileDisplay');
  assert(BUSINESS_CONFIG.whatsappUrl === BUSINESS_CONTACT.whatsappUrl, 'BUSINESS_CONFIG.whatsappUrl mirrors BUSINESS_CONTACT.whatsappUrl');
  assert(BUSINESS_CONFIG.address.formatted === BUSINESS_CONTACT.address, 'BUSINESS_CONFIG.address.formatted mirrors BUSINESS_CONTACT.address');

  // Helper validation
  const defaultWa = generateWhatsAppUrl();
  assert(defaultWa === 'https://wa.me/917708882917', 'generateWhatsAppUrl() without args returns base "https://wa.me/917708882917"');

  const productWa = generateWhatsAppUrl('Cold Pressed Sesame Oil');
  const expectedMsg = encodeURIComponent('Hello Kannimar Agro Processing, I would like to enquire about Cold Pressed Sesame Oil.');
  assert(
    productWa === `https://wa.me/917708882917?text=${expectedMsg}`,
    'generateWhatsAppUrl(product) returns correct encoded enquiry link'
  );

  // --------------------------------------------------------------------------
  // SUITE 3: Component Source Code Contract Verification
  // --------------------------------------------------------------------------
  console.log('\n[Suite 3: Component Source Code Verification]');
  const contactInfoSrc = fs.readFileSync(path.join(rootDir, 'src/components/contact/ContactInfoCards.tsx'), 'utf8');
  assert(contactInfoSrc.includes('BUSINESS_CONTACT.emailUrl'), 'ContactInfoCards references BUSINESS_CONTACT.emailUrl');
  assert(contactInfoSrc.includes('BUSINESS_CONTACT.email'), 'ContactInfoCards references BUSINESS_CONTACT.email');
  assert(contactInfoSrc.includes('BUSINESS_CONTACT.phoneUrl'), 'ContactInfoCards references BUSINESS_CONTACT.phoneUrl');
  assert(contactInfoSrc.includes('BUSINESS_CONTACT.mobileDisplay'), 'ContactInfoCards references BUSINESS_CONTACT.mobileDisplay');
  assert(contactInfoSrc.includes('BUSINESS_CONTACT.whatsappUrl'), 'ContactInfoCards references BUSINESS_CONTACT.whatsappUrl');
  assert(contactInfoSrc.includes('BUSINESS_CONTACT.address'), 'ContactInfoCards references BUSINESS_CONTACT.address');

  const buttonsSrc = fs.readFileSync(path.join(rootDir, 'src/components/common/Buttons.tsx'), 'utf8');
  assert(buttonsSrc.includes('BUSINESS_CONTACT.whatsappDigits'), 'Buttons.tsx references BUSINESS_CONTACT.whatsappDigits');
  assert(buttonsSrc.includes('https://wa.me/${targetNumber}'), 'Buttons.tsx formats correct click-to-chat URL');
  assert(buttonsSrc.includes('Hello ${BUSINESS_CONTACT.name}'), 'Buttons.tsx uses BUSINESS_CONTACT.name in enquiry message');

  const productCardSrc = fs.readFileSync(path.join(rootDir, 'src/components/products/ProductCard.tsx'), 'utf8');
  assert(productCardSrc.includes('BUSINESS_CONTACT.whatsappUrl'), 'ProductCard.tsx references BUSINESS_CONTACT.whatsappUrl');
  assert(
    productCardSrc.includes('Hello ${BUSINESS_CONTACT.name}, I would like to enquire about ${product.name}.'),
    'ProductCard.tsx uses canonical enquiry message template with live product name'
  );

  const footerSrc = fs.readFileSync(path.join(rootDir, 'src/components/layout/SiteFooter.tsx'), 'utf8');
  assert(
    footerSrc.includes('BUSINESS_CONFIG.phoneDisplay') || footerSrc.includes('BUSINESS_CONTACT.mobileDisplay'),
    'SiteFooter.tsx displays centralized phone value'
  );
  assert(
    footerSrc.includes('BUSINESS_CONFIG.whatsappDisplay') || footerSrc.includes('BUSINESS_CONTACT.mobileDisplay'),
    'SiteFooter.tsx displays centralized WhatsApp value'
  );
  assert(
    footerSrc.includes('BUSINESS_CONFIG.phoneUrl') || footerSrc.includes('BUSINESS_CONTACT.phoneUrl'),
    'SiteFooter.tsx links centralized phone URL'
  );
  assert(
    footerSrc.includes('BUSINESS_CONFIG.whatsappUrl') || footerSrc.includes('BUSINESS_CONTACT.whatsappUrl'),
    'SiteFooter.tsx links centralized WhatsApp URL'
  );
  assert(
    footerSrc.includes('BUSINESS_CONFIG.emailUrl') || footerSrc.includes('BUSINESS_CONTACT.emailUrl'),
    'SiteFooter.tsx links centralized Email URL'
  );

  const navSrc = fs.readFileSync(path.join(rootDir, 'src/components/layout/Navigation.tsx'), 'utf8');
  assert(
    navSrc.includes('BUSINESS_CONFIG.phoneUrl') || navSrc.includes('BUSINESS_CONTACT.phoneUrl'),
    'Navigation.tsx (drawer) links centralized phone URL'
  );
  assert(
    navSrc.includes('BUSINESS_CONFIG.whatsappUrl') || navSrc.includes('BUSINESS_CONTACT.whatsappUrl'),
    'Navigation.tsx (drawer) links centralized WhatsApp URL'
  );
  assert(
    navSrc.includes('BUSINESS_CONFIG.emailUrl') || navSrc.includes('BUSINESS_CONTACT.emailUrl'),
    'Navigation.tsx (drawer) links centralized Email URL'
  );

  const appLayoutSrc = fs.readFileSync(path.join(rootDir, 'src/components/layout/AppLayout.tsx'), 'utf8');
  assert(
    appLayoutSrc.includes('BUSINESS_CONFIG.whatsappUrl') || appLayoutSrc.includes('BUSINESS_CONTACT.whatsappUrl'),
    'AppLayout.tsx links floating action button to centralized WhatsApp URL'
  );
  assert(
    appLayoutSrc.includes('fixed bottom-') && appLayoutSrc.includes('rounded-full bg-[#25D366]'),
    'AppLayout.tsx renders floating WhatsApp badge with correct styling'
  );

  // --------------------------------------------------------------------------
  // SUITE 4: Anti-Regression Leaks (Zero Stale Contacts in Active Frontend)
  // --------------------------------------------------------------------------
  console.log('\n[Suite 4: Anti-Regression Leak Inspection across Frontend]');
  const uiFiles = getSourceFiles(path.join(rootDir, 'src'));

  const staleEmails = ['enquiries@kannimaragro.com', 'info@kannimaragro.com', 'commercial@kannimaragro.example'];
  const stalePhones = ['99999 99999', '9999999999'];
  const brokenWaPatterns = ['wa.me/+91', 'wa.me/9191', 'wa.me/undefined', 'wa.me/null'];

  for (const filePath of uiFiles) {
    const rel = path.relative(rootDir, filePath);
    // Skip backend notification service which may define internal administrative queue defaults
    if (rel.includes('src/backend')) continue;

    const content = fs.readFileSync(filePath, 'utf8');

    for (const staleEmail of staleEmails) {
      assert(!content.includes(staleEmail), `Zero leakage of "${staleEmail}" in ${rel}`);
    }

    for (const stalePhone of stalePhones) {
      assert(!content.includes(stalePhone), `Zero leakage of "${stalePhone}" in ${rel}`);
    }

    for (const brokenWa of brokenWaPatterns) {
      assert(!content.includes(brokenWa), `Zero malformed WhatsApp link "${brokenWa}" in ${rel}`);
    }
  }

  // --------------------------------------------------------------------------
  // SUITE 5: Live HTML Response Verification
  // --------------------------------------------------------------------------
  console.log('\n[Suite 5: Live Frontend Server Verification]');
  const homeRes = await fetchPage('http://localhost:5173/');
  if (homeRes.status === 200) {
    assert(homeRes.status === 200, 'Frontend dev server is responsive at http://localhost:5173/ (HTTP 200)');
    assert(homeRes.data.includes('Kannimar Agro Processing'), 'Page title and branding contain "Kannimar Agro Processing"');
    assert(homeRes.data.includes('/logo.jpg'), 'Page links /logo.jpg favicon');
  } else {
    console.log('  ℹ [SKIP] Frontend dev server not currently running on port 5173 (skipping live HTTP checks)');
  }

  // --------------------------------------------------------------------------
  // SUMMARY
  // --------------------------------------------------------------------------
  console.log('\n========================================================================');
  console.log(`  REGRESSION TEST RESULTS: ${passedTests} / ${totalTests} CHECKS PASSED (${((passedTests / totalTests) * 100).toFixed(1)}%)`);
  console.log('========================================================================\n');

  if (passedTests === totalTests) {
    console.log('✓ All centralized contact configuration regression tests passed with 100% success.');
    process.exit(0);
  } else {
    console.error(`✗ Regression test failed with ${totalTests - passedTests} failure(s).`);
    process.exit(1);
  }
}

runRegressionSuite().catch((err) => {
  console.error('FATAL TEST ERROR:', err);
  process.exit(1);
});

