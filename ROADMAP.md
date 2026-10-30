# ROADMAP: KANNIMAR AGRO PROCESSING PLATFORM

## 1. Governance & Execution Protocol

The project is governed through the **GSD (Get Stuff Done)** phased delivery framework with two core development safeguards:

1. **Ralph Loop Bounded Task Execution**:
   - Each page route and system capability is executed as an atomic, bounded task.
   - Tasks must satisfy defined acceptance criteria, compile cleanly (`npm run build`), pass code hygiene checks, and undergo responsive verification prior to marking complete.
2. **CodeRabbit Review Protocol**:
   - Every stage and atomic task is verified against accessibility (WCAG 2.1 AA), semantic HTML hierarchy, type safety, performance, and security benchmarks before proceeding to the subsequent phase.
3. **Pending Gate: Ping Pages**:
   - The Ping Pages integration remains strictly **`[PENDING VERIFICATION]`**. No code or dependencies will be integrated until exact vendor API contracts, authentication mechanisms, and compatibility are confirmed.

---

## 2. Multi-Stage Execution Plan

```mermaid
gantt
    title Kannimar Agro Processing Delivery Roadmap
    dateFormat  YYYY-MM-DD
    section Stage 1: Setup & Planning
    Environment Setup & Planning Verification   :done, s1, 2026-10-28, 1d
    section Stage 2: Design System & Shell
    Design Tokens & Reusable UI Primitives     :active, s2_1, after s1, 1d
    Global Layout Shell (Header, Nav, Footer)   :s2_2, after s2_1, 1d
    section Stage 3: Ralph Loop Route Tasks
    Task 3.1 - Home Page (/)                   :s3_1, after s2_2, 1d
    Task 3.2 - Catalogue (/products)           :s3_2, after s3_1, 1d
    Task 3.3 - Product Details (/products/:slug):s3_3, after s3_2, 1d
    Task 3.4 - About Us (/about)               :s3_4, after s3_3, 1d
    Task 3.5 - Quality (/quality)              :s3_5, after s3_4, 1d
    Task 3.6 - Contact Us (/contact)           :s3_6, after s3_5, 1d
    Task 3.7 - Sample Request (/request-sample) :s3_7, after s3_6, 1d
    Task 3.8 - Privacy Policy (/privacy-policy):s3_8, after s3_7, 1d
    Task 3.9 - Terms (/terms-and-conditions)   :s3_9, after s3_8, 1d
    Task 3.10 - 404 Not Found (*)              :s3_10, after s3_9, 1d
    section Stage 4: Backend API & DB
    Database Schema & Migrations               :s4_1, after s3_10, 1d
    Categories & Products API Modules          :s4_2, after s4_1, 1d
    Enquiries & Sample Requests API Modules    :s4_3, after s4_2, 1d
    Website Configuration API Module           :s4_4, after s4_3, 1d
    section Stage 5: Verification & Review
    CodeRabbit Full Audit & WCAG Validation    :s5_1, after s4_4, 1d
    Ping Pages Verification Checkpoint         :s5_2, after s5_1, 1d
```

---

### Stage 1: Environment Setup & Planning Verification (CURRENT STAGE)
- [x] **1.1 Workspace & Git Initialization**: Clean `.git` repo setup, robust `.gitignore`, Node.js v24 + npm v11 runtime verification.
- [x] **1.2 Project Toolchain Scaffolding**: Vite 8 + React 19 + TypeScript/ESLint + `react-router-dom` + `lucide-react`. Verified build output with zero errors.
- [x] **1.3 Architectural & Design Planning**: Author comprehensive `PROJECT.md`, `REQUIREMENTS.md`, `DESIGN_SPEC.md`, and `ROADMAP.md` defining all 10 routes.
- [x] **1.4 Backend Planning & Schema Specification**: Relational DDL schema, API module contracts, and endpoint specifications defined.
- [x] **1.5 Stage 1 Constraint Verification**: Explicit verification that **no website pages are implemented in Stage 1**.
- [x] **1.6 Stage 1 Documentation**: Author `STAGE1_SETUP.md` providing verifiable environment checklist and readiness criteria.

---

### Stage 2: Design System Foundation, CSS Tokens & Global Layout Shell
- [x] **2.1 Core CSS Tokens & Variables**: Implemented in `src/styles/tokens.css` and `src/index.css` with Tailwind v4 integration.
- [x] **2.2 Reusable Primitive UI Components**: `PrimaryButton`, `SecondaryButton`, `WhatsAppButton`, `SectionHeading`, `ApplicationChip`, `BenefitList`, `Breadcrumb`, `ContactInfoCard`, `EnquiryFormFields`, `PageContainer`, `LoadingState`, `ErrorState`, `ProductCategoryCard`, `ProductDetailCard`.
- [x] **2.3 Global Header & Responsive Navigation**: `SiteHeader.tsx` with active green underline, green Request a Sample CTA, and accessible mobile drawer in `Navigation.tsx`.
- [x] **2.4 Global Footer**: `SiteFooter.tsx` with 4-column layout, unverified certification badges in dev, and legal routes.

