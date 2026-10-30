# REQUIREMENTS: KANNIMAR AGRO PROCESSING PLATFORM

## 1. System Scope & Complete Page Routing (10 Routes)

The KANNIMAR platform requires ten complete, fully-linked client routes. Every route must render within the shared application shell (Header + Footer) and satisfy responsive layout requirements on Mobile (<640px), Tablet (640px-1024px), and Desktop (>1024px).

| Route | Page Name | Primary Purpose & Features |
| :--- | :--- | :--- |
| **`/`** | Home | Value proposition hero, category quick links, featured agro-dehydrates, processing highlights, trust factors, dual CTA (Sample / WhatsApp). |
| **`/products`** | Product Catalogue | Full searchable directory, category filters, applications filter, sorting, product cards with instant enquiry triggers. |
| **`/products/:slug`** | Product Details | Dynamic product dossier with gallery, specifications, benefits, industrial applications, packaging options, sample trigger, and WhatsApp link. |
| **`/about`** | About Us | Structured 8-section company profile detailing farm partnerships, processing philosophy, and sourcing standards without fabricated metrics. |
| **`/quality`** | Quality & Certifications | 8-section procedural overview of raw material selection, cleaning, dehydration, spray drying, lab QC, packaging, and unverified certification badges. |
| **`/contact`** | Contact Us | B2B inquiry form, plant and administrative contact channels, interactive map placeholder, WhatsApp chat initiation. |
| **`/request-sample`** | Sample Request | Dedicated B2B buyer qualification form, sampling policy disclosures, bulk shipment requirements. |
| **`/privacy-policy`** | Privacy Policy | Statutory privacy disclosures for B2B commercial inquiries, data retention, consent mechanisms, and contact points. |
| **`/terms-and-conditions`**| Terms & Conditions | Commercial conditions, quotation validity limits, sample handling guidelines, warranty limits, and dispute governance. |
| **`*`** | 404 Not Found | Branded error screen guiding users back to the catalogue, key product lines, or direct customer assistance. |

---

## 2. Dedicated Page Specifications

### 2.1 About Us Page (`/about`)
The About Us page must tell the authentic story of Kannimar Agro Processing. It must strictly adhere to the **Zero-Hallucination Rule** (no fabricated founding years, fictitious factory sizes, or unverifiable metric claims).

It is structured into exactly eight canonical sections:
1. **Hero Banner — About Kannimar Agro Processing**:
   - Title: "Rooted in Agricultural Integrity, Engineered for Global Purity"
   - Subtitle: Transparent, hygienic, and scalable agro-processing from the farming heartlands.
   - Visual: Warm agrarian background with subtle dark green badge overlay.
2. **Company Introduction**:
   - Narrative highlighting Kannimar's dedication to preserving farm freshness through controlled dehydration and modern food processing.
   - Core focus on connecting farmer produce directly to commercial food processing plants.
3. **Our Mission and Vision**:
   - *Mission*: To deliver 100% natural, unadulterated dehydrated agro products that elevate food safety, streamline industrial kitchens, and reduce agricultural post-harvest waste.
   - *Vision*: To be the most trusted B2B partner for clean-label dehydrated ingredients through uncompromising quality and sustainable procurement.
4. **Farm-to-Factory Journey**:
   - Interactive or visual 4-step timeline:
     - Step 1: Direct Field Sourcing at Peak Maturity
     - Step 2: Rapid Temperature-Controlled Transit
     - Step 3: Multi-Stage Sorting & Low-Temperature Dehydration
     - Step 4: Hermetic Moisture-Barrier Packing
5. **Our Product Expertise**:
   - Breakdown of processing capabilities:
     - Dehydrated Vegetable Flakes & Powders (Onion, Garlic, Tomato, Ginger)
     - Fruit Powders & Natural Purees (Banana, Mango, Citrus)
     - Botanical & Herbal Dehydrates (Curry leaves, Coriander, Moringa)
     - Custom Granulations & Mesh Sizes for seasoning blenders
6. **Sourcing and Processing**:
   - Transparent relationship with local farmer clusters.
   - Ethical purchasing, fair field compensation, and zero chemical post-harvest adulteration.
7. **Why Choose Kannimar**:
   - 4 Value Pillars:
     - *Natural Aroma & Flavor Retention*: Controlled thermal curves preserve volatile natural oils.
     - *Standardized Moisture Content*: Guaranteed <5-7% moisture for extended microbiological stability.
     - *Clean Label Ingredients*: Zero artificial preservatives, coloring agents, or fillers.
     - *Reliable Bulk Supply*: Consistent year-round fulfillment independent of harvest seasonality.
