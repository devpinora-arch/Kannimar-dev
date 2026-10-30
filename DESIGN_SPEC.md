# DESIGN SPECIFICATION: KANNIMAR AGRO PROCESSING

## 1. Visual Identity & Brand Design Tokens

The visual identity embodies the tactile warmth of agriculture coupled with industrial food processing precision. It directly matches the reference aesthetic: **Warm Cream Canvas**, **Authoritative Deep Green Header & Navigation**, **Vibrant Tangerine/Amber Conversion CTAs**, **Classic Serif Headings**, and **Subtly Elevated Rounded Cards**.

### 1.1 Color Palette & CSS Variables

```css
:root {
  /* Surface & Canvas Tokens */
  --color-bg-canvas: #FBF9F4;          /* Warm cream primary background */
  --color-bg-canvas-subtle: #FAF6ED;   /* Slightly deeper warm cream for alternating sections */
  --color-bg-card: #FFFFFF;            /* Clean card surface */
  --color-bg-card-muted: #F7F3EB;      /* Inset container / table row */
  
  /* Brand Forest Green Tokens */
  --color-brand-green-900: #0C1E14;    /* Ultra deep forest for footer / high-contrast elements */
  --color-brand-green-800: #163323;    /* Core brand green (Header, Nav, Major Serif Headings) */
  --color-brand-green-700: #1E432E;    /* Interactive hover state for dark green elements */
  --color-brand-green-100: #E6EDE8;    /* Soft tinted sage for badges and light containers */
  --color-brand-green-50:  #F2F6F3;    /* Very light sage tint */

  /* Conversion Radiant Orange Tokens */
  --color-cta-orange-600: #D45B1C;     /* Active / Pressed state */
  --color-cta-orange-500: #E06B2D;     /* Primary action color for "Request Sample", "Submit" */
  --color-cta-orange-400: #EA7C3E;     /* Hover state */
  --color-cta-orange-100: #FCEFE7;     /* Soft peach background tint for alerts & highlights */

  /* WhatsApp Brand Green */
  --color-whatsapp: #25D366;           /* WhatsApp direct button */
  --color-whatsapp-dark: #1EBE5D;

  /* Typography Colors */
  --color-text-primary: #1F2421;       /* Deep charcoal for optimal reading contrast (12:1 against cream) */
  --color-text-secondary: #525C55;     /* Muted moss grey for metadata, subtitles, labels */
  --color-text-tertiary: #7D8880;      /* Subtle placeholder text and border indicators */
  --color-text-inverse: #FFFFFF;       /* Pure white text on dark green / orange */

  /* Borders & Dividers */
  --color-border-subtle: #E8E2D5;      /* Warm line border for cards and dividers */
  --color-border-strong: #D6CEBE;      /* Input focus / active border */

  /* Typography Families */
  --font-serif: "Playfair Display", "Cinzel", "Merriweather", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  /* Border Radii */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-card: 16px;                 /* Rounded cards matching design aesthetic */
  --radius-full: 9999px;               /* Pill badges and rounded CTAs */

  /* Elevation Shadows */
  --shadow-subtle: 0 2px 8px rgba(22, 51, 35, 0.04);
  --shadow-card: 0 4px 20px rgba(22, 51, 35, 0.06);
  --shadow-hover: 0 10px 30px rgba(22, 51, 35, 0.10);
}
```

---

## 2. Typography Scale & Heading Hierarchy

- **Page Title (`h1`)**: Serif font, `clamp(2.25rem, 1.8rem + 2vw, 3.5rem)`, line-height `1.2`, weight `700`, color `var(--color-brand-green-800)`. Only one `<h1>` per page.
- **Section Heading (`h2`)**: Serif font, `clamp(1.75rem, 1.4rem + 1.2vw, 2.5rem)`, line-height `1.25`, weight `600`, color `var(--color-brand-green-800)`.
- **Sub-Section Heading (`h3`)**: Serif or Semi-bold Sans, `1.35rem`, line-height `1.3`, weight `600`, color `var(--color-brand-green-800)`.
- **Card Title (`h4`)**: Sans font, `1.15rem`, line-height `1.4`, weight `600`, color `var(--color-text-primary)`.
- **Body Text (`p`)**: Modern sans-serif, `1.05rem` (16.8px), line-height `1.65`, weight `400`, color `var(--color-text-primary)`.
- **Eyebrow / Sub-badge**: Sans font, `0.85rem`, text-transform `uppercase`, letter-spacing `0.08em`, weight `700`, color `var(--color-cta-orange-500)`.