---

### Stage 3: Frontend Implementation via Bounded Ralph Loop Tasks
### Stage 4: Products Catalogue & Product Details
- [x] **Task 4.1: Product Reference Analysis**: Documented 5 categories and confirmed products.
- [x] **Task 4.2: Catalogue Hero**: Implemented in `ProductsHero.tsx` with agricultural background, dark overlay, and category anchor jump pills.
- [x] **Task 4.3: Category & Product Data**: Centralized in `src/data/productsData.ts` with 5 categories and 15 confirmed products.
- [x] **Task 4.4: Category Section Component**: Implemented in `src/components/products/ProductCategorySection.tsx`.
- [x] **Task 4.5: Product Card Component**: Implemented in `src/components/products/ProductCard.tsx` with 3 benefits, application chips, and product-specific WhatsApp enquiries.
- [x] **Task 4.6: Five Category Layouts**: Rendered sequentially on `/products` with deep-link anchor support (`#roots-tubers`, etc.).
- [x] **Task 4.7: Reusable Product Details Template**: Dynamic `/products/:slug` view in `src/pages/ProductDetailsPage.tsx` with specs, packaging, and related products.
- [x] **Task 4.8: Dynamic Routing & 404 State**: Configured in `src/App.jsx` with graceful fallback for non-existent items.
- [x] **Task 4.9: WhatsApp Enquiry Integration**: Standardized encoded message per product with configurable phone number.
- [x] **Task 4.10: API Service Layer**: Typed service in `src/services/productService.ts` matching NestJS endpoints (`GET /api/v1/categories`, `GET /api/v1/products`, `GET /api/v1/products/:slug`).
- [x] **Task 4.11 – 4.15: Tests, Accessibility, & Code Review**: Linter clean (0 warnings), build passing, zero homepage regressions.


---

### Stage 5: About Us Page Development
- [x] **Task 5.1: About Page Design Specification**: Token alignment, serif headings, Cream `#F8F6F0` palette, and layout proportions matching Stages 3 & 4.
- [x] **Task 5.2: About Hero Component**: Implemented in `src/components/about/AboutHero.tsx` with agricultural harvest photograph, dark overlay, white serif headline (*"Rooted in Nature. Crafted for Quality."*), and breadcrumbs.
- [x] **Task 5.3: Our Story Component**: Implemented in `src/components/about/OurStory.tsx` with 2-column desktop layout, botanical inspection image, and company background introducing powders and spices.
- [x] **Task 5.4: Mission and Vision Component**: Implemented in `src/components/about/MissionVision.tsx` with two branded cards featuring draft Mission and Vision statements marked for business review.
- [x] **Task 5.5: Farm-to-Factory Journey**: Implemented in `src/components/about/ProcessJourney.tsx` displaying 6 illustrative industry stages with horizontal desktop layout, mobile timeline, and process disclaimer.
- [x] **Task 5.6: Product Expertise Component**: Implemented in `src/components/about/ProductExpertise.tsx` displaying all 5 product families linking directly to `/products#${cat.slug}` without duplicating data.
- [x] **Task 5.7: Why Choose KANNIMAR Component**: Implemented in `src/components/about/WhyChooseKannimar.tsx` with 6 B2B value cards adhering strictly to zero-hallucination constraint.
- [x] **Task 5.8: Business Enquiry CTA Component**: Implemented in `src/components/about/AboutEnquiryCTA.tsx` with serif headline (*"Let's Build Something Naturally Better."*), sample request link, contact link, and WhatsApp button.
- [x] **Task 5.9: Dedicated Page Shell & SEO**: Implemented in `src/pages/AboutPage.tsx` with dynamic title (*"About KANNIMAR | Agricultural Ingredients & Food Processing"*), meta tags, and Open Graph data.
- [x] **Task 5.10: Router Integration**: Configured in `src/App.jsx` mapping `/about` to dedicated `AboutPage`.
- [x] **Task 5.11: Responsive Layout & Mobile Verification**: Validated across 1440px desktop, 1024px/768px tablet, and 390px mobile with zero horizontal overflow.
- [x] **Task 5.12: Automated Testing & Validation**: `oxlint` clean (0 warnings), `vite build` passing (1.36s), 36/36 tests in `scripts/verify-stage5.mjs` passing, zero regressions on Home and Products. Documented in `docs/STAGE_5_VALIDATION.md`.

---

