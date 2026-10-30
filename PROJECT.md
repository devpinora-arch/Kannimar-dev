# PROJECT: KANNIMAR AGRO PROCESSING

## 1. Executive Summary & Vision

**KANNIMAR** (Kannimar Agro Processing) is an agro-processing and value-addition enterprise dedicated to producing dehydrated agricultural products, food powders, flakes, and specialty botanical ingredients. 

The primary objective of the digital web platform is to establish a credible, high-conversion B2B presence that communicates purity, processing precision, and supply chain integrity. The platform serves domestic and international food manufacturers, seasoning blenders, nutraceutical brands, catering operations, and institutional procurement teams.

---

## 2. Brand Visual Identity & Design Principles

The digital identity is crafted to evoke natural purity, agricultural heritage, and modern industrial precision:

| Design Dimension | Specification & Tokens | Visual Rationale |
| :--- | :--- | :--- |
| **Primary Background** | Cream / Warm Alabaster (`#FBF9F4`, `#FAF6ED`, `#F5EFEB`) | Warmer and more organic than sterile `#FFFFFF`; evokes natural grains, dried botanical powders, and eco-friendly packaging. |
| **Primary Brand Green** | Deep Forest / Botanical Green (`#163323`, `#1E432E`, `#0D2216`) | Anchors the navigation, headers, footer, and brand authority. Signals agricultural origins, freshness, and sustainable processing. |
| **Accent / CTA Orange** | Radiant Amber / Warm Tangerine (`#E06B2D`, `#D45B1C`, `#EA7C3E`) | High-visibility action color for conversions ("Request Sample", "Enquire on WhatsApp", "Submit RFQ"). |
| **Typography - Headings** | Editorial Serif (`Playfair Display`, `Cinzel`, or `Merriweather` fallback: `Georgia, serif`) | Conveys craftsmanship, reliability, and timeless agricultural heritage. |
| **Typography - Body & UI**| Clean Modern Sans-Serif (`Plus Jakarta Sans`, `Inter`, fallback: `system-ui, sans-serif`) | High legibility for technical specifications, moisture percentages, pack weights, and tables. |
| **Card & Container Styling**| Soft Rounded Radii (`12px` to `16px`), `1px` subtle borders (`#EBE4D8`), soft warm elevation (`box-shadow: 0 4px 20px rgba(22, 51, 35, 0.05)`) | Tactile, clean modern cards that group content legibly without visual clutter. |
| **Interactive States** | Micro-transitions (`200ms ease`), subtle lift on card hover (`translateY(-3px)`), accessible `:focus-visible` rings with `#E06B2D` outline. | Responsive and engaging tactile feel. |

---

## 3. Complete Page Routing Architecture (10 Routes)

The web application implements standard client-side routing with clean URLs and complete state preservation across 10 defined routes:

```mermaid
graph TD
    Root["App Root (Layout Shell)"] --> Nav["Global Header & Navigation"]
    Root --> Footer["Global Footer"]
    Root --> R1["/ (Home)"]
    Root --> R2["/products (Catalogue)"]
    Root --> R3["/products/:slug (Product Details)"]
    Root --> R4["/about (About Us)"]
    Root --> R5["/quality (Quality & Certifications)"]
    Root --> R6["/contact (Contact Us)"]
    Root --> R7["/request-sample (Sample Request)"]
    Root --> R8["/privacy-policy (Privacy Policy)"]
    Root --> R9["/terms-and-conditions (Terms & Conditions)"]
    Root --> R10["* (404 Not Found)"]
```

1. **`/` — Home**: Brand gateway, core value pillars, featured product groups, processing highlights, and quick sample CTA.
2. **`/products` — Product Catalogue**: Searchable, filterable catalogue of all dehydrated products, powders, flakes, and whole spices with quick inquiry triggers.
3. **`/products/:slug` — Product Details**: Dynamic, reusable product template with specifications, applications, packing details, sample request, and WhatsApp integration.
4. **`/about` — About Us**: Comprehensive company profile structured in 8 canonical sections detailing the Kannimar ethos, journey, and capabilities without fabricated historical data.
5. **`/quality` — Quality & Certifications**: Deep dive into raw material selection, multi-stage cleaning, dehydration, spray drying, quality control lab procedures, and unverified certification disclosures.
6. **`/contact` — Contact Us**: B2B sales inquiry form, factory location, customer support channels, and direct WhatsApp routing.
7. **`/request-sample` — Sample Request**: Dedicated B2B qualification flow enabling verified commercial buyers to order lab or pilot testing samples.
8. **`/privacy-policy` — Privacy Policy**: Statutory disclosures covering B2B data handling, inquiry storage, cookies, and communication terms.
9. **`/terms-and-conditions` — Terms & Conditions**: Commercial supply terms, quotation disclaimers, sample supply limitations, and intellectual property.
10. **`*` — 404 Not Found**: Branded fallback route providing rapid navigation paths back to catalog categories and customer assistance.

