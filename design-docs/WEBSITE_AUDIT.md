# Mashi Marketing — Live Website Audit Report

**Website Audited:** [https://mashimarketing.com/](https://mashimarketing.com/)  
**Audit Date:** December 23, 2026  
**Scope:** Full live UI/UX, brand identity, content architecture, bilingual (AR/EN), and desktop/mobile layout audit (design-only; no backend or source code access).

---

## 1. Executive Summary & Business Context

**Mashi Real Estate Marketing (شركة ماشي للتسويق العقاري)** is a Saudi real estate operating and marketing platform specializing in **managed, fully furnished residential apartments** across Riyadh (monthly, semi-annual, and annual Ejar-documented leases).

- **Verified Portfolio Scale (via live site & XML sitemaps):**
  - **190 residential units** across **11 managed residential buildings/complexes**
  - **7 Riyadh districts:** Al Olaya (90 units), Al Aqeeq (20), Al Narjis (20), Al Malaz – Jarir (20), Al Arid (17), West Al Uraija (14), Al Munsiyah (9)
  - **502 editorial blog articles:** 251 Arabic articles (`/blog/*`) + 251 English articles (`/en/blog/*`)
- **Detected Platform Stack:** Laravel 13.9.0 / PHP 8.4.27 + Inertia.js SPA + Tailwind CSS + Lucide Icons.
- **Core Redesign Opportunity:** Mashi already possesses an appealing luxury-hospitality color seed (`#C8A96B` Champagne Gold, `#1A1A1A` Deep Charcoal, `#F8F8F6` Warm Alabaster) and substantial Riyadh-specific editorial authority. However, the live execution undermines its premium positioning through severe hero text-contrast collisions, broken bilingual switching, mislabeled/duplicate CTAs, unformatted building descriptions, empty legal/support pages, wasted above-the-fold space on listings, and visual fragmentation between generic UI cards and architectural storytelling.

---

## 2. Current Brand Identity & Visual System

### 2.1 Color Palette (Verified from Computed Styles & CSS Tokens)

| Role | Token / Usage | Hex | RGB / RGBA | Assessment |
|---|---|---|---|---|
| **Primary Brand** | Champagne / Architectural Gold (`primary`) | `#C8A96B` | `rgb(200, 169, 107)` | **Preserve.** Distinctive luxury Saudi real estate signature. Needs deeper contrast pairing on light surfaces for WCAG AA text legibility. |
| **Primary Hover** | Burnished Gold (`primary-hover`) | `#B3965D` | `rgb(179, 150, 93)` | **Preserve & refine.** |
| **Primary Ink / Dark** | Deep Charcoal (`secondary` / `on-surface`) | `#1A1A1A` | `rgb(26, 26, 26)` | **Preserve.** Strong editorial anchor; can be enriched with warm obsidian tones (`#141311`). |
| **Page Background** | Warm Alabaster (`background`) | `#F8F8F6` | `rgb(248, 248, 246)` | **Preserve.** Refined gallery/editorial canvas. |
| **Elevated Surface** | Pure White (`surface`) | `#FFFFFF` | `rgb(255, 255, 255)` | Keep selectively for crisp editorial framing rather than repetitive floating cards. |
| **Muted Surface** | Warm Stone (`surface-dim`) | `#F3F2EE` | `rgb(243, 242, 238)` | Useful for tonal section rhythm. |
| **Warm Sand Accent** | Custom beige | `#EADECE` | `rgb(234, 222, 206)` | Strong architectural limestone warmth. |
| **Muted Body Text** | Neutral Slate (`on-surface-variant`) | `#5C5C5C` | `rgb(92, 92, 92)` | Good on light canvas; fails badly over hero photography. |
| **Hairline Border** | Light Neutral (`outline`) | `#EBEBEB` | `rgb(235, 235, 235)` | Slightly cool against `#F8F8F6`; warmer stone hairlines will feel more architectural. |
| **Availability Status** | Available (`متاحة`) / Rented (`مشغولة`) | `#16A34A` / `#EF4444` | — | Loud SaaS green/red badges clash with luxury tone; should be refined into muted architectural sage/terracotta pills. |

### 2.2 Logo & Brand Assets

- **Primary Logo Asset:** `https://mashimarketing.com/storage/settings/CIMjPdkn7AsDqUxkkhKu8qKDLas5UWl7pm7T3xNR.png`
  - Architectural roofline emblem + `"ماشي للتسويق العقاري"` + tagline `"نسوّق . نطور . نحقق قيمة"`.
  - **Issues Identified:**
    1. Only a single dark-charcoal version exists — becomes invisible over dark hero photography (especially on mobile).
    2. Served at `6851 × 5738` px natural resolution for a `48–80px` UI logo (severe bandwidth/LCP overhead).
    3. English brand name spelling is inconsistent across the site (`Mashi` vs `Mashy` in blog header `MASHY JOURNAL`, `<title>`, and settings).
- **Favicon:** `https://mashimarketing.com/storage/settings/UhpGisJNXtx5oW1kT52yzDEpFHvQkaEgEfAbZQRH.png`
- **Currency Symbol:** `https://mashimarketing.com/images/riyal.jpg` (Saudi Riyal official emblem served as a `980×980` JPG).

### 2.3 Typography Audit

- **Loaded Fonts:** `Cairo` (weights 300–900) + `Plus Jakarta Sans` (weights 300–800).
- **Current Stack:** `"Plus Jakarta Sans", Cairo, ui-sans-serif, system-ui, sans-serif` used identically for both body and display headings.
- **Critique:** Using the same geometric sans for both display headlines and dense UI copy makes the site feel utilitarian rather than editorial luxury. Introducing a refined editorial serif for English display (`Cormorant Garamond` / `Playfair Display`) paired with a crisp architectural Arabic display/editorial voice (`IBM Plex Sans Arabic` / `Tajawal` / `Amiri` or `Cairo` refined weights) will immediately elevate visual distinction while maintaining spotless Arabic readability.

---

## 3. UX, Visual & Structural Findings (Prioritized)

### Critical Issues (Must Resolve in Redesign)
1. **Hero Legibility & Contrast Failure (Desktop & Mobile):**
   - Transparent header places white navigation text over bright sky/facade photography.
   - 96px dark charcoal `<h1>` and grey subtitle sit directly over busy architectural details with no dark gradient scrim or editorial framing.
   - On mobile (`390×844`), carousel prev/next arrows collide with the top corners of the search card, and the floating `-mt-16` stats strip collides with the bottom of the `"بحث"` search button.
2. **Incomplete & Broken Bilingual Experience (AR/EN):**
   - Switching to English via the header toggle leaves Hero slides, About Mashi copy, Stats labels (`منزل متاح`, `صفقة ناجحة`), Buildings eyebrow (`المجمعات`), Testimonials, neighborhood names, and footer links (`العقارات`, `المدونة`, `خريطة الموقع`) in Arabic.
   - Navigating directly to `/en/blog` while `localStorage.locale === 'ar'` leaves `<html dir="rtl">`, rendering English prose right-to-left.
   - `/en` returns `404 Not Found`.
3. **Mislabeled & Duplicated Primary CTA:**
   - The gold pill button in the header (`تسجيل الدخول` / `Login`) actually links to `/register`.
   - In the mobile navigation drawer, **two stacked full-width buttons both read `تسجيل الدخول`** (one to `/login`, one to `/register`).
4. **Severe Above-the-Fold Dead Space on `/properties-list`:**
   - On both desktop and mobile, an oversized page header and bulky filter container occupy the entire first viewport, showing zero buildings or properties until scrolling.
5. **Broken Navigation & Placeholder Content:**
   - Footer WhatsApp (`href="WhatsApp"` → `/WhatsApp`) and TikTok (`href="Tuktuk"` → `/Tuktuk`, misspelled) return **HTTP 404**.
   - Social links point to generic root domains (`instagram.com/`, `facebook.com/`, `x.com/`).
   - 5 of 7 `/p/*` informational pages (`terms`, `faqs`, `jobs`, `resources`, `help`) display only `"المحتوى غير متوفر حالياً."`.
   - Footer links `"سياسة الخصوصية"` (Privacy Policy) and `"شروط الخدمة"` (Terms of Service) both point to the empty `/p/terms`, and `"شروط الخدمة"` is duplicated across two columns.
6. **Backend Data Hygiene Note (For Implementation Handoff):**
   - On rented unit detail pages, Inertia's public JSON payload exposes active tenant PII (`tenant_name`, `tenant_phone`, `rented_from`, `rented_until`). **Must be stripped by backend developers before production release.** (Never displayed or reproduced in this design prototype.)

### High-Impact UX & Editorial Improvements
7. **Discovery & Search Gaps:**
   - Hero and listing neighborhood dropdowns only list `"الرياض"` (the city) instead of the **7 actual Riyadh districts** (`العليا`, `العقيق`, `النرجس`, `الملز - حي جرير`, `العارض`, `العريجاء الغربي`, `المونسيه`) even though `?district_id=` filtering already exists.
   - Listing filter includes `"للبيع"` (For Sale) despite Mashi exclusively offering rentals.
   - Homepage featured grid highlights 6 units from a single building (`العليا 1`), 4 of which are currently rented (`مشغولة`).
8. **Property Detail Conversion Gaps:**
   - Missing direct **WhatsApp inquiry CTA**, **Book a Viewing** modal/drawer, structured **Amenities grid** (currently buried inside unformatted text), **breadcrumbs**, and **Available Alternative Units** when viewing a rented (`مشغولة`) apartment.
   - Portrait `900×1600` property images are awkwardly cropped inside landscape gallery frames.
   - Prices display raw `.00` decimals (`3000.00`) and studios show `0 غرف / 0 حمام`.
9. **Building Cards & Editorial Hierarchy:**
   - Section 2 (`عقاراتنا المميزة`) and Section 6 (`عقاراتنا المميزة`) share the exact same heading despite Section 6 showcasing **Residential Complexes / Buildings (`المجمعات`)**.
   - Building cards dump long unformatted multi-paragraph markdown strings (`* ✈️ ...`) directly into grid tiles.
10. **Blog & Information Pages:**
    - Blog listing lacks a search input; pagination buttons show untranslated English (`« Previous`, `Next »`) on the Arabic blog.
    - `/p/story` lacks an `<h1>` and repeats the homepage paragraph verbatim; `/p/team` contains only a short Vision paragraph (with a typo `و ادرة`) and zero team profiles.
    - Homepage consultation form collects only Name + Email (omitting Phone/WhatsApp, the primary communication channel in Saudi real estate).

---

## 4. Desktop vs. Mobile Layout Assessment

| Viewport | Verified Behavior | Key Redesign Requirement |
|---|---|---|
| **Desktop (`1440px`)** | Wide `max-w-7xl` grids, fixed transparent header, full-bleed hero carousel, 3-col property grid, 2-col buildings, 4-col footer. Visual monotony from repetitive rounded white cards on `#F8F8F6`. | Introduce asymmetric editorial spreads, architectural dark/light tonal contrast bands, disciplined hairline rules, sticky refined header with smart contrast transition, and immediate above-the-fold property discovery. |
| **Mobile (`390×844`)** | Zero horizontal overflow (`390px`), single-column stacking, `96px` header with dark logo + hamburger only. Hero arrow/search/stats collisions; empty first fold on `/properties-list`; duplicate `"تسجيل الدخول"` buttons in drawer. | Adaptive high-contrast mobile bar (inverted logo + compact language switch + drawer), zero overlapping hero widgets, sticky quick-filter bar on listings with immediate property visibility, and bottom sticky call/WhatsApp bar on Property Detail pages. |

---

## 5. Technical Constraints & Unverified Areas

- **Disallowed / Auth-Gated Routes (`NOT VERIFIED`):** Per `/robots.txt`, `/dashboard`, `/profile`, `/admin/*`, `/notifications/*`, and `/password/*` require authentication or are private administrative routes and were not inspected.
- **Broken Live Links (`404 Not Found`):** `/WhatsApp`, `/Tuktuk`, `/en`, `/sitemap_index.xml`.
- **Empty Live Pages (Verified HTTP 200, Empty Body):** `/p/terms`, `/p/faqs`, `/p/jobs`, `/p/resources`, `/p/help` currently return `"المحتوى غير متوفر حالياً."`. In the redesign concept, these pages are designed with clean, structured editorial templates clearly labeled as **Concept Layout / Pending Client Copy** so developers and Mashi leadership can approve their architecture without fabricating false legal policies or fake job openings.