---

## 3. Detailed Page Design Specifications

### 3.1 About Us Page (`/about`)
*Visual Identity Rule: Must use cream background, serif headings, deep green cards, and warm orange CTAs. Strictly adhere to zero-hallucination constraint.*

```
+-----------------------------------------------------------------------------------+
| SECTION 1: HERO BANNER                                                            |
| Eyebrow: KANNIMAR AGRO PROCESSING                                                 |
| Title: Rooted in Agricultural Integrity, Engineered for Global Purity             |
| Subtitle: Connecting fertile farmlands directly with modern hygienic processing. |
+-----------------------------------------------------------------------------------+
| SECTION 2: COMPANY INTRODUCTION                                                   |
| 2-Column Layout: Authentic Agro Processing Story + Natural Produce Imagery        |
| Preserving pure aroma, taste, and nutrition through modern dehydration tech.      |
+-----------------------------------------------------------------------------------+
| SECTION 3: OUR MISSION & VISION                                                   |
| Card 1 (Mission): Clean label ingredients, zero post-harvest waste.               |
| Card 2 (Vision): The preferred B2B dehydrated agro ingredient provider.           |
+-----------------------------------------------------------------------------------+
| SECTION 4: FARM-TO-FACTORY JOURNEY (4-Step Visual Timeline)                       |
| [1. Harvest Gate] -> [2. Controlled Transit] -> [3. Precision Drying] -> [4. Pack]|
+-----------------------------------------------------------------------------------+
| SECTION 5: OUR PRODUCT EXPERTISE                                                  |
| 4 Capability Cards: Dehydrated Vegetables, Fruit Powders, Herbs, Custom Blends    |
+-----------------------------------------------------------------------------------+
| SECTION 6: SOURCING AND PROCESSING                                                |
| Sustainable farmer partnerships, ethical field compensation, zero chemical agents |
+-----------------------------------------------------------------------------------+
| SECTION 7: WHY CHOOSE KANNIMAR (4 Value Pillars)                                  |
| [Purity & Aroma]  [Moisture Stability]  [Clean Label]  [Year-Round Supply]        |
+-----------------------------------------------------------------------------------+
| SECTION 8: BUSINESS ENQUIRY CTA BANNER                                            |
| Dark green surface, warm orange CTA: "Request Product Samples" | "Speak with Sales"|
+-----------------------------------------------------------------------------------+
```

#### Copy Outline & Structural Elements:
1. **Hero Banner**:
   - Deep forest green subtle overlay or warm cream hero with bold serif headline.
   - Breadcrumb: `Home > About Us`.
2. **Company Introduction**:
   - Focuses strictly on agricultural craftsmanship, handling onions, garlic, ginger, leafy herbs, and fruits.
   - *NO invented founding dates or fabricated capacity numbers.*
3. **Mission & Vision**:
   - Balanced two-card grid with soft `#FFFFFF` rounded cards, `16px` border-radius, warm border `#E8E2D5`.
4. **Farm-to-Factory Journey**:
   - Horizontal numbered step flow on desktop, stacked vertical flow on mobile.
   - Step icons: Sprout, Truck, Thermometer/Drying Chamber, Sealed Box.
5. **Product Expertise**:
   - Showcase cards highlighting granulations, flakes, and micro-powders.
6. **Sourcing and Processing**:
   - Highlighting direct farmer procurement, traceability, and batch segregation.
7. **Why Choose Kannimar**:
   - 4 feature cards with green tint icon containers (`#E6EDE8`), dark green icons, and concise descriptive text.
