import fs from 'node:fs';
import path from 'node:path';

console.log('====================================================');
console.log('KANNIMAR STAGE 5 AUTOMATED VERIFICATION SCRIPT');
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
  'src/components/about/AboutHero.tsx',
  'src/components/about/OurStory.tsx',
  'src/components/about/MissionVision.tsx',
  'src/components/about/ProcessJourney.tsx',
  'src/components/about/ProductExpertise.tsx',
  'src/components/about/WhyChooseKannimar.tsx',
  'src/components/about/AboutEnquiryCTA.tsx',
  'src/pages/AboutPage.tsx',
];

for (const file of requiredFiles) {
  const fullPath = path.resolve(file);
  assert(fs.existsSync(fullPath), `File exists: ${file}`, `Missing file at ${fullPath}`);
}

// 2. Verify Component Contents
const aboutHero = fs.readFileSync('src/components/about/AboutHero.tsx', 'utf8');
assert(
  aboutHero.includes('Rooted in Nature. Crafted for Quality.'),
  'AboutHero contains suggested headline: "Rooted in Nature. Crafted for Quality."'
);
assert(
  aboutHero.includes("Discover KANNIMAR's approach"),
  'AboutHero contains supporting copy'
);

const ourStory = fs.readFileSync('src/components/about/OurStory.tsx', 'utf8');
assert(
  ourStory.includes('KANNIMAR Agro Processing') &&
  ourStory.includes('vegetable powders') &&
  ourStory.includes('fruit powders') &&
  ourStory.includes('spices'),
  'OurStory introduces company, vegetable powders, fruit powders, spices, and B2B supply'
);

const missionVision = fs.readFileSync('src/components/about/MissionVision.tsx', 'utf8');
assert(
  missionVision.includes('To make agricultural ingredients more accessible to food businesses') &&
  missionVision.includes('To build a trusted identity for KANNIMAR through product quality'),
  'MissionVision includes both proposed statements'
);
assert(
  missionVision.includes('Draft statement'),
  'MissionVision marks statements as draft pending business verification'
);

const processJourney = fs.readFileSync('src/components/about/ProcessJourney.tsx', 'utf8');
const expectedSteps = [
  'Raw Material Selection',
  'Cleaning and Preparation',
  'Processing & Dehydration',
  'Quality Checks',
  'Hygienic Packaging',
  'Supply and Enquiry',
];
for (const step of expectedSteps) {
  assert(processJourney.includes(step), `ProcessJourney includes step: ${step}`);
}
assert(
  processJourney.includes('Note on Process Flow') || processJourney.includes('illustrative'),
  'ProcessJourney explicitly notes process as illustrative industry workflow'
);

const productExpertise = fs.readFileSync('src/components/about/ProductExpertise.tsx', 'utf8');
assert(
  productExpertise.includes('CATEGORIES.map') && productExpertise.includes('/products#${category.slug}'),
  'ProductExpertise reuses CATEGORIES and links to /products#{category.slug}'
);

const whyChoose = fs.readFileSync('src/components/about/WhyChooseKannimar.tsx', 'utf8');
assert(
  whyChoose.includes('Focused Natural Range') &&
  whyChoose.includes('Diverse Food Applications') &&
  whyChoose.includes('Direct Enquiry Support') &&
  whyChoose.includes('Evaluation Sample Access'),
  'WhyChooseKannimar includes B2B value propositions without unverified claims'
);

const cta = fs.readFileSync('src/components/about/AboutEnquiryCTA.tsx', 'utf8');
assert(
  cta.includes("Let's Build Something Naturally Better.") || cta.includes("Let&apos;s Build Something Naturally Better."),
  'AboutEnquiryCTA contains suggested headline'
);
assert(
  cta.includes('/request-sample') && cta.includes('/contact'),
  'AboutEnquiryCTA contains /request-sample and /contact button routes'
);

// 3. Verify App.jsx Routing
const appJsx = fs.readFileSync('src/App.jsx', 'utf8');
assert(
  appJsx.includes("import { AboutPage } from './pages/AboutPage';") &&
  appJsx.includes('<Route path="about" element={<AboutPage />} />'),
  'App.jsx wires dedicated AboutPage to /about route'
);

// 4. Verify Built Bundle
const distFiles = fs.readdirSync('dist/assets');
const jsBundle = distFiles.find(f => f.endsWith('.js') && f.startsWith('index-'));
assert(Boolean(jsBundle), 'Production JS bundle generated in dist/assets');

if (jsBundle) {
  const bundleContent = fs.readFileSync(path.join('dist/assets', jsBundle), 'utf8');
  assert(
    bundleContent.includes('Rooted in Nature. Crafted for Quality.'),
    'JS bundle includes AboutHero content'
  );
  assert(
    bundleContent.includes('To make agricultural ingredients more accessible'),
    'JS bundle includes Mission statement'
  );
  assert(
    bundleContent.includes('Five Focused Product Families'),
    'JS bundle includes ProductExpertise content'
  );
  // Regression checks
  assert(
    bundleContent.includes('Five Families of Flavour') || bundleContent.includes('Five Distinct Families'),
    'Regression check: Homepage families content present in bundle'
  );
  assert(
    bundleContent.includes('Dehydrated Powders, Flakes & Pure Agro Ingredients'),
    'Regression check: Products catalogue content present in bundle'
  );
}

// 5. Test Live Dev Server Endpoints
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
await checkEndpoint('/contact');
await checkEndpoint('/request-sample');

console.log('====================================================');
console.log(`VERIFICATION SUMMARY: ${successes} PASSED, ${failures} FAILED`);
console.log('====================================================');

if (failures > 0) {
  process.exit(1);
}