### Stage 6: Quality & Certifications Page (`/quality`)
- [x] **Task 6.1: Quality Page Design Specification**: Token alignment, serif typography, Cream `#F8F6F0` palette, and layout proportions matching existing pages.
- [x] **Task 6.2: Quality Hero Component**: Implemented in `src/components/quality/QualityHero.tsx` with botanical photograph, dark overlay, white serif headline (*"Quality at Every Step."*), and breadcrumbs.
- [x] **Task 6.3: Quality Commitment Component**: Implemented in `src/components/quality/QualityCommitment.tsx` with 2-column desktop layout, visual inspection image, and 5 commitment pillars.
- [x] **Task 6.4: Raw Material Selection Component**: Implemented in `src/components/quality/RawMaterialSelection.tsx` displaying 4 proposed intake topics with explicit verification disclaimer.
- [x] **Task 6.5: Processing & Hygiene Timeline**: Implemented in `src/components/quality/ProcessingHygiene.tsx` displaying 5 illustrative stages with manufacturing scope disclaimer.
- [x] **Task 6.6: Quality Control Assessment Component**: Implemented in `src/components/quality/QualityControl.tsx` covering 6 potential assessment areas without fabricated test reports.
- [x] **Task 6.7: Packaging & Storage Component**: Implemented in `src/components/quality/PackagingStorage.tsx` detailing barrier containment, storage guidance, batch tracking, and packaging enquiry CTA.
- [x] **Task 6.8: Certifications Registry & Compliance Desk**: Implemented in `src/components/quality/CertificationsSection.tsx` with verified-only display logic, neutral documentation request fallback, and exclusion of public "pending" badges.
- [x] **Task 6.9: Quality FAQ Component**: Implemented in `src/components/quality/QualityFAQ.tsx` with accessible interactive accordion answering 4 verified B2B questions.
- [x] **Task 6.10: Quality Enquiry CTA Component**: Implemented in `src/components/quality/QualityEnquiryCTA.tsx` with headline (*"Need Product or Quality Information?"*), sample request link, contact link, and WhatsApp button.
- [x] **Task 6.11: Dedicated Page Shell & SEO**: Implemented in `src/pages/QualityPage.tsx` with dynamic title (*"Quality & Certifications | KANNIMAR Agro Processing"*), meta tags, and Open Graph data.
- [x] **Task 6.12: Router Integration**: Configured in `src/App.jsx` mapping `/quality` to dedicated `QualityPage`.
- [x] **Task 6.13: Responsive Layout & Mobile Verification**: Validated across 1440px desktop, 1024px/768px tablet, and 390px mobile with zero horizontal overflow.
- [x] **Task 6.14: Automated Testing & Validation**: `oxlint` clean (0 warnings), `vite build` passing (2.31s), 43/43 tests in `scripts/verify-stage6.mjs` passing, zero regressions across Home, Products, and About. Documented in `docs/STAGE_6_VALIDATION.md`.

---

### Stage 7: Contact Us (`/contact`), Sample Request Flow (`/request-sample`) & Backend Enquiry System
- [x] **Task 7.1: Centralized Business Configuration**: Implemented in `src/config/businessConfig.ts` with confirmed commercial coordinates, verified flags, and reusable contact fields.
- [x] **Task 7.2: Relational Schema & Persistence**: Defined PostgreSQL models `ContactEnquiry`, `SampleRequest`, and `SiteConfig` in `prisma/schema.prisma`. Implemented local audit store in `data/enquiries.json`.
- [x] **Task 7.3: Backend DTOs & Validation**: Created Zod schemas `CreateContactEnquirySchema` and `CreateSampleRequestSchema` with honeypot bot traps.
- [x] **Task 7.4: NestJS & Middleware Services**: Implemented `EnquiriesService`, `NotificationService`, `EnquiriesController`, and Vite API plugin (`src/server/viteApiPlugin.js`).
- [x] **Task 7.5: Live API Endpoints**: Active at `/api/v1/enquiries/contact` (POST), `/api/v1/enquiries/sample` (POST), and `/api/v1/enquiries/reference/:id` (GET) with rate limiting and 100KB payload caps.
- [x] **Task 7.6: Dedicated Contact Us Page**: Implemented in `src/pages/ContactPage.tsx` with `ContactHero.tsx`, `ContactInfoCards.tsx`, `ContactEnquiryForm.tsx`, and plant logistics.
- [x] **Task 7.7: Dedicated Request a Sample Page**: Implemented in `src/pages/RequestSamplePage.tsx` with `SampleRequestHero.tsx`, trust pills, and `SampleRequestForm.tsx` supporting `?product=slug` preselection.
- [x] **Task 7.8: WhatsApp Click-to-Chat Integration**: Centralized `generateWhatsAppUrl` utility generating URL-encoded messages for general, product, and sample inquiries.
- [x] **Task 7.9: Router & Layout Shell Integration**: Configured in `src/App.jsx`, `SiteHeader.tsx`, and `SiteFooter.tsx` with centralized `BUSINESS_CONFIG`.
- [x] **Task 7.10: Automated Testing & Verification**: `scripts/verify-stage7.mjs` (43 passed, 0 failed), `verify-stage6.mjs` (43 passed, 0 failed), `verify-stage5.mjs` (36 passed, 0 failed).
- [x] **Task 7.11: Production Build & Linting**: `oxlint` clean (0 warnings, 0 errors across 68 files), `vite build` succeeded in 1.44s with zero Node module leaks.
- [x] **Task 7.12: Stage 7 Documentation**: Created `docs/STAGE_7_VALIDATION.md` documenting architecture, test evidence, and PENDING statuses for unconfigured credentials.