8. **Business Enquiry CTA**:
   - Prominent conversion block: "Partner with Kannimar for Your Ingredient Needs".
   - Dual actions: "Request Product Samples" (routes to `/request-sample`) and "Speak with Sales" (routes to `/contact`).

---

### 2.2 Quality & Certifications Page (`/quality`)
The Quality page establishes commercial confidence by documenting physical, chemical, and procedural controls.

It is structured into eight canonical sections:
1. **Quality Commitment Hero**:
   - "Uncompromising Standards From Seed to Shipment".
   - Overview of Kannimar's zero-compromise approach to food safety, hygiene, and batch consistency.
2. **Raw Material Selection**:
   - Strict farm-gate intake criteria: visual screening for defects, blemish checks, optimal maturity stage, and rejection of pesticide-laden crops.
3. **Cleaning and Processing**:
   - Automated multi-stage bubble washing, stone removal, chlorinated/ozonated wash cycles, mechanical peeling, and uniform precision slicing.
4. **Dehydration and Spray Drying**:
   - State-of-the-art continuous conveyor dehydration and low-heat cabinet drying.
   - Specialized spray-drying mechanisms for viscous fruit and botanical concentrates, protecting nutritional matrices.
5. **Quality Control & In-House Testing**:
   - Testing protocols:
     - Moisture content titration (Karl Fischer / moisture balance)
     - Sieve mesh analysis & particle size distribution
     - Ash content & acid-insoluble ash
     - Microbiological screening (Total Plate Count, Yeast & Mold, E. coli, Salmonella)
6. **Hygienic Packaging**:
   - Food-grade LDPE liners enclosed within multi-ply kraft paper sacks or corrugated cartons.
   - Nitrogen-flushed packaging options to prevent lipid oxidation and retain chromatic vibrancy.
7. **Certifications & Compliance**:
   - Display cards for industry food safety standards:
     - FSSAI (Food Safety and Standards Authority of India)
     - ISO 22000 / HACCP Food Safety Management
     - Halal Compliance
     - Kosher Compliance
     - APEDA Registered Exporter
     - NPOP / Organic Certification
   - **MANDATORY POLICY**: Every single badge must prominently render an **`[Unverified - Development Data]`** pill badge with a tooltip explaining that official registration numbers and laboratory certificates are made available upon formal B2B request.
8. **Quality Enquiry CTA**:
   - "Require Technical Data Sheets (TDS) or Batch COAs?"
   - Direct button triggering sample/documentation request (`/request-sample?type=coa`).

---

### 2.3 Product Details Page Template (`/products/:slug`)
A reusable, responsive React template capable of rendering any catalogue product dynamically via URL slug parameter.

Required template components:
1. **Breadcrumb Navigation**: `Home > Products > [Category Name] > [Product Name]`
2. **Product Imagery**:
   - High-resolution main product showcase image with subtle zoom.
   - Powder texture / flake particle macro view thumbnails.
3. **Primary Product Meta**:
   - Official Product Name (e.g. *Dehydrated White Onion Powder*)
   - Category Badge (e.g. *Dehydrated Vegetables*)
   - Botanical Name & Common Names
   - Product Code / SKU Reference
4. **Product Description**:
   - Sensory profile (Color, Aroma, Taste profile).
   - Processing method summary (Convective drying, micronized milling).
5. **Key Benefits**:
   - High rehydration ratio
   - 100% natural, non-GMO
   - Long ambient shelf life (12–24 months)
   - Zero clumping additives or silica
6. **Industrial & Culinary Applications**:
   - Snack seasonings & extruded foods
   - Ready-to-cook spice pastes and gravies
   - Soups, sauces, and noodle tastemakers
   - Bakery mixes & meat processing
7. **Available Packaging (If Confirmed)**:
   - Standard: 10 kg, 20 kg, 25 kg Food-Grade Poly-lined Kraft Bags / Cartons.
   - Labeled clearly as *Standard Commercial Pack Sizes* (or marked pending confirmation if bespoke).
8. **Direct B2B Action Triggers**:
   - **Request Sample CTA Button** (Warm Orange): Redirects to `/request-sample?product=[slug]` pre-populating the form.
   - **WhatsApp Enquiry Button** (Forest Green with WhatsApp icon): Generates a deep link: `https://wa.me/[phoneNumber]?text=Hello%20Kannimar,%20I%20am%20interested%20in%20learning%20more%20about%20[Product%20Name].`
