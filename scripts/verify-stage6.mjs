import fs from 'node:fs';
import path from 'node:path';

console.log('====================================================');
console.log('KANNIMAR STAGE 6 AUTOMATED VERIFICATION SCRIPT');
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

// 1. Verify Source Files Exist
const requiredFiles = [
  'src/types/certification.ts',
  'src/data/qualityContent.ts',
  'src/components/quality/QualityHero.tsx',
  'src/components/quality/QualityCommitment.tsx',
  'src/components/quality/RawMaterialSelection.tsx',
  'src/components/quality/ProcessingHygiene.tsx',
  'src/components/quality/QualityControl.tsx',
  'src/components/quality/PackagingStorage.tsx',
  'src/components/quality/CertificationsSection.tsx',
  'src/components/quality/QualityFAQ.tsx',
  'src/components/quality/QualityEnquiryCTA.tsx',
  'src/pages/QualityPage.tsx',
];

for (const file of requiredFiles) {
  const fullPath = path.resolve(file);
  assert(fs.existsSync(fullPath), `File exists: ${file}`, `Missing file at ${fullPath}`);
}

// 2. Verify QualityHero
const qualityHero = fs.readFileSync('src/components/quality/QualityHero.tsx', 'utf8');
assert(
  qualityHero.includes('Quality at Every Step.'),
  'QualityHero contains suggested headline: "Quality at Every Step."'
);
assert(
  qualityHero.includes('Explore our approach to ingredient quality'),
  'QualityHero contains suggested supporting copy'
);
assert(
  !qualityHero.includes('ISO Certified') && !qualityHero.includes('FSSAI Approved'),
  'QualityHero avoids claiming unverified third-party certifications'
);

// 3. Verify QualityCommitment
const qualityCommitment = fs.readFileSync('src/components/quality/QualityCommitment.tsx', 'utf8');
assert(
  qualityCommitment.includes('Ingredient Quality') &&
  qualityCommitment.includes('Product Consistency') &&
  qualityCommitment.includes('Appropriate Handling') &&
  qualityCommitment.includes('Hygienic Packaging') &&
  qualityCommitment.includes('Transparent Communication'),
  'QualityCommitment covers all 5 required commitment pillars'
);

// 4. Verify RawMaterialSelection
const rawMaterial = fs.readFileSync('src/components/quality/RawMaterialSelection.tsx', 'utf8');
assert(
  rawMaterial.includes('RAW_MATERIAL_TOPICS') &&
  rawMaterial.includes('Content Verification Notice'),
  'RawMaterialSelection maps data-driven topics and includes disclaimer banner'
);
const qualityContent = fs.readFileSync('src/data/qualityContent.ts', 'utf8');
assert(
  qualityContent.includes('Ingredient Identification') &&
  qualityContent.includes('Raw Material Condition') &&
  qualityContent.includes('Visual Inspection') &&
  qualityContent.includes('Supplier Documentation'),
  'qualityContent.ts defines all 4 raw material selection topics'
);

// 5. Verify ProcessingHygiene
const processingHygiene = fs.readFileSync('src/components/quality/ProcessingHygiene.tsx', 'utf8');
assert(
  processingHygiene.includes('PROCESSING_HYGIENE_STEPS') &&
  qualityContent.includes('Material Receiving') &&
  qualityContent.includes('Cleaning and Preparation') &&
  (qualityContent.includes('Processing & Drying') || qualityContent.includes('Processing or Drying')) &&
  qualityContent.includes('Hygienic Handling') &&
  qualityContent.includes('Protective Packaging'),
  'ProcessingHygiene maps all 5 illustrative processing stages from qualityContent.ts'
);
assert(
  processingHygiene.includes('Important Manufacturing Notice') || processingHygiene.includes('illustrative framework'),
  'ProcessingHygiene includes explicit manufacturing disclaimer'
);

// 6. Verify QualityControl
const qualityControl = fs.readFileSync('src/components/quality/QualityControl.tsx', 'utf8');
assert(
  qualityControl.includes('QUALITY_ASSESSMENT_AREAS') &&
  qualityControl.includes('Specification Information'),
  'QualityControl maps data-driven assessment areas without fabricated test reports'
);
assert(
  qualityContent.includes('Appearance & Color') &&
  qualityContent.includes('Moisture Parameters') &&
  qualityContent.includes('Particle Characteristics') &&
  qualityContent.includes('Microbiological Safety') &&
  qualityContent.includes('Packaging Integrity') &&
  qualityContent.includes('Batch Documentation'),
  'qualityContent.ts defines 6 potential assessment dimensions'
);

