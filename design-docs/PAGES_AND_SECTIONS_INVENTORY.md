# Mashi Marketing — Complete Pages & Sections Inventory

**Source:** Live inspection of [https://mashimarketing.com/](https://mashimarketing.com/) and its XML sitemaps (`/sitemap.xml`, `/page-sitemap.xml`, `/properties-sitemap.xml`, `/property-categories-sitemap.xml`, `/blog-sitemap.xml`).

---

## 1. Global Navigation & Footer Inventory

### 1.1 Primary Header Navigation
| Slot | Arabic Label | English Label | Destination | Notes |
|---|---|---|---|---|
| Brand Mark | ماشي للتسويق العقاري | Mashi Real Estate Marketing | `/` | Dark PNG logo (`6851×5738`); needs light + dark SVG/optimized variants |
| Nav 1 | الرئيسية | Home | `/` | — |
| Nav 2 | العقارات | Properties | `/properties-list` | Buildings & 190 apartment units |
| Nav 3 | المدونة | Blog | `/blog` / `/en/blog` | 251 AR + 251 EN articles |
| Nav 4 | لماذا تختارنا | Why Choose Us | `/#services` | Anchor to homepage service pillars |
| Nav 5 | تواصل معنا | Contact Us | `/contact` | — |
| Utility 1 | `EN` / `AR` | `AR` / `EN` | Client toggle | Must switch full UI + content + `dir="rtl"/"ltr"` consistently |
| Utility 2 | Search Icon | Search Icon | `/#hero-search` | Quick jump to search |
| Utility 3 | User Icon | User Icon | `/login` | Sign in |
| Utility CTA | تسجيل الدخول *(BUG)* | Login *(BUG)* | `/register` | **Live bug:** Labeled Login, links to Register. Redesign corrects to `إنشاء حساب` / `Register` (or distinct `تسجيل الدخول` + `حساب جديد`). |

### 1.2 Global Footer Structure
- **Brand Column:** Logo, tagline (`"ارتقِ بأسلوب حياتك مع مجموعتنا الحصرية من العقارات الفاخرة."` / `"Elevate your lifestyle with our exclusive collection of luxury properties."`), location (`"الرياض، المملكة العربية السعودية"` / `"Riyadh, Saudi Arabia"`). *(Redesign adds verified contact details `00966555458305` & `kkaseem@hotmail.com` cleanly.)*
- **Column 1 — About Us (`عن الشركة`):**
  - Our Story (`قصتنا`) → `/p/story`
  - Our Team (`فريقنا`) → `/p/team`
  - Properties (`العقارات`) → `/properties-list`
  - Blog (`المدونة`) → `/blog`
  - Privacy Policy (`سياسة الخصوصية`) → `/p/terms` *(points to empty Terms page on live site)*
  - Terms of Service (`شروط الخدمة`) → `/p/terms`
- **Column 2 — Support (`الدعم`):**
  - Contact Us (`اتصل بنا`) → `/contact`
  - Sitemap (`خريطة الموقع`) → `/sitemap`
  - FAQs (`الأسئلة الشائعة`) → `/p/faqs` *(in sitemap; worth surfacing cleanly instead of duplicating Terms)*
  - Help Center (`مركز المساعدة`) → `/p/help`
  - Delete Account (`حذف الحساب`) → `/delete-account`
- **Column 3 — Connect (`تواصل معنا`):**
  - Social channels: Instagram, Facebook, X (Twitter), WhatsApp *(broken `/WhatsApp` 404 on live)*, TikTok *(misspelled `/Tuktuk` 404 on live)*.
- **Bottom Legal Bar:**
  - Copyright: `حقوق الطبع والنشر لمالكها ماشي فقط` / `© 2026 Mashi Real Estate Marketing. All rights reserved.`
  - Sitemap link (`/sitemap`)
  - Agency credit: `تم التصميم بواسطة سيرف 5` / `Designed by Serv5`

---

## 2. Master Page Inventory (Verified vs. Not Verified)

| # | Route (AR / EN) | Page Name | Verification Status | Live Content Status | Included in Redesign Prototype |
|---|---|---|---|---|---|
| 1 | `/` | Homepage (`الرئيسية`) | **VERIFIED** | Full 9-section homepage (incomplete EN translations) | Yes — Full Editorial Showcase (AR + EN) |
| 2 | `/properties-list` | Properties & Buildings Directory (`عقاراتنا`) | **VERIFIED** | 11 Buildings + 190 paginated units + Filter bar | Yes — Interactive Search, District/Building/Type/Status/Price Filters |
| 3 | `/properties-list?building_id=<id>` | Building / Complex View (`الشقق المتاحة في المشروع`) | **VERIFIED** | Filtered units within selected building (e.g., Al Olaya 1 = 90 units) | Yes — Dedicated Building Showcase + Filtered Units |
| 4 | `/properties-list?district_id=<id>` | Neighborhood / District Page (7 Riyadh Districts) | **VERIFIED** | HTTP 200 filtered by Riyadh district (hidden from UI dropdown on live) | Yes — Dedicated Riyadh Neighborhoods Explorer & Filtered District Views |
| 5 | `/properties/<slug>` | Property Detail Page (190 live units; audited 2) | **VERIFIED** | Gallery, specs, description, tiered pricing (monthly/6-mo/annual), supervisor & guard contacts, Google Maps link | Yes — Interactive Detail View for every prototype unit + Gallery + Inquiry/WhatsApp + Alternative Units |
| 6 | `/blog` & `/en/blog` | Blog / Journal Listing (`المدونة` / `Mashi Journal`) | **VERIFIED** | 251 AR + 251 EN articles, 4 categories, pagination | Yes — Editorial Journal with Category Filters + Search |
| 7 | `/blog/<slug>` & `/en/blog/<slug>` | Blog Article Detail | **VERIFIED** | Rich editorial article with breadcrumbs, author, date, headings, property cross-links, 3 related articles | Yes — Long-form Editorial Reader + Related Articles |
| 8 | `/contact` | Contact Us (`تواصل معنا`) | **VERIFIED** | Phone (`00966555458305`), Email (`kkaseem@hotmail.com`), Riyadh address, inquiry form, Riyadh Google Map | Yes — Luxury Concierge Contact Page + Interactive Form + Map |
| 9 | `/p/story` | Our Story (`قصتنا`) | **VERIFIED** | Short About Mashi paragraph | Yes — Editorial Brand Story Page |
| 10 | `/p/team` | Our Team & Vision (`فريقنا`) | **VERIFIED** | Vision statement (`رؤيتنا`) | Yes — Editorial Vision & Leadership Page |
| 11 | `/p/faqs` | FAQs (`الأسئلة الشائعة`) | **VERIFIED (EMPTY)** | Live body: `"المحتوى غير متوفر حالياً."` | Yes — Structured Accordion Layout *(marked Pending Client Copy / Concept)* |
| 12 | `/p/terms` | Terms & Privacy (`شروط الخدمة والخصوصية`) | **VERIFIED (EMPTY)** | Live body: `"المحتوى غير متوفر حالياً."` | Yes — Structured Legal Reading Layout *(marked Pending Legal Copy)* |
| 13 | `/p/jobs` | Careers (`الوظائف`) | **VERIFIED (EMPTY)** | Live body: `"المحتوى غير متوفر حالياً."` | Yes — Structured Info Layout *(marked Pending Client Copy)* |
| 14 | `/p/resources` | Resources (`الموارد`) | **VERIFIED (EMPTY)** | Live body: `"المحتوى غير متوفر حالياً."` | Yes — Structured Info Layout *(marked Pending Client Copy)* |
| 15 | `/p/help` | Help Center (`مركز المساعدة`) | **VERIFIED (EMPTY)** | Live body: `"المحتوى غير متوفر حالياً."` | Yes — Structured Support Layout *(marked Pending Client Copy)* |
| 16 | `/sitemap` | HTML Sitemap (`خريطة الموقع`) | **VERIFIED** | Summary counts, Core Pages, 7 Info Pages, Blog, 7 Districts, 190 Properties directory | Yes — Clean Architectural Sitemap Directory |
| 17 | `/login` | Sign In (`تسجيل الدخول`) | **VERIFIED** | Email, Password, Remember Me, Forgot Password, Register link | Yes — Split Editorial Auth Layout |
| 18 | `/register` | Create Account (`إنشاء حساب`) | **VERIFIED** | Full Name, Email, Password, Confirm Password, Login link | Yes — Split Editorial Auth Layout |
| 19 | `/delete-account` | Account Deletion Request (`طلب حذف الحساب`) | **VERIFIED** | Phone number + optional reason + 24-hour permanent deletion notice | Yes — Clean Compliance Form Page |
| 20 | `/dashboard`, `/profile`, `/admin/*`, `/notifications/*`, `/password/*` | Authenticated / Admin Routes | **NOT VERIFIED** | Disallowed in `robots.txt` / requires account credentials | Out of public design scope (documented as NOT VERIFIED) |
| 21 | `/WhatsApp`, `/Tuktuk`, `/en`, `/sitemap_index.xml` | Broken Live URLs | **NOT VERIFIED (404)** | Return HTTP 404 on live site | Fixed in redesign navigation |

---

## 3. Homepage Exact Section-by-Section Inventory (In Original Order)

All 9 sections below are verified on live `https://mashimarketing.com/` and **must be preserved** in the redesign:

| Order | Section ID / Name | Original AR Heading | Original EN Heading | Core Content & Elements |
|---|---|---|---|---|
| **01** | **Hero Carousel & Search** (`#hero-search`) | 3 slides:<br>1. `نسوّق، نطور ، ونوفر تجربة سكن متكاملة`<br>2. `شقق مجهزة في مواقع مميزه`<br>3. `نوفر السكن… ونصنع الراحة` | *(Untranslated on live; EN eyebrow: `LUXURY REAL ESTATE EXPERIENCE`)* | 3 full-bleed architectural slides + Prev/Next controls + Quick Search Bar (Neighborhood, Classification: Studio / 1BR & Living / 2BR, Availability Status: Available / Rented, Search CTA). |
| **02** | **Platform Stats Strip** | `إنجازاتنا` / `منصتنا في أرقام` | `OUR ACHIEVEMENTS` / `Our Platform in Numbers` | 3 live KPIs: `111+` (`منزل متاح`), `1940+` (`صفقة ناجحة`), `11+` (`وحدة عقارية` / Residential Buildings). |
| **03** | **Featured Properties** | `حصرية` / `عقاراتنا المميزة` | `EXCLUSIVE` / `Our Featured Properties` | 6 featured furnished apartments with image, monthly rent (SAR), availability badge (`متاحة` / `مشغولة`), specs (rooms, living room, baths), location, `التفاصيل` link, and bottom CTA `عرض جميع العقارات` → `/properties-list`. |
| **04** | **Trending from Our Blog** | `أحدث الأفكار والرؤى العقارية` / `الأكثر رواجًا من مدونتنا` | `FRESH IDEAS AND REAL-ESTATE INSIGHTS` / `Trending from our blog` | 3 featured bilingual articles with cover photo, category pill, date, title, excerpt, and `عرض كل المقالات` → `/blog`. |
| **05** | **About Mashi Company** | `عن الشركة` / `شركة ماشي للتسويق العقاري` | *(Untranslated on live)* | Company mission narrative + 3 numbered pillars (`01` Personalized Consulting, `02` Off-Market Access, `03` Transparent Property Management) + `ابدأ رحلتك الفاخرة` CTA → `/contact` + architectural photo (`مستقبل المعيشة`). |
| **06** | **Why Choose Us (`#services`)** | `لماذا تختارنا` / `مميزات خدماتنا الاستثنائية` | `WHY CHOOSE US` / `Our Exceptional Service Features` | Intro subtitle + 4 service feature cards: `إرشادات الخبراء` (Expert Guidance), `خدمة مخصصة` (Custom Service), `عملية شفافة` (Transparent Process), `دعم استثنائي` (Exceptional Support). |
| **07** | **Residential Buildings / Complexes (`#buildings`)** | `المجمعات` / `عقاراتنا المميزة` *(redesign refines duplicate heading to `مجمعاتنا السكنية` / `Our Residential Complexes`)* | `Our Featured Properties` | 4 featured Riyadh residential buildings (`العليا 1`, `العقيق 1`, `المونسيه 1`, `العارض 1`) with image, description summary, `استكشف المشروع` CTA → `/properties-list?building_id=<id>`, and `عرض المزيد` → `/properties-list`. *(Also exposes the 7 Riyadh districts cleanly.)* |
| **08** | **Client Testimonials (`#agents`)** | `شهادات` / `آراء عملائنا المميزين` | `TESTIMONIALS` / `Our Featured Client Reviews` | Carousel of verified client reviews (`جود`, `محمد كشك — الطائف`, `محمد سليمان — الرياض`, all 5.0★) with prev/next navigation. |
| **09** | **Private Consultation CTA & Form (`#contact`)** | `تواصل حصري` / `لنبني مستقبلك الاستثنائي معاً` | `EXCLUSIVE CONTACT` / `Let's build your exceptional future together` | Consultation intro + direct phone (`00966555458305`) & email (`kkaseem@hotmail.com`) + lead capture form (`Full Name`, `Email`, enhanced with optional `Phone/WhatsApp` & `Preferred District`) + `اطلب استشارة مجانية` CTA. |

---

## 4. Verified Riyadh Districts & Managed Buildings Taxonomy

### 4.1 The 7 Verified Riyadh Districts (from `/property-categories-sitemap.xml` & `/sitemap`)
| District ID | Arabic Name | English Name | Verified Unit Count |
|---|---|---|---|
| `7` | العليا | Al Olaya | 90 units |
| `8` | العقيق | Al Aqeeq | 20 units |
| `4` | النرجس | Al Narjis | 20 units |
| `5` | الملز – حي جرير | Al Malaz (Jarir) | 20 units |
| `3` | العارض | Al Arid | 17 units |
| `6` | العريجاء الغربي | West Al Uraija | 14 units |
| `2` | المونسيه | Al Munsiyah | 9 units |
| **Total** | **7 Riyadh Districts** | **7 Riyadh Districts** | **190 units** |

### 4.2 The 11 Verified Managed Residential Buildings (from `/properties-list`)
1. `العليا 1` (`Al Olaya 1`, `building_id=13`)
2. `العقيق 1` (`Al Aqeeq 1`, `building_id=12`)
3. `المونسيه 1` (`Al Munsiyah 1`, `building_id=1`)
4. `العارض 1` (`Al Arid 1`, `building_id=2`)
5. `العارض 2` (`Al Arid 2`)
6. `العارض 3` (`Al Arid 3`)
7. `النرجس 1` (`Al Narjis 1`)
8. `النرجس 2` (`Al Narjis 2`)
9. `النرجس 3` (`Al Narjis 3`)
10. `الملز 1` (`Al Malaz 1`)
11. `العريجاء 1` (`Al Uraija 1`)

---

## 5. Verified Real-Estate & Contact Metadata

- **Primary Phone:** `00966555458305` (Supervisor/Guard line on Al Olaya 1: `053 957 7702`)
- **Primary Email:** `kkaseem@hotmail.com`
- **Primary Location:** Riyadh, Kingdom of Saudi Arabia (`الرياض، المملكة العربية السعودية`)
- **Lease Terms Offered:** Monthly (`إيجار شهري`), Semi-Annual (`إيجار نصف سنوي`), Annual (`إيجار سنوي`), documented via **Ejar (`عقد إيجار موثق`)**.
- **Apartment Classifications:** Studio (`استديو`), One Bedroom & Living Room (`غرفة وصالة`), Two Bedrooms (`غرفتين`).
- **Typical Verified Price Range:** `3,000 SAR/mo` (Studios) to `6,000 SAR/mo` (1BR w/ Balcony) / `5,000 SAR/mo` (2BR Al Arid 1).
