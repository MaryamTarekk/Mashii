# Mashi Marketing — Design System Specification

**Visual Direction:** Bold Luxury × Editorial Real Estate  
**Languages:** Arabic (`dir="rtl"`) & English (`dir="ltr"`)

---

## 1. Color Architecture

### 1.1 Brand & Accent Tokens (Preserving Mashi's Original Gold)
| Token | Hex | Usage |
|---|---|---|
| `--gold-primary` | `#C8A96B` | **Original Mashi Primary.** Primary dark-surface CTA fills, active rules, architectural accents, brand mark highlights. |
| `--gold-hover` | `#B3965D` | **Original Mashi Hover.** Interactive gold button hover state. |
| `--gold-deep` | `#967943` | Accessible gold eyebrows, metadata labels, and text links on `#F8F8F6` / `#FFFFFF` (WCAG AA compliant). |
| `--gold-pale` | `#E5D3AE` | Champagne gold text/eyebrows on `#111110` Obsidian backgrounds. |
| `--gold-tint` | `rgba(200, 169, 107, 0.12)` | Subtle active tag fill and hairline highlight. |

### 1.2 Neutral & Surface Hierarchy
| Token | Hex | Usage |
|---|---|---|
| `--bg-canvas` | `#F8F8F6` | **Original Mashi Alabaster.** Primary editorial page background. |
| `--bg-paper` | `#FFFFFF` | Crisp elevated panels, search bar, forms, and framed listing cards. |
| `--bg-limestone` | `#EFECE6` | Warm architectural stone band for alternating light sections (Journal, Testimonials). |
| `--bg-obsidian` | `#111110` | Bold luxury dark bands (Hero backdrop, Why Choose Us matrix, Footer, Auth split panel). |
| `--bg-charcoal` | `#1A1A1A` | **Original Mashi Charcoal.** Primary ink on light surfaces; elevated cards on dark bands. |
| `--ink-secondary` | `#54514C` | Editorial body paragraphs and secondary metadata on light backgrounds. |
| `--ink-muted` | `#7A756D` | Captions, indices (`01 / 03`), and subtle UI labels. |
| `--ink-on-dark` | `#F8F8F6` | Primary text on obsidian/charcoal surfaces. |
| `--ink-on-dark-muted` | `#B8B3AA` | Secondary body copy on dark surfaces. |
| `--border-hairline` | `rgba(26, 26, 26, 0.11)` | Architectural 1px section dividers, ledger rules, and sharp card outlines. |
| `--border-hairline-dark` | `rgba(248, 248, 246, 0.14)` | 1px dividers on obsidian surfaces. |

### 1.3 Semantic Status Tokens (Luxury-Calibrated)
| Status | Foreground | Background | Label (AR / EN) |
|---|---|---|---|
| **Available** | `#1F513B` | `#E7F1EC` | `متاحة الآن` / `Available` |
| **Rented** | `#7E3B30` | `#F5E9E6` | `مشغولة` / `Rented` |
| **Verified Ejar** | `#7C6231` | `#F5EFE1` | `موثق · إيجار` / `Verified · Ejar` |

---

## 2. Bilingual Typography System

### 2.1 Font Families
| Language | Display / Editorial Headings | UI / Body / Numbers |
|---|---|---|
| **Arabic (`rtl`)** | `'Amiri', Georgia, serif` | `'IBM Plex Sans Arabic', 'Cairo', system-ui, sans-serif` |
| **English (`ltr`)** | `'Cormorant Garamond', Georgia, serif` | `'Plus Jakarta Sans', system-ui, sans-serif` |

- **Why this pairing works:** Both Arabic and English express the identical **Editorial High-Contrast Serif Display × Precision Modern Sans UI** hierarchy. Large headlines carry refined magazine authority, while filters, specs, prices, and forms stay crisp and effortless to scan.
- **Arabic Line-Height & Tracking Rules:** Never apply positive `letter-spacing` to Arabic glyphs (`tracking-normal` strictly enforced in RTL). Editorial Arabic display headings use generous `line-height: 1.25–1.32` to protect diacritics and ascenders.

### 2.2 Type Scale (Fluid Desktop → Mobile)
| Role | Desktop Size | Mobile Size | Weight | Line Height |
|---|---|---|---|---|
| **Hero Display (`H1`)** | `clamp(2.75rem, 5vw, 4.75rem)` | `2.25rem` | `500–600` (EN) / `700` (AR) | `1.06` (EN) / `1.22` (AR) |
| **Section Display (`H2`)** | `clamp(2rem, 3.4vw, 3.15rem)` | `1.75rem` | `500–600` (EN) / `700` (AR) | `1.12` (EN) / `1.28` (AR) |
| **Editorial Subhead (`H3`)** | `1.5rem–1.75rem` | `1.25rem` | `600` | `1.25` (EN) / `1.38` (AR) |
| **Card Title (`H4`)** | `1.125rem–1.25rem` | `1.0625rem` | `600` | `1.35` |
| **Body Lead** | `1.0625rem` (`17px`) | `1rem` | `400` | `1.75` |
| **Body Standard** | `0.9375rem` (`15px`) | `0.9375rem` | `400` | `1.7` |
| **Eyebrow / Index** | `0.75rem` (`12px`) | `0.75rem` | `600` | `1.4` (`tracking-[0.2em]` EN, `0` AR) |