8. **Business Enquiry CTA**:
   - High-contrast banner with dual buttons: Orange Primary Button (`/request-sample`) + White Outline Button (`/contact`).

---

### 3.2 Quality & Certifications Page (`/quality`)
*Visual Identity Rule: Must present a technical, hygienic, and credible layout. Every single certification badge must display the unverified development label.*

```
+-----------------------------------------------------------------------------------+
| SECTION 1: QUALITY COMMITMENT HERO                                                |
| Title: Uncompromising Quality Standards From Seed to Shipment                    |
| Subtitle: Scientific drying protocols, continuous moisture checks & zero shortcuts|
+-----------------------------------------------------------------------------------+
| SECTION 2: RAW MATERIAL SELECTION                                                 |
| Farm-gate intake standards, physical grading, maturity screening, rejection rules|
+-----------------------------------------------------------------------------------+
| SECTION 3: CLEANING AND PROCESSING                                                |
| Multi-stage bubble wash, desiltation, chlorination/ozonation, mechanical peel     |
+-----------------------------------------------------------------------------------+
| SECTION 4: DEHYDRATION & SPRAY DRYING                                             |
| Convective low-heat drying, volatile oil preservation, micro-spray chambers       |
+-----------------------------------------------------------------------------------+
| SECTION 5: QUALITY CONTROL & LAB TESTING                                          |
| Karl Fischer moisture, mesh distribution, ash %, microbial plate counts           |
+-----------------------------------------------------------------------------------+
| SECTION 6: HYGIENIC PACKAGING                                                     |
| Poly-lined moisture barrier sacks, corrugated master boxes, nitrogen flushing     |
+-----------------------------------------------------------------------------------+
| SECTION 7: CERTIFICATIONS & AUDIT COMPLIANCE                                      |
| Grid of Badges: FSSAI, ISO 22000, HACCP, Halal, Kosher, APEDA, Organic           |
| ALL BADGES DISPLAY: [Unverified - Development Data]                               |
+-----------------------------------------------------------------------------------+
| SECTION 8: QUALITY ENQUIRY CTA                                                    |
| "Request Technical Data Sheets (TDS) or Batch COAs"                               |
+-----------------------------------------------------------------------------------+
```

#### Detailed Section Breakdown:
- **Section 1: Quality Commitment Hero**: Sets the enterprise standard for food safety, microbiological control, and trace purity.
- **Section 2: Raw Material Selection**: Visual diagram of farm-gate grading criteria.
- **Section 3: Cleaning & Processing**: Describes multi-stage sanitation prior to cutting.
- **Section 4: Dehydration & Spray Drying**: Explains low-temperature dehydration mechanics that prevent browning and nutrient loss.
- **Section 5: Quality Control**: Technical parameter table showing standard inspection points (Moisture, Sieve mesh, Bulk density, Coliforms, Salmonella).
- **Section 6: Hygienic Packaging**: Packaging engineering details that prevent moisture uptake in transit.
- **Section 7: Certifications**:
  - Grid of 6 certification cards.
  - **Badge Requirement**: Every card renders an Amber/Orange Pill Badge:
    ```html
    <span class="badge badge-unverified">
      <AlertTriangle size="12" /> Unverified — Development Data
    </span>
    ```
  - Sub-caption on each card: *"Official compliance certificates and laboratory test reports are provided directly to commercial clients upon formal engagement."*
- **Section 8: Quality Enquiry CTA**: Conversion trigger enabling QA and R&D managers to request COAs and audit checklists.

---

### 3.3 Reusable Product Details Page Template (`/products/:slug`)

The Product Details template is engineered for high-utility B2B evaluation. It consists of the following modular layout blocks:

```
+-----------------------------------------------------------------------------------+
| BREADCRUMB: Home > Products > Dehydrated Vegetables > Dehydrated White Onion Powder|
+-----------------------------------------------------------------------------------+
| [ MAIN PRODUCT SHOWCASE (2 Columns) ]                                             |
|                                         |                                         |
| Left Column: High-Res Gallery           | Right Column: Product Meta & Purchase   |
| - Primary Showcase Image (4:3 aspect)   | - Category Badge: Dehydrated Vegetables |
| - Macro Texture Thumbnails              | - Product Title: Dehydrated White Onion |
| - Botanical Name Tag (Allium cepa)      | - SKU / Item Code: KAP-VEG-0101         |
| - Pure 100% Agro Processing Tag         | - Short Sensory Description             |
|                                         | - Key Benefits List (4 bullets)         |
|                                         | - Commercial Pack Sizes (if confirmed)  |
|                                         | - [REQUEST SAMPLE BUTTON (Orange)]      |
|                                         | - [ENQUIRE ON WHATSAPP BUTTON (Green)]  |
+-----------------------------------------------------------------------------------+
| TABBED / EXPANDED SPECIFICATION DETAILS                                           |
| 1. Full Description & Processing Method                                           |
| 2. Industrial & Culinary Applications Grid                                        |
| 3. Technical Parameters Table (Moisture, Ash, Mesh Size, Shelf Life)              |
| 4. Storage & Handling Guidelines                                                  |
+-----------------------------------------------------------------------------------+
| RELATED PRODUCTS RECOMMENDATION CAROUSEL / GRID (3-4 items in same category)      |
+-----------------------------------------------------------------------------------+
```

#### Component Specifics:
1. **Interactive Sample Request Trigger**:
   - Orange Primary Button: Navigates to `/request-sample?product=[slug]` where the sample request form automatically selects this item.
2. **WhatsApp Direct Enquiry Trigger**:
   - Deep link opening WhatsApp Web or Mobile:
     `https://wa.me/919999999999?text=Hello%20Kannimar%20Agro%20Processing,%20I%20am%20enquiring%20about%20[Product%20Name]%20(SKU:%20[SKU]).%20Please%20share%20wholesale%20rates%20and%20specifications.`
3. **Packaging Notice**:
   - Displays confirmed packaging formats (e.g. 10kg poly-bag, 25kg kraft sack).
   - If bespoke packaging is requested, displays a callout: *"Custom barrier bags and private-label master cartons available upon agreement."*

---

## 4. Responsive Layout & Breakpoint Specifications

- **Mobile Viewport (`<640px`)**:
  - Single-column stacked cards.
  - Full-width touch-friendly buttons (`min-height: 48px`).
  - Hamburger button expands accessible full-screen sliding drawer.
  - Sticky bottom conversion bar for Product Details page (Instant "Request Sample" & "WhatsApp").
- **Tablet Viewport (`640px - 1024px`)**:
  - 2-column grid for products and feature cards.
  - Side padding `24px`.
  - Compressed horizontal navigation or compact menu.
- **Desktop Viewport (`>1024px`)**:
  - Full horizontal green navigation with active indicator bar.
  - 3 to 4 column product catalogue grid.
  - Generous max-width container (`max-width: 1240px`, centered).

---

## 5. WCAG 2.1 AA Accessibility Standards

1. **Color Contrast Verification**:
   - Text `#1F2421` on Cream `#FBF9F4` = **12.6:1** (Passes AAA).
   - Text `#FFFFFF` on Brand Green `#163323` = **11.4:1** (Passes AAA).
   - Text `#FFFFFF` on Accent Orange `#E06B2D` = **3.4:1** (For large buttons >= 18px / bold, meets WCAG AA 3:1). For normal text on orange, use dark text `#1F2421` or deep orange `#C44F14` where higher contrast is required.
2. **Accessible Form Practices**:
   - Every input has an explicit `<label for="...">`.
   - Error messages are associated with inputs via `aria-describedby` and `aria-invalid="true"`.
   - Focus states feature high-contrast visible rings: `outline: 2px solid var(--color-cta-orange-500); outline-offset: 2px;`.
3. **Semantic Landmarks & ARIA**:
   - Single `<h1>` per page.
   - Navigation landmarks `<header role="banner">`, `<nav aria-label="Main Navigation">`, `<main id="main-content">`, `<footer role="contentinfo">`.
   - Skip to content link: `<a href="#main-content" class="skip-to-content">Skip to main content</a>`.