9. **Technical Specifications Table**:
   - Moisture (<6%), Ash (<5%), Mesh Size (80-100 mesh), Shelf Life, Storage Recommendations.
10. **Related Products Carousel / Grid**:
    - Displays 3-4 related products within the same parent category.

---

### 2.4 Contact Us (`/contact`) & Sample Request (`/request-sample`)
- **Contact Us Form Fields**:
  - Full Name, Business Email, Phone / WhatsApp (with country dial code), Company / Organization Name, Subject / Inquiry Nature (Bulk Purchase, Export Inquiry, Private Label, General Inquiry), Message Textarea, Anti-Spam Honeypot field.
- **Sample Request Form Fields**:
  - Full Name, Designation / Department (R&D, Procurement, Quality Assurance), Company Name, Corporate Email, Physical Delivery Address (with Postal Code & Country), Phone Number, Target Products (Multi-select), Intended Application, Estimated Annual Volume, Sample Delivery Courier Account (Optional).

---

### 2.5 Privacy Policy (`/privacy-policy`) & Terms (`/terms-and-conditions`)
- Clean, highly readable editorial typography.
- Anchored table of contents for rapid scanning.
- Explicit disclosures on B2B data protection, NDA readiness, quotation validity periods (e.g., 14 days subject to raw material fluctuations), and sample evaluation agreements.

---

### 2.6 404 Not Found (`*`)
- Clean, dignified error banner matching the brand's warm cream and forest green aesthetic.
- Helpful message: "We couldn't find the harvest you're looking for."
- Direct CTA buttons: "Return to Home", "Browse Product Catalogue", and "Contact Sales Desk".

---

## 3. Global Header and Footer Layout Shell

### Global Header
- **Top Utility Bar (Optional / Desktop)**: Quick contact phone, WhatsApp link, and export inquiry alert.
- **Main Header Bar**:
  - Brand Logo & Wordmark: "KANNIMAR AGRO PROCESSING" with organic leaf/sprout emblem.
  - Primary Navigation Links:
    - `Home` (`/`)
    - `Products` (`/products`)
    - `About Us` (`/about`)
    - `Quality & Certifications` (`/quality`)
    - `Contact Us` (`/contact`)
  - Primary Header Action:
    - "Request Sample" button in Radiant Amber Orange (`#E06B2D`).
  - Mobile Hamburger Button:
    - Accessible `<button aria-label="Toggle menu" aria-expanded="false">`.
    - Sliding drawer menu containing all routes and direct WhatsApp trigger.

### Global Footer
- **Column 1 — Brand Identity**:
  - Kannimar Agro Processing logo, brief tagline, and commitment to sustainable agro-value addition.
- **Column 2 — Quick Links**:
  - Links to Home, Products, About Us, Quality & Certifications, Contact Us, Request Sample.
- **Column 3 — Core Product Categories**:
  - Dehydrated Vegetables, Fruit Powders, Herbal & Botanical Powders, Custom Spice Blends.
- **Column 4 — Contact & Factory Desk**:
  - Administrative office address, manufacturing plant location, official email, WhatsApp hotline.
- **Bottom Bar**:
  - Copyright statement: "© {new Date().getFullYear()} Kannimar Agro Processing. All rights reserved."
  - Legal navigation: `Privacy Policy` (`/privacy-policy`) and `Terms & Conditions` (`/terms-and-conditions`).

---

## 4. Backend Preparation: API Modules & Database Schema

### 4.1 Required API Modules

```mermaid
graph LR
    Client["React Frontend"] --> API["Kannimar RESTful Backend"]
    API --> M1["/api/categories"]
    API --> M2["/api/products"]
    API --> M3["/api/enquiries"]
    API --> M4["/api/sample-requests"]
    API --> M5["/api/config"]
    API --> DB[("Relational Database")]
```

1. **Module 1: Product Categories (`/api/categories`)**
   - List all product categories with metadata, image thumbnails, and total product counts.
2. **Module 2: Products (`/api/products`)**
   - Filterable product listing by category slug, search keywords, application tags.
   - Individual product lookup by unique URL slug (`/api/products/:slug`).
   - Related products recommendation endpoint (`/api/products/:slug/related`).
3. **Module 3: Contact Enquiries (`/api/enquiries`)**
   - Ingestion of general business inquiries.
   - Input sanitation, rate limiting (anti-abuse), transactional notification dispatch.
4. **Module 4: Sample Requests (`/api/sample-requests`)**
   - Ingestion of qualified commercial sample orders.
   - Validation of corporate email domain and required courier/shipping parameters.