---

## 3. Spacing, Grid & Architectural Framing

- **Container Max Width:** `1360px` (`max-w-[1360px]`) with responsive horizontal gutters (`px-5 sm:px-8 lg:px-12`).
- **Base Rhythm:** `8px` grid (`8, 16, 24, 32, 48, 64, 96, 128`).
- **Section Vertical Cadence:** `py-20 lg:py-28` (`80px` mobile, `112px` desktop) for flagship editorial breathing room.
- **Asymmetric Composition Ratios:**
  - `7 / 5` split for Feature Spotlight, Journal Lead, and About Mashi spreads.
  - `8 / 4` split for Property Detail (Gallery + Narrative on 8 cols, Sticky Pricing & Concierge Panel on 4 cols).
  - `4`-column hairline matrix (zero outer card shadow) for Stats Ledger and Why Choose Us.
- **Border Radius Discipline:** Sharp architectural edges (`0px`–`2px`) on images, containers, buttons, and inputs. Status tags use subtle `2px` architectural badges with a `6px` circular indicator dot.

---

## 4. Core Components & Interactive Patterns

### 4.1 Buttons & CTAs
- **Primary Gold (`btn-gold`):** `#C8A96B` fill, `#111110` ink, `1px solid #C8A96B`, sharp `2px` radius, `px-7 py-3.5`, hover `#B3965D` with directional arrow glide.
- **Primary Obsidian (`btn-obsidian`):** `#111110` fill, `#F8F8F6` ink, hover `#2A2825`.
- **Architectural Hairline (`btn-outline`):** Transparent fill, `1px solid` current ink at 30% opacity, hover solid fill inversion.
- **Text Editorial Link:** Underlined hairline reveal on hover + RTL-aware directional arrow (`ArrowLeft` in AR, `ArrowRight` in EN).

### 4.2 Navigation System
- **Adaptive Contrast Header (`76px` desktop / `68px` mobile):**
  - Over dark Hero: Transparent obsidian top scrim, crisp ivory links + inverted Mashi SVG mark.
  - On Scroll / Light Internal Pages: Solid `#F8F8F6/95` with `backdrop-blur-md` and bottom `1px` hairline border + dark Mashi SVG mark.
  - Utilities: Compact `EN | العربية` pill, Search jump, clearly differentiated `تسجيل الدخول` (`/login`) and `إنشاء حساب` (`/register`) actions.
- **Mobile Navigation Drawer:** Full-height obsidian editorial drawer with crisp close trigger, numbered links (`01`–`06`), prominent language toggle, direct phone/WhatsApp link, and distinct Sign In / Register buttons (eliminating the live duplicate button bug).

### 4.3 Property Card Architecture (2 Editorial Variants)
1. **Flagship Editorial Feature Card** (Homepage Lead & Building Showcase): Horizontal split (image 60% / metadata 40%), framed specs, formatted SAR monthly price, district eyebrow, availability badge, and direct `عرض تفاصيل الوحدة` CTA.
2. **Architectural Residence Card** (Grid Listings): Crisp `4:3` photographic frame with subtle `scale-[1.03]` hover zoom (600ms ease-out), top-corner availability + Ejar badge, favorite toggle button, clean title, district + building subtitle, hairline-separated specs row (Classification, Rooms/Living/Baths — properly displaying `استديو` instead of `0 غرف`), and bold formatted price (`3,000 ر.س / شهرياً`).

### 4.4 Image Presentation
- Every photographic container enforces explicit aspect ratio (`aspect-[4/3]`, `aspect-[16/10]`, `aspect-[4/5]`) with `object-cover` and warm limestone placeholder background (`#E8E4DC`) while loading.
- Portrait `900×1600` property images on Property Detail galleries offer clean frame-fit / lightbox inspection so interiors are never awkwardly decapitated.

---

## 5. Responsive Behavior & Motion Principles

- **Breakpoints:** Mobile `< 640px`, Tablet `640px–1023px`, Desktop `1024px–1360px+`.
- **Mobile First-Fold Guarantees:**
  - Zero colliding hero arrows or floating stats cards.
  - On `/properties-list`, compact header + single-row filter summary drawer trigger ensures **properties appear immediately above the fold on mobile**.
  - On `/properties/<slug>`, sticky bottom mobile concierge bar (`اتصال` / `واتساب` / `حجز معاينة`) guarantees one-tap conversion.
- **Motion Principles:**
  - Restraint over spectacle: smooth `300ms–600ms` cubic-bezier (`cubic-bezier(0.22, 1, 0.36, 1)`) transitions only on hover image zoom, slide crossfades, filter updates, and modal drawers.
  - Respects `prefers-reduced-motion`.
