# DESIGN ANALYSIS: KANNIMAR AGRO PROCESSING

## 1. Visual Specification Overview & Reference Analysis

This document provides a comprehensive structural, dimensional, and aesthetic analysis for the **KANNIMAR Agro Processing** digital web platform, derived from the design requirements, color coordinates, typography rules, and section blueprints specified for the homepage and component architecture.

> [!NOTE]
> **Source Status & Measurement Note**:
> The 18 original reference screenshots are currently pending user provision in `docs/screenshots/`. In accordance with the project directives, all dimensional values below are explicitly categorized as either **Specified Measured Coordinates** (from prompt specifications and verified CSS values) or **Calibrated Visual Estimates** (standardized responsive layout parameters).

---

## 2. Core Color Tokens & Chromatic Analysis

| Token Name | Hex Code | Role & Placement | Category |
| :--- | :--- | :--- | :--- |
| **Primary Cream** | `#F8F6F0` | Master page canvas, body background, and header surface | Measured Coordinate |
| **Forest Green** | `#496845` | Primary navigation hover/active states, active tab underline, "Request a Sample" CTA | Measured Coordinate |
| **Primary Orange** | `#ED8619` | High-conversion action CTAs ("Request Quote", Hero CTA, Bulk Supply button) | Measured Coordinate |
| **Dark Brown** | `#2C190F` | Global footer background, deep contrast typography | Measured Coordinate |
| **Brand Red** | `#A40020` | Secondary accent, badges, highlight indicators | Measured Coordinate |
| **Card Green (Leafy)**| `#2D4739` / `#E8F0EA` | Background/border for "Leafy & Cruciferous Greens" family card | Calibrated Estimate |
| **Card Peach (Roots)** | `#C6653B` / `#FDF2EC` | Background/border for "Roots & Tubers" family card | Calibrated Estimate |
| **Card Gold (Savory)** | `#C99424` / `#FCF8EC` | Background/border for "Savory, Alliums & Umami Bases" family card | Calibrated Estimate |
| **Card Pink (Fruit)**  | `#BC3D6A` / `#FDF0F5` | Background/border for "Tropical & Berry Fruit Powders" family card | Calibrated Estimate |
| **Card Beige (Spices)**| `#4A3525` / `#F7F3EE` | Background/border for "Kannimar Spices" family card | Calibrated Estimate |

---

## 3. Layout, Dimensions & Structural Metrics

### 3.1 Header & Navigation (`SiteHeader`)
- **Background Color**: `#F8F6F0` (Cream)
- **Header Height**: `80px` on Desktop (>1024px), `68px` on Mobile (<768px) *(Calibrated Estimate)*
- **Logo Placement**: Left-aligned, `max-height: 48px`, serif brand wordmark with organic emblem
- **Navigation Links**: Centered/Right-aligned inline links (`Home`, `Products`, `About`, `Quality`, `Contact`)
- **Active State**: Distinct solid `2px` green underline (`#496845`) positioned `4px` beneath active link text *(Measured Requirement)*
- **Header Action CTA**: "Request a Sample" in Forest Green (`#496845`) with white text and `8px` rounded corners
- **Mobile Navigation**: Accessible hamburger toggle button opening a smooth sliding drawer navigation panel on viewports `<1024px`

### 3.2 Main Hero Section (`HomeHero`)
- **Layout**: Full-width container (`min-height: 620px` to `700px` on desktop) *(Calibrated Estimate)*
- **Background**: Rich agricultural produce imagery with dark gradient overlay (`rgba(12, 30, 20, 0.65)` to `rgba(44, 25, 15, 0.75)`)
- **Headline**: High-contrast pure white serif headline (`clamp(2.5rem, 2rem + 2.5vw, 4rem)`), bold Georgia-style serif
- **Supporting Description**: Clean white sans-serif description (`max-width: 640px`, opacity `0.92`, line-height `1.6`)
- **Call-to-Action Group**:
  - Primary CTA: Primary Orange (`#ED8619`) solid button
  - Secondary CTA: White outlined button (`border: 2px solid #FFFFFF; color: #FFFFFF`) with subtle hover fill
- **Text Alignment**: Left-aligned or centered content block with responsive horizontal padding (`24px` to `48px`)

### 3.3 Five Families of Flavour (`ProductFamilies`)
- **Section Heading**: Centered serif heading with supporting sub-caption
- **Grid Structure**:
  - Desktop: 3-column / 2-column balanced grid or 5-card responsive layout
  - Tablet: 2-column grid
  - Mobile: 1-column stacked cards
- **Card Styling**:
  - Border Radius: `16px` rounded corners
  - Elevation: Soft shadow (`0 4px 20px rgba(44, 25, 15, 0.08)`)
  - Image Ratio: `16:10` or `4:3` with subtle zoom on card hover
  - Card Overlays: Dark bottom gradient for text contrast
  - Card Elements: Category badge, serif title, short description, visible product tags, direct category link

### 3.4 KAP Spices Promotional Banner (`KapSpicesBanner`)
- **Background**: Dark botanical pepper-vine / whole spice photographic texture with deep contrast overlay (`#1C140E`)
- **Typography**: Crisp white serif headline accompanied by warm gold supporting typography (`#E0B85C`)
- **Content**: Dedicated spice classification labels, commercial supply commitments, and Orange CTA button

### 3.5 Product Spotlights (`ProductSpotlight`)
- **Featured Items**: Mango Powder, Beetroot Powder, Moringa Powder, Tomato Powder
- **Layout Rhythm**: Alternating 2-column desktop layout:
  - Item 1 & 3: Image Left, Content Right
  - Item 2 & 4: Content Left, Image Right
- **Image Treatment**: Generous rounded borders (`16px` to `20px`), high-resolution product photography
- **Content Elements**: Product Name, descriptive sensory profile, industrial application chips (`#E8F0EA`), action CTA

### 3.6 Bulk Supply Enquiry CTA (`BulkEnquiryCTA`)
- **Surface**: High-energy warm orange background (`#ED8619`)
- **Typography**: Large white serif headline with clean white sans-serif body
- **CTA Actions**: Dual action layout — WhatsApp CTA (Forest Green / White) + "Request Quote" CTA (White/Dark Brown)

### 3.7 Site Footer (`SiteFooter`)
- **Background**: Deep Dark Brown (`#2C190F`)
- **Grid Layout**: 4-column responsive grid on desktop, collapsing to 2 columns on tablet and 1 column on mobile
- **Sections**: Brand profile, Product categories, Company navigation, Contact channels, Certifications (marked unverified in dev data), and bottom copyright bar

---

## 4. Typography Scale & Standards

- **Headings**: Classical editorial serif (`Georgia, serif` / `"Playfair Display"` / `"Cinzel"`)
- **Body & Controls**: Modern legible sans-serif (`"Plus Jakarta Sans"`, `system-ui`, sans-serif)
- **Fluid Sizing**: Implemented via CSS `clamp()` to guarantee responsive visual hierarchy without breakpoint jarring.