5. **Module 5: Website Configuration (`/api/config`)**
   - Dynamic site parameters: customer service phone, WhatsApp numbers, plant address, legal notices, certification verification flags.

---

### 4.2 Database Schema Specification (Relational DDL)

```sql
-- 1. Product Categories Table
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    slug VARCHAR(140) NOT NULL UNIQUE,
    description TEXT,
    image_url VARCHAR(255),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Products Table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    category_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
    name VARCHAR(180) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    botanical_name VARCHAR(180),
    short_description VARCHAR(300),
    full_description TEXT NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    gallery_urls JSONB DEFAULT '[]'::jsonb,
    benefits JSONB DEFAULT '[]'::jsonb,
    applications JSONB DEFAULT '[]'::jsonb,
    packaging_options JSONB DEFAULT '[]'::jsonb,
    specifications JSONB DEFAULT '{}'::jsonb,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_featured ON products(is_featured) WHERE is_featured IS TRUE;

-- 3. Contact Enquiries Table
CREATE TABLE contact_enquiries (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(40),
    company_name VARCHAR(180),
    inquiry_type VARCHAR(60) NOT NULL,
    message TEXT NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    status VARCHAR(30) DEFAULT 'NEW', -- NEW, IN_REVIEW, RESPONDED, ARCHIVED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_enquiries_status ON contact_enquiries(status);
CREATE INDEX idx_enquiries_email ON contact_enquiries(email);

-- 4. Sample Requests Table
CREATE TABLE sample_requests (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    designation VARCHAR(100),
    company_name VARCHAR(180) NOT NULL,
    corporate_email VARCHAR(180) NOT NULL,
    phone VARCHAR(40) NOT NULL,
    shipping_address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    postal_code VARCHAR(30) NOT NULL,
    country VARCHAR(100) NOT NULL,
    product_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
    intended_application VARCHAR(200),
    estimated_annual_volume VARCHAR(100),
    courier_account VARCHAR(100),
    status VARCHAR(30) DEFAULT 'PENDING_QUALIFICATION', -- PENDING, QUALIFIED, DISPATCHED, REJECTED
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_sample_requests_status ON sample_requests(status);
CREATE INDEX idx_sample_requests_email ON sample_requests(corporate_email);

-- 5. Website Configuration Table
CREATE TABLE site_config (
    key VARCHAR(80) PRIMARY KEY,
    value JSONB NOT NULL,
    description VARCHAR(255),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

---

### 4.3 API Contracts

#### `GET /api/products`
- **Query Parameters**:
  - `category` (optional, string): Filter by category slug
  - `search` (optional, string): Fuzzy search against name, botanical name, description
  - `featured` (optional, boolean): Return only featured showcase items
  - `page` (optional, integer, default `1`)
  - `limit` (optional, integer, default `12`)
- **Success Response (200 OK)**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Dehydrated White Onion Powder",
      "slug": "dehydrated-white-onion-powder",
      "category": {
        "id": 1,
        "name": "Dehydrated Vegetables",
        "slug": "dehydrated-vegetables"
      },
      "image_url": "/assets/products/onion-powder.jpg",
      "short_description": "Finely milled, aromatic dried white onion powder with 100% natural volatile sulfur notes.",
      "benefits": ["Zero Preservatives", "Standardized Mesh", "Extended Shelf Life"],
      "is_featured": true
    }
  ],
  "pagination": {
    "total": 24,
    "page": 1,
    "limit": 12,
    "total_pages": 2
  }
}
```