---

## 4. Strict Content & Compliance Guardrails

To protect brand credibility and prevent misleading corporate representations, the following hard rules govern all content and data:

1. **Zero-Hallucination Rule**:
   - **No fabricated founding dates**: Do not invent specific founding years unless officially verified.
   - **No fabricated metric claims**: Do not invent arbitrary metric ton capacities, square footage, or facility sizes.
   - **No fake export statistics**: Do not claim export certifications to specific countries unless validated.
   - **No invented industry awards**: All claims must describe actual agro-processing capabilities, natural sourcing, and hygiene commitments.
2. **Certification Display Rule**:
   - All certification badges (such as FSSAI, ISO 22000, HACCP, Halal, Kosher, APEDA, Organic) rendered in development and testing must explicitly carry an **`[Unverified - Development Data]`** status badge until legitimate registration certificates and numbers are furnished.
3. **WCAG 2.1 AA Accessibility Rule**:
   - All color pairings must meet or exceed 4.5:1 contrast for normal text and 3:1 for large text.
   - Complete keyboard navigability (Tab, Shift+Tab, Enter, Escape).
   - Form inputs must include programmatic `<label>` associations, clear validation hints, and accessible error messages.

---

## 5. Engineering Architecture & Tech Stack

- **Frontend Core**: React 19 + Vite 8
- **Routing**: `react-router-dom` v7 (Client-side browser history, scroll-to-top on route transition)
- **Styling Architecture**: Vanilla CSS with modern CSS custom properties (Design tokens) and CSS modules / scoped stylesheets. Zero heavy utility frameworks.
- **Iconography**: `lucide-react` (Lightweight, accessible SVG icons)
- **Backend Architecture**: RESTful API modules for Categories, Products, Enquiries, Sample Requests, and Website Configuration.
- **Database Architecture**: Relational schema (PostgreSQL / SQLite compatible) with parameterized queries, input validation, and audit timestamps.

---

## 6. Execution Methodology: Ralph Loop & CodeRabbit

To ensure defect-free, bounded development, the project follows strict agentic execution constraints:

1. **Ralph Loop Bounded Task Execution**:
   - Every single page route is implemented within an isolated, bounded micro-task.
   - An individual task must satisfy its exact acceptance criteria, compile with zero warnings, pass linting, and verify mobile responsiveness before moving to the next task.
   - No simultaneous sprawling edits across unrelated pages.
2. **CodeRabbit Automated Review Standards**:
   - All code additions must pass static analysis (`oxlint` / ESLint).
   - Security verification: anti-CSRF token awareness, DOM sanitization for inputs, no unsafe `dangerouslySetInnerHTML`.
   - Structural verification: single `<h1>` per page, semantic landmarks (`<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`), responsive breakpoints tested.
3. **Integration Status: Ping Pages**:
   - **Status**: **`[PENDING VERIFICATION]`**
   - The Ping Pages integration remains strictly on hold until its vendor API specification, authentication model, endpoint contracts, and technical requirements are formally validated. No placeholder code or unsupported dependencies shall be merged for Ping Pages until verified.

---

## 7. Current Project Phase

- **Completed Stages**:
  - **Stage 1**: Environment Setup, Toolchain Configuration, and Planning Verification (**COMPLETED**)
  - **Stage 2**: Design System & React Frontend Foundation (**COMPLETED**)
  - **Stage 3**: Pixel-Accurate Homepage Implementation (**COMPLETED**)
  - **Stage 4**: Products Catalogue & Product Details Pages (**COMPLETED**)
  - **Stage 5**: About Us Page Development (**COMPLETED** — Verified in `docs/STAGE_5_VALIDATION.md`)
  - **Stage 6**: Quality & Certifications Page (**COMPLETED** — Verified in `docs/STAGE_6_VALIDATION.md`)
  - **Stage 7**: Contact Us, Sample Request & Backend Enquiry System (**COMPLETED** — Verified in `docs/STAGE_7_VALIDATION.md`)
- **Active Status**: **STAGE 7 COMPLETED — AWAITING USER APPROVAL TO BEGIN STAGE 8 (LEGAL PAGES, SEO AUDIT & PRODUCTION READINESS)**
- **Completion Rule Enforcement**: Execution paused; no automatic progression to Stage 8.