// 7. Verify PackagingStorage
const packagingStorage = fs.readFileSync('src/components/quality/PackagingStorage.tsx', 'utf8');
assert(
  packagingStorage.includes('Moisture-Barrier Packaging') &&
  packagingStorage.includes('Recommended Storage') &&
  packagingStorage.includes('Batch Identification') &&
  packagingStorage.includes('/contact'),
  'PackagingStorage covers protection, storage, batch tracking, and packaging enquiry CTA'
);

// 8. Verify CertificationsSection Strict Zero-Hallucination Logic
const certSection = fs.readFileSync('src/components/quality/CertificationsSection.tsx', 'utf8');
assert(
  certSection.includes("cert.verificationStatus === 'VERIFIED' && cert.isPublic === true"),
  'CertificationsSection filters strictly for verified public certificates'
);
assert(
  certSection.includes('Documentation & Compliance Inquiries') || certSection.includes('Compliance Inquiries'),
  'CertificationsSection falls back to neutral documentation request when none verified'
);
assert(
  !certSection.includes('⚠ Unverified — Development Data'),
  'CertificationsSection excludes internal "pending verification" badges from public view'
);

// 9. Verify QualityFAQ
const qualityFAQ = fs.readFileSync('src/components/quality/QualityFAQ.tsx', 'utf8');
assert(
  qualityFAQ.includes('QUALITY_FAQS') &&
  qualityContent.includes('How can I request product technical specifications?') &&
  qualityContent.includes('Can I enquire about customized packaging options') &&
  qualityContent.includes('How do I request an evaluation sample') &&
  qualityContent.includes('Who should I contact for regulatory'),
  'QualityFAQ includes 4 verified B2B questions and answers'
);

// 10. Verify QualityEnquiryCTA
const qualityCTA = fs.readFileSync('src/components/quality/QualityEnquiryCTA.tsx', 'utf8');
assert(
  qualityCTA.includes('Need Product or Quality Information?'),
  'QualityEnquiryCTA contains suggested heading'
);
assert(
  qualityCTA.includes('/request-sample') && qualityCTA.includes('/contact'),
  'QualityEnquiryCTA contains /request-sample and /contact actions'
);

// 11. Verify App.jsx Routing
const appJsx = fs.readFileSync('src/App.jsx', 'utf8');
assert(
  appJsx.includes("import { QualityPage } from './pages/QualityPage';") &&
  appJsx.includes('<Route path="quality" element={<QualityPage />} />'),
  'App.jsx wires dedicated QualityPage to /quality route'
);

// 12. Verify Built JS Bundle
const distFiles = fs.readdirSync('dist/assets');
const jsBundle = distFiles.find(f => f.endsWith('.js') && f.startsWith('index-'));
assert(Boolean(jsBundle), 'Production JS bundle generated in dist/assets');

if (jsBundle) {
  const bundleContent = fs.readFileSync(path.join('dist/assets', jsBundle), 'utf8');
  assert(
    bundleContent.includes('Quality at Every Step.'),
    'JS bundle includes QualityHero content'
  );
  assert(
    bundleContent.includes('Need Product or Quality Information?'),
    'JS bundle includes QualityEnquiryCTA content'
  );
  assert(
    bundleContent.includes('Raw Material Selection'),
    'JS bundle includes RawMaterialSelection content'
  );

  // Regression checks
  assert(
    bundleContent.includes('Rooted in Nature. Crafted for Quality.'),
    'Regression check: About Us content present in bundle'
  );
  assert(
    bundleContent.includes('Dehydrated Powders, Flakes & Pure Agro Ingredients'),
    'Regression check: Products catalogue content present in bundle'
  );
  assert(
    bundleContent.includes('Five Families of Flavour') || bundleContent.includes('Five Distinct Families'),
    'Regression check: Homepage families content present in bundle'
  );
}

// 13. Test Live Dev Server Endpoints
async function checkEndpoint(endpoint) {
  try {
    const res = await fetch(`http://localhost:5173${endpoint}`);
    assert(res.status === 200, `Dev server endpoint ${endpoint} returns 200 OK`);
  } catch (err) {
    assert(false, `Dev server endpoint ${endpoint} is reachable`, err.message);
  }
}

await checkEndpoint('/');
await checkEndpoint('/about');
await checkEndpoint('/products');
await checkEndpoint('/quality');
await checkEndpoint('/contact');
await checkEndpoint('/request-sample');

console.log('====================================================');
console.log(`VERIFICATION SUMMARY: ${successes} PASSED, ${failures} FAILED`);
console.log('====================================================');

if (failures > 0) {
  process.exit(1);
}