#### `GET /api/products/:slug`
- **Success Response (200 OK)**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Dehydrated White Onion Powder",
    "slug": "dehydrated-white-onion-powder",
    "botanical_name": "Allium cepa",
    "category": {
      "id": 1,
      "name": "Dehydrated Vegetables",
      "slug": "dehydrated-vegetables"
    },
    "image_url": "/assets/products/onion-powder.jpg",
    "gallery_urls": [
      "/assets/products/onion-powder.jpg",
      "/assets/products/onion-powder-macro.jpg"
    ],
    "short_description": "Finely milled, aromatic dried white onion powder.",
    "full_description": "Our dehydrated white onion powder is produced from farm-fresh, mature white onions sorted and washed under stringent sanitary standards. Dehydrated using gentle thermal processes to protect the natural pungent aroma and sweetness.",
    "benefits": [
      "100% natural without anti-caking agents",
      "Standardized moisture < 5.0%",
      "Consistent flavor strength year-round",
      "Rapid dissolution in seasoning mixes"
    ],
    "applications": [
      "Snack food coatings and dusting powders",
      "Ready-to-cook soups and gravies",
      "Bouillon cubes and spice mixes",
      "Processed meat and plant-based protein seasoning"
    ],
    "packaging_options": [
      "10 kg Food-grade poly bag in double-wall carton",
      "25 kg Multi-ply paper sack with LDPE moisture barrier"
    ],
    "specifications": {
      "appearance": "Free flowing fine cream-colored powder",
      "moisture": "Max 5.0%",
      "mesh_size": "80-100 Mesh",
      "total_ash": "Max 5.0%",
      "shelf_life": "24 Months in cool, dry storage"
    },
    "whatsapp_message": "Hello Kannimar, I would like to request technical specifications and pricing for Dehydrated White Onion Powder."
  }
}
```

#### `POST /api/sample-requests`
- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "full_name": "Priya Sharma",
  "designation": "Head of Sourcing",
  "company_name": "Apex Food Formulations Ltd",
  "corporate_email": "priya.sharma@apexfoods.example",
  "phone": "+91 98765 43210",
  "shipping_address": "Plot 42, Food Tech Park, Industrial Corridor",
  "city": "Coimbatore",
  "postal_code": "641001",
  "country": "India",
  "product_slugs": ["dehydrated-white-onion-powder", "spray-dried-tomato-powder"],
  "intended_application": "Extruded snack seasoning trial",
  "estimated_annual_volume": "5-10 Metric Tons",
  "courier_account": "DHL 98234123"
}
```
- **Success Response (201 Created)**:
```json
{
  "success": true,
  "request_id": "KAP-SMP-2026-0042",
  "message": "Your sample request has been registered. Our technical sales desk will verify commercial details and provide tracking information."
}
```

---

## 5. Acceptance Criteria Matrix

| Item ID | Target / Route | Requirement Description | Verification Method |
| :--- | :--- | :--- | :--- |
| **AC-01** | `/` (Home) | Renders brand vision, categories, featured items, trust pillars, and working CTA links. | Visual inspection, automated link check. |
| **AC-02** | `/products` | Displays grid of agro products with working search, category filter, and slug links. | Filter click test, keyword search assertion. |
| **AC-03** | `/products/:slug` | Reusable template renders all required metadata, image, applications, packaging, sample trigger, and WhatsApp link with encoded message. | Dynamic slug routing test, query parameter passing. |
| **AC-04** | `/about` | Renders all 8 designated sections in sequence. Strictly adheres to zero-hallucination constraint (no invented founding dates, factory metrics). | Content compliance audit. |
| **AC-05** | `/quality` | Renders all 8 designated sections. Every certification card displays prominent `[Unverified - Development Data]` label. | Badge inspection, copy verification. |
| **AC-06** | `/contact` | Form validates required fields, email format, phone format, and shows success acknowledgment upon submission. | Form validation test, keyboard tab order test. |
| **AC-07** | `/request-sample` | Form captures B2B qualification fields (corporate email, company name, product selection, annual volume estimate). | Required field validation test, payload verification. |
| **AC-08** | `/privacy-policy` | Formatted legal disclosure for commercial inquiries, cookies, data storage, and contact rights. | Content accessibility check, heading structure test. |
| **AC-09** | `/terms-and-conditions` | B2B commercial disclaimers, sample supply limits, quotation terms, and IP declarations. | Typography review, link checks. |
| **AC-10** | `*` (404) | Friendly branded error screen matching cream/green palette with return links to `/` and `/products`. | Unmatched URL navigation test. |
| **AC-11** | Layout Shell | Shared Header and Footer persist identically across all 10 routes with active link state indicators. | Multi-route header/footer comparison. |
| **AC-12** | Mobile & Tablet | Navigation transforms to accessible drawer (<1024px). Grid switches to 1-2 columns. Form inputs maintain minimum 44px touch targets. | Viewport resizing, Chrome DevTools device simulation. |
| **AC-13** | WCAG 2.1 AA | Color contrast >= 4.5:1 on cream background; all inputs have `<label>`; focus rings visible on keyboard navigation. | Lighthouse audit, axe-core testing. |
| **AC-14** | Ralph Loop Boundary | Each page implemented in a bounded, isolated task with full lint and compilation checks before closure. | Task commit log validation. |
| **AC-15** | CodeRabbit | Code review pass with zero lint errors, no security regressions, clean semantic landmarks. | Automated static lint & build check. |
| **AC-16** | Ping Pages Gate | Ping Pages integration remains marked as `[PENDING VERIFICATION]`; zero premature unverified code integrated. | Dependency audit, architecture review. |
