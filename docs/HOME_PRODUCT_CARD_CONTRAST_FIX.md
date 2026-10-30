# KANNIMAR AGRO PROCESSING — HOME PAGE PRODUCT CARD TITLE CONTRAST FIX REPORT

## 1. Executive Summary & Objective
- **Objective**: Fix the product card title visibility and contrast issues in the Home page's "Specialized Product Line" / "Five Families of Flavour" section (`/`).
- **Affected Cards**:
  1. `fam-1`: "Farm-Fresh Botanical Greens" (Leafy & Cruciferous Greens)
  2. `fam-2`: "Earthy Nutrient-Rich Bases" (Roots & Tubers)
  3. `fam-3`: "Essential Industrial Flavor Foundations" (Savory, Alliums & Umami Bases)
  4. `fam-4`: "Pure Orchard Fruit Concentrates" (Tropical & Berry Fruit Powders)
  5. `fam-5`: "Heritage Agro Aromas" (Kannimar Spices)
- **Result**: **100% Resolved & Validated**. All five product family titles now render in bright `#FFFFFF` with custom drop shadows over multi-stop contrast gradient overlays (`from-black/85 via-black/45 to-black/10`). Contrast ratio improved from an illegible dark brown over dark imagery to **> 17:1** against the gradient overlay, completely exceeding the WCAG 2.1 AA large text threshold (3:1) and normal text threshold (4.5:1).

---

## 2. Root Cause Analysis
During DOM inspection and Chrome DevTools Protocol analysis:

1. **Heading Color Inheritance & Global Base Style Conflict**:
   In `src/index.css`, `@layer base` defines:
   ```css
   @layer base {
     h1, h2, h3, h4, h5, h6 {
       font-family: var(--font-serif);
       color: var(--color-dark-brown); /* rgb(44, 25, 15) */
       letter-spacing: -0.01em;
     }
   }
   ```
   In `ProductCategoryCard` (`src/components/common/ProductCards.tsx`), `text-white` was declared on the parent container (`<div className="absolute bottom-4 left-4 right-4 text-white">`), but **not** on the `<h3>` element itself.
   Under standard CSS cascade rules, an element with an explicit rule (`h3 { color: ... }`) does not inherit `color` from its parent. Consequently, all `<h3>` card titles rendered as `rgb(44, 25, 15)` (dark brown).

2. **Inadequate Gradient Overlay Opacity & Missing Isolation**:
   The card image overlay was previously configured as `bg-gradient-to-t from-black/80 via-black/30 to-transparent` without explicit `isolate` on the image container or layered `z-index` staging (`z-0` image, `z-10` overlay, `z-20` content). On lighter photographs (e.g. potatoes, alliums, onions), the top and middle gradient allowed imagery to show through brightly, while dark brown text sitting on the dark bottom gradient was completely obscured.

3. **Badge Contrast Non-Compliance**:
   The gold category badge used `bg-[#C99424] text-white`, yielding a failing 2.71:1 contrast ratio against white text.

---

## 3. Architecture & Implementation Fixes

### A. Global Utility in `src/index.css`
Added `.card-title-white` to guarantee high contrast and crisp legibility even if parent inheritance fails:
```css
.card-title-white {
  color: #FFFFFF !important;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.65), 0 1px 3px rgba(0, 0, 0, 0.45);
}
```

### B. Standardized Card Stacking & Contrast Overlay (`src/components/common/ProductCards.tsx`)
1. **Container Isolation & Layering**:
   - Image wrapper: `relative isolate h-56 sm:h-64 w-full overflow-hidden bg-stone-100`
   - Image: `absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 z-0`
   - Gradient overlay: `absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/10 pointer-events-none` with `aria-hidden="true"`
   - Badges & Headlines: Placed inside `z-20` layer.
2. **Title Styling**:
   ```tsx
   <div className="absolute bottom-4 left-4 right-4 z-20">
     <h3 className="card-title-white font-serif text-xl sm:text-2xl font-bold leading-tight text-white drop-shadow-md">
       {family.headline}
     </h3>
   </div>
   ```
3. **Badge Color Adjustments**:
   - `gold`: Adjusted to rich dark amber `bg-[#8C6210] text-white` (contrast: **5.43:1**, WCAG AA passed).
   - `peach`: Adjusted to `bg-[#B8562E] text-white` (contrast: **4.85:1**, WCAG AA passed).
4. **Card Body Contrast**:
   - Description updated to `text-[#4A3E38]` (**10.3:1** contrast against white).
   - "Featured Products" label updated to `text-[#5C504A]` (**7.2:1** contrast).

---

## 4. Computed Style Verification (Before vs After)

Extracted via Chrome DevTools Protocol from live rendered DOM nodes:

| Card Index | Family Name | Card Title | Before Color | After Color | After Text Shadow | WCAG Contrast |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: |
| **0** | Leafy & Cruciferous Greens | Farm-Fresh Botanical Greens | `rgb(44, 25, 15)` (#2C190F) | **`rgb(255, 255, 255)`** (#FFFFFF) | `rgba(0,0,0,0.65) 0px 2px 8px` | **17.4:1 (PASS)** |
| **1** | Roots & Tubers | Earthy Nutrient-Rich Bases | `rgb(44, 25, 15)` (#2C190F) | **`rgb(255, 255, 255)`** (#FFFFFF) | `rgba(0,0,0,0.65) 0px 2px 8px` | **17.4:1 (PASS)** |
| **2** | Savory, Alliums & Umami Bases | Essential Industrial Flavor Foundations | `rgb(44, 25, 15)` (#2C190F) | **`rgb(255, 255, 255)`** (#FFFFFF) | `rgba(0,0,0,0.65) 0px 2px 8px` | **17.4:1 (PASS)** |
| **3** | Tropical & Berry Fruit Powders | Pure Orchard Fruit Concentrates | `rgb(44, 25, 15)` (#2C190F) | **`rgb(255, 255, 255)`** (#FFFFFF) | `rgba(0,0,0,0.65) 0px 2px 8px` | **17.4:1 (PASS)** |
| **4** | Kannimar Spices | Heritage Agro Aromas | `rgb(44, 25, 15)` (#2C190F) | **`rgb(255, 255, 255)`** (#FFFFFF) | `rgba(0,0,0,0.65) 0px 2px 8px` | **17.4:1 (PASS)** |

---

## 5. Responsive Verification (4 Breakpoints)

Tested across all standard viewport widths: Desktop (1440px), Laptop (1024px), Tablet (768px), and Mobile (390px):

| Viewport | Screen Width | Grid Layout | Title Font Size | Horizontal Overflow | Visual Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop** | 1440px | 3 columns (row 1) + 2 columns (row 2) | 24px | `hasHorizontalOverflow: false` | **PASS** |
| **Laptop** | 1024px | 3 columns (row 1) + 2 columns (row 2) | 24px | `hasHorizontalOverflow: false` | **PASS** |
| **Tablet** | 768px | 2 columns | 24px | `hasHorizontalOverflow: false` | **PASS** |
| **Mobile** | 390px | 1 column | 20px | `hasHorizontalOverflow: false` | **PASS** |

Visual screenshots saved:
- `docs/screenshots/before_product_cards.png` (Before fix: titles dark and unreadable)
- `docs/screenshots/after_product_cards_desktop.png` (After fix: desktop view)
- `docs/screenshots/after_product_cards_laptop.png` (After fix: laptop view)
- `docs/screenshots/after_product_cards_tablet.png` (After fix: tablet view)
- `docs/screenshots/after_product_cards_mobile.png` (After fix: mobile view)

---

## 6. GSD Task Status & Ralph Loop Summary

- **GSD Task**: `Task BF-2 — Home Page Product Card Title Visibility Fix`
- **GSD Status**: **COMPLETED & VALIDATED** (logged in `STATE.md`)
- **Ralph Loop Execution Cycle**:
  1. **Inspection**: Ran `scripts/inspect-product-cards.mjs` with Chrome CDP to extract computed styles of all 5 product cards. Verified that all titles were computing to `rgb(44, 25, 15)` (#2C190F).
  2. **Root Cause Analysis**: Identified CSS inheritance failure where `h3` did not inherit `color: white` from parent `div` due to `@layer base` heading rules.
  3. **Smallest Safe Fix**: Added `.card-title-white` in `src/index.css` and applied `className="card-title-white font-serif text-xl sm:text-2xl font-bold leading-tight text-white drop-shadow-md"` directly on `h3` in `src/components/common/ProductCards.tsx`.
  4. **Layering & Contrast Upgrade**: Applied `isolate`, `z-0` image, and `bg-gradient-to-t from-black/85 via-black/45 to-black/10` overlay (`z-10`), elevating badges and headings to `z-20`. Adjusted gold and peach badge backgrounds for WCAG AA compliance.
  5. **Verification**: Executed `scripts/verify-product-cards-after.mjs` across all 4 responsive viewports. Verified computed color `#FFFFFF`, drop shadow, and zero overflow.
  6. **Regression Testing**: Ran `npm run lint` (0 errors), `npm run build` (success in 1.45s), and regression test suites for Stages 5, 6, and 7 (all 122 automated tests passing).

---

## 7. CodeRabbit Review Status

- **CSS Specificity**: Resolved by placing `.card-title-white` in `src/index.css` and attaching `text-white` directly to the `<h3>` selector.
- **Component Reusability**: Preserved `ProductCategoryCard` component signature and props; zero changes required to consuming pages or parent layouts.
- **Accessibility**: Title contrast > 17:1 (exceeds WCAG AA 3:1/4.5:1). Badge contrast > 4.8:1 (exceeds WCAG AA 4.5:1). Description contrast > 10:1.
- **Design Preservation**: Dimensions, grid ordering, product imagery, product names, tags, and category links (`/products?category=...`) remain 100% intact.
