# VISUAL REQUIREMENTS: KANNIMAR HOMEPAGE & DESIGN SYSTEM

## 1. Homepage Section Order & Exact Structure

```
+-----------------------------------------------------------------------------------+
| SECTION A: HEADER & NAVIGATION                                                    |
| Background: #F8F6F0 (Cream)                                                       |
| Left: KANNIMAR brand logo                                                         |
| Center/Right: Home, Products, About, Quality, Contact (Active has Green Underline)|
| Action: "Request a Sample" CTA Button (Forest Green #496845)                      |
| Mobile: Hamburger button with accessible sliding drawer (<1024px)                 |
+-----------------------------------------------------------------------------------+
| SECTION B: MAIN HERO                                                              |
| Full-width agricultural produce photograph background with dark overlay          |
| Large white serif headline: "Natural Purity, Engineered for Global Taste"         |
| Supporting description: Farm-fresh dehydrated agro ingredients, powders & spices  |
| Primary CTA (Orange #ED8619): "Explore Catalogue"                                 |
| Secondary CTA (White Outlined): "Request Bulk Quote"                              |
+-----------------------------------------------------------------------------------+
| SECTION C: FIVE FAMILIES OF FLAVOUR                                               |
| Centered Serif Heading: "Five Families of Flavour"                                |
| Sub-caption: Comprehensive agro-processing capabilities across five distinct bases|
| 5 Category Cards (Responsive Grid):                                               |
| 1. Leafy & Cruciferous Greens                                                     |
| 2. Roots & Tubers                                                                 |
| 3. Savory, Alliums & Umami Bases                                                  |
| 4. Tropical & Berry Fruit Powders                                                 |
| 5. Kannimar Spices                                                                |
| Each Card: Image, dark gradient overlay, category badge, serif title, description |
+-----------------------------------------------------------------------------------+
| SECTION D: KAP SPICES PROMOTIONAL BANNER                                          |
| Dark botanical / pepper-vine background                                           |
| White serif headline: "KAP Spices: Heritage Aromas, Modern Purity"               |
| Gold supporting typography (#E0B85C)                                              |
| Spice categories & wholesale bulk supply commitment                               |
| Orange CTA: "Discover Pure Spices"                                                |
+-----------------------------------------------------------------------------------+
| SECTION E: PRODUCT SPOTLIGHTS (Alternating 2-Column Grid)                         |
| Featured 1: Mango Powder (Image Left, Content Right)                              |
| Featured 2: Beetroot Powder (Content Left, Image Right)                           |
| Featured 3: Moringa Powder (Image Left, Content Right)                            |
| Featured 4: Tomato Powder (Content Left, Image Right)                             |
| Each Spotlight: High-res image, Product name, description, application chips, CTA |
+-----------------------------------------------------------------------------------+
| SECTION F: BULK SUPPLY ENQUIRY CTA                                                |
| Vibrant Orange surface (#ED8619)                                                  |
| Large white serif headline: "Partner with Kannimar for Commercial Bulk Supply"    |
| Supporting copy: Consistent volumes, laboratory COAs, and customized mesh sizes   |
| Dual CTAs: WhatsApp Direct Button (Green/White) + Request Quote Button            |
+-----------------------------------------------------------------------------------+
| SECTION G: GLOBAL FOOTER                                                          |
| Dark Brown surface (#2C190F)                                                      |
| 4 Columns: Kannimar brand summary, product categories, company navigation, contact|
| Certifications banner: [Unverified - Development Data] badges                     |
| Bottom bar: Copyright & Legal links (Privacy Policy, Terms & Conditions)          |
+-----------------------------------------------------------------------------------+
```

---

## 2. Component Style Standards

1. **Buttons**:
   - `PrimaryButton`: Solid Orange (`#ED8619`), text pure white, `padding: 12px 24px`, `border-radius: 8px`, hover brightness `1.08`.
   - `SecondaryButton`: White outline or dark forest green outline, `border: 2px solid`, `padding: 12px 24px`, `border-radius: 8px`.
   - `WhatsAppButton`: Forest Green / WhatsApp Green (`#25D366`), white typography with official WhatsApp SVG icon.
2. **Cards**:
   - Background off-white or tinted category tone, `border-radius: 16px`, subtle border `#E8E2D5`, soft box shadow `0 4px 20px rgba(44, 25, 15, 0.06)`.
3. **Application Chips**:
   - Soft sage background (`#E8F0EA`), forest green text (`#2D4739`), pill border-radius `9999px`, padding `4px 12px`, text size `0.85rem`.
4. **Active Navigation Underline**:
   - Solid `#496845` bar with `height: 2px`, `bottom: -4px`, transition `all 200ms ease`.

---

## 3. Responsive Breakpoints

- **Desktop (`>= 1024px`)**:
  - Max container width `1280px`, centered with `24px` horizontal padding.
  - Horizontal navigation, 3-column / 2-row category grid, alternating 2-column product spotlights.
- **Tablet (`768px - 1023px`)**:
  - Container padding `20px`.
  - 2-column category grid, stacked or reduced spotlights, accessible hamburger navigation.
- **Mobile (`< 768px`)**:
  - Container padding `16px`.
  - 1-column stacked cards, full-width touch-target buttons (`min-height: 48px`), full-screen sliding drawer.
