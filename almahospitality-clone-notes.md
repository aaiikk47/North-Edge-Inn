# Alma Hospitality (`almahospitality.it`) — Website Clone & Reverse-Engineering Notes

> **Reference URL:** `https://almahospitality.it`  
> **Purpose:** Complete design, typography, motion, UX, sitemap, image framing, subpage, and responsive blueprint for recreating this architecture as a guesthouse website.  
> **Status:** Research & documentation only (implementation not started).

---

## 1. Tech Stack & Architecture

- **Rendering / Structure:** Static/SSR multi-page HTML with modular CSS (`/css/font.css`, `/css/color.css`, `/css/global.css`, `/css/style.css`) and vanilla JS (`/js/index.js`).
- **Typography CDN:** Adobe Typekit (`https://use.typekit.net/cmf1gel.css`).
- **Animation & Scroll:** GSAP (`gsap.min.js`) + `ScrollTrigger` + `ScrollSmoother` + `ScrollToPlugin`.
- **Carousels:** Swiper (`swiper-bundle.min.js`).
- **Booking Engine:** External redirect (`https://almahospitality.kross.travel/` / `/en`), no native `<form>` elements on the marketing site.
- **Compliance / Cookie Consent:** Iubenda embed (banner + persistent bottom-right padlock trigger).

---

## 2. Sitemap & Navigation Architecture

### 2.1 Localization & Routes
- **Default Root (`/`):** Italian (`"Alma | Bed & Breakfast in Alba, nelle Langhe"`).
- **English Root (`/en/`):** English (`"Alma | Bed & Breakfast in Alba, Langhe"`).
- **XML Sitemap (`/sitemap.xml`):** Lists 6 primary URLs: `/`, `/it/`, `/it/camere`, `/it/appartamento`, `/it/esperienze`, `/it/contatti`.

### 2.2 Header Navigation (`<header id="headerElement">`)
- **Structure:** Brand wordmark logo (`/` or `/en/`) on the left + 6 navigation links:
  - **IT:** `Bed & Breakfast` (`/it/bed-and-breakfast`), `Appartamento` (`/it/appartamento`), `Esperienze` (`/it/esperienze`), `Contatti` (`/it/contatti`), `Prenota` (external booking link, `target="_blank"`), `English` (`/en/`).
  - **EN:** `Bed & Breakfast` (`/en/bed-and-breakfast`), `Apartment` (`/en/apartment`), `Experiences` (`/en/experiences`), `Contacts` (`/en/contacts`), `Book` (external booking link, `target="_blank"`), `Italiano` (`/`).
- **Behavior:**
  - `position: absolute; top: 0;` sitting transparently over the hero/banner image.
  - On homepage desktop (`>=768px`), pinned over `.hero-section` via GSAP `ScrollTrigger` (`start: "top top"`, `end: "bottom 20%"`, `scrub: 1`).
  - Language switcher is always the last nav item.

### 2.3 Footer Navigation (`<footer>`)
- **Layout:** Dark grey (`#1D1D1B`), `min-height: 75svh` on desktop, `align-items: flex-end`, 5-column flex-wrap layout inside `.container`:
  1. **Logo:** Large `.footer-logo` (`width: clamp(18rem, 60rem, 25vw)`) linking to home.
  2. **Page Links (`<ul>`):** `Home`, `Bed & Breakfast`, `Apartment` / `Appartamento`, `Experiences` / `Esperienze`, `Book` / `Prenota`, `Terms and conditions` (external), `Contacts` / `Contatti`.
  3. **Property & Contact Details (`<ul>`):** Street addresses (linked to Apple Maps), email (`mailto:`), phone (`tel:`), Instagram handle.
  4. **Legal Registration Codes (`<ul>`):** Regional/national hospitality registration IDs (e.g., CIR / CIN).
  5. **Legal & Credits (`<ul>`):** `Cookie Policy`, `Privacy Policy`, `Credits`.

---

## 3. Typography System

- **Primary Font Family:** `"franklin-gothic-urw", sans-serif` (weights `300`, `400`, `500`, normal & italic).
- **Root Base (`font.css`):** `html, body { font-size: 62.5%; line-height: 1.5; }` (`1rem = 10px` for clean rem math).
- **Weight & Tracking:** Headings reset to `font-weight: normal` (`400`). No custom `letter-spacing` is applied anywhere—the editorial feel comes from scale contrast and generous line-height, not tight tracking.

### Responsive Type Scale

| Token / Element | `>=1600px` | `<1600px` | `<1400px` | `<1200px` | `<992px` | `<768px` | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `--fs` (Body, Nav, Eyebrows) | `1.8rem` (`18px`) | `1.6rem` (`16px`) | `1.6rem` | `1.6rem` | `1.6rem` | `1.6rem` | `line-height: 1.4` for `p`; `1` for footer links |
| `--fs-md` (Facility labels) | `1.6rem` (`16px`) | `1.6rem` | `1.6rem` | `1.6rem` | `1.6rem` | `1.6rem` | Used for icon + label lists |
| `--h1` (Subpage `.page-headding`) | `8rem` (`80px`) | `7rem` (`70px`) | `6rem` (`60px`) | `6rem` | `5rem` (`50px`) | `4.5rem` (`45px`) | `line-height: 1`; GSAP scales `span` from `2.8x` → `1x` on `>=992px` |
| `--h5` (`h5` & `article p` lead copy) | `2.8rem` (`28px`) | `2.4rem` (`24px`) | `2.2rem` (`22px`) | `2rem` (`20px`) | `1.8rem` (`18px`) | `1.8rem` | `line-height: 1.4`; H2/H3/H4 are unused |
| `.btn` (Pill CTA) | `1.8rem` (`18px`) | `1.8rem` | `1.8rem` | `1.8rem` | `1.8rem` | `1.8rem` | `height: 3.6rem`, `padding: 0.5rem 2rem` |
| Mobile Drawer Nav Links | — | — | — | — | — | `3rem` (`30px`) | `line-height: 1` inside `<768px` drawer |

- **Eyebrows:** `.apartment-section article p` and `.rooms-content-block p:first-child` use `text-transform: uppercase; font-size: var(--fs);`.

---

## 4. Color System

| Token / Usage | Hex / HSL Value | Where Used |
| :--- | :--- | :--- |
| `--light-yellow` | `#FFF9EE` (`hsl(39, 100%, 97%)`) | Main page background, `.intro-section`, `.single-article-section`, `.image-zoom-section`, subpage `<main>` |
| `--dark-grey` | `#1D1D1B` (`hsl(60, 4%, 11%)`) | `<footer>`, mobile `<nav>` drawer, `.btn-dark-grey` text/border, `.image-zoom-section .btn-dark-grey` solid fill |
| `--primary` | `#64826E` (`hsl(140, 13%, 45%)`) | Initial `.room-section` background |
| `--secondary` | `hsl(113, 13%, 76%)` (pale sage `#BACAB7`) | Footer link hover state |
| `--tertiary` | `#728BB4` (`hsl(217, 31%, 58%)`) | `.tertiary-bg` utility |
| **Room Scroll Palette** | `#6e7759` → `#5f6c86` → `#ad728e` → `#6f6255` | Dynamic `backgroundColor` tween on `.room-section` as user scrolls through `#block1`–`#block4` |
| **Apartment Section** | `#877e98` | `.apartment-section` muted lavender-purple background |
| **Ink / Foreground** | `#FFFFFF` / `#000000` | White on photos, dark-grey, room/apartment sections; dark ink on `#FFF9EE` |
| **Borders** | `white` (40% / 100% opacity) | `0.1rem solid` on `.rooms-content-block ul li`; `0.2rem dotted white` under `.scrollToBottom-link`; `0.1rem dashed` pill `.btn` (solid on hover) |

---

## 5. Layout, Sections & UI/UX Patterns

### 5.1 Grid & Spacing Tokens (`global.css`)
- **Container:** `.container` has `width: 100%; max-width: 100%; padding-inline: var(--gutter)`.
- **Gutter (`--gutter`):** `5rem` (`50px`) desktop → `3rem` (`30px`) `<992px` → `1.5rem` (`15px`) `<481px`.
- **Spacing Scale:** `--xxl: 10rem`, `--xl: 8rem`, `--lg: 6rem`, `--md: 4rem`, `--sm: 3rem`, `--xs: 2rem` (progressively scaled down at `<992px`, `<768px`, `<576px`).
- **2-Column Grid:** `.grid.two-column` uses `repeat(2, 1fr)` with `gap: var(--gutter)`.

### 5.2 Homepage Section-by-Section (Top to Bottom)
1. **Hero (`.hero-section`):**
   - `100svh` full-bleed photograph (`/images/hero-img.jpg`).
   - Giant white SVG wordmark (`logo.svg`) starts offset (`y: 150px`, `scale: 8`, `transform-origin: top left`) over the top-left of the photo while 6 white nav links sit across the top.
   - Bottom-right `.scrollToBottom-link` (`"Scopri Alma ↓"`) with `0.2rem dotted white` bottom border and bouncing down-arrow.
2. **Intro (`.intro-section`, `#introSection`):**
   - `#FFF9EE` background, `padding: 10rem 0`.
   - 2-column grid (`align-items: flex-end`): left column holds editorial narrative (`article p` at `--h5`) + dashed pill CTA (`"Prenota il tuo soggiorno"`); right column (`order: 2`) holds a `1.38/1` landscape photo (`split-image.jpg`).
3. **Rooms / Accommodation Showcase (`.room-section`):**
   - 2-column `.rooms-grid`:
     - **Left column (`.rooms-content-block`):** `min-height: 100svh`, `max-width: 65rem`, pinned by ScrollTrigger while scrolling through the right column. Contains uppercase eyebrow (`"BED & BREAKFAST"`), H5 lead text, 4 bordered anchor links (`Camera verde`, `Camera blu`, `Sala colazioni`, `Soggiorno`), and `.btn-white` CTA (`"Esplora il Bed & Breakfast"`).
     - **Right column:** 4 `.rooms-image-block` groups (`#block1`–`#block4`), 3 photos each (12 photos total).
   - **UX highlight:** Clicking a room anchor smoothly scrolls to that block; scrolling through each block highlights the active list item (shifting its `span` right by `var(--sm)`) and smoothly morphs the entire section's background color.
4. **Secondary Property / Suite (`.apartment-section`):**
   - `#877e98` background. Uppercase eyebrow (`"APPARTAMENTO"`), H5 lead copy (`max-width: 120rem`), `.btn-white` CTA (`"Scopri l'appartamento"`), followed by a full-width `2.4/1` `figure` (`bg-1.jpg`).
5. **Editorial Brand Statement (`.single-article-section.light-yellow-bg`):**
   - Centered `max-width: 120rem`, `min-height: 35rem`, H5 brand philosophy statement on `#FFF9EE`.
6. **Experiences Zoom CTA (`.image-zoom-section`):**
   - `#FFF9EE` background, `100svh` figure (`zoom-img.jpg`) that scales `0.8` → `1` on scroll, with a centered solid dark-grey pill CTA (`"Scopri le esperienze"`).
7. **Footer (`<footer>`):**
   - `#1D1D1B` background, `min-height: 75svh`, 5-column flex-wrap layout aligned to the bottom.

### 5.3 Interactive Controls
- **Dashed Pill Buttons (`.btn`):** `height: 3.6rem`, `padding: 0.5rem 2rem`, `border-radius: 3rem`, `border: 0.1rem dashed`. On hover, border switches to `solid` (and `.image-zoom-section .btn-dark-grey` uses a solid `#1D1D1B` fill over photography).
- **No Native Forms:** Booking CTAs link out to the external booking engine; contact info is presented cleanly in the footer and booking/contact sections.

---

## 6. Subpages Blueprint

All subpages share the same transparent header over a `65svh` top banner, `#FFF9EE` `<main>` background, and conclude with `.booking-section` (an expanding `150vw × 150vw` circular background reveal + booking CTA).

| Subpage | IT / EN Routes | Sections & Structure |
| :--- | :--- | :--- |
| **Bed & Breakfast / Rooms** | `/it/bed-and-breakfast`, `/it/camere`<br>`/en/bed-and-breakfast`, `/en/rooms` | 1. `.page-banner-section` (`65svh` hero photo)<br>2. `.page-intro-section` (oversized H1 `"Bed & Breakfast"` + intro copy)<br>3. `.rooms-slider-section` (pinned left description + 3 facility icons: WiFi, Breakfast included, Central location + `.rooms-slider` Swiper fade carousel)<br>4. `2× .page-aricle-grid` (1:1 square image + editorial text blocks, e.g., `"LA SALA COLAZIONI"`)<br>5. `.image-slider-section` (8-photo horizontal `.images-slider` Swiper, `slidesPerView: "auto"`, `spaceBetween: 10`)<br>6. `.booking-section` (expanding circle CTA) |
| **Apartment** | `/it/appartamento`<br>`/en/apartment` | 1. `.page-banner-section` (`65svh`)<br>2. `.page-intro-section` (H1 `"Appartamento"` / `"Apartment"`)<br>3. `.rooms-slider-section` (description, CTA, 3 facilities: WiFi, Equipped kitchen, Central location, `.rooms-slider`)<br>4. `1× .page-aricle-grid` (`"NEL CUORE DELLA CITTÁ"`)<br>5. `.booking-section` |
| **Experiences** | `/it/esperienze`<br>`/en/experiences` | 1. `.page-banner-section` (`65svh`)<br>2. `.page-intro-section` (H1 `"Esperienze"` / `"Experiences"`)<br>3. `.section` with `4× .page-aricle-grid` alternating editorial blocks (`VISITE IN CANTINA`, `TRUFFLE HUNTING`, `E-BIKE TOUR`, `DEGUSTAZIONI`)<br>4. `.booking-section` |
| **Contacts** | `/it/contatti`<br>`/en/contacts` | 1. `.page-banner-section` (`65svh`)<br>2. `.page-intro-section` (H1 `"Contatti"` / `"Contacts"`, empty right column)<br>3. `.booking-section` (0 `<form>` elements; contact info lives in footer) |

---

## 7. How Images & Media Are Shown

- **Uniform Framing:** Every `<img>` uses `width: 100%; height: 100%; object-fit: cover` inside `overflow: hidden` containers.
- **Sharp Corners:** `border-radius: 0` on all photographs—no rounded photo cards.
- **Aspect Ratios by Slot:**
  - Homepage Hero: `100vw × 100svh`.
  - Subpage Banner: `100vw × 65svh`.
  - Homepage Intro: `1.38 / 1` (`645×467px` at `1440px`).
  - Homepage Room Blocks: Alternating vertical (`645×720px`) and landscape (`645×430px`) with `1rem` gaps.
  - Homepage Apartment: `2.4 / 1` wide panoramic (`1340×558px` at `1440px`).
  - Subpage `.rooms-slider`: `1.4 / 1`.
  - Subpage `.page-aricle-grid`: `1 / 1` square.
- **Overlays:** Clean, un-tinted photography on desktop (no dark gradient overlays). On `<991px`, `.rooms-content-block.active` adds `linear-gradient(180deg, rgba(0,0,0,0.6457) 0%, rgba(0,0,0,0) 100%)` behind the pinned horizontal room tabs for legibility.
- **Hover vs. Scroll:** No hover zoom on images; all image scaling (`1 → 1.1`, `1 → 1.2`, `0.8 → 1`) and wipe reveals are scroll-driven.

---

## 8. Motions & Animations Catalog

### 8.1 Smooth Scroll & Anchors
- `ScrollSmoother.create({ smooth: 1, effects: true, smoothTouch: 0.1 })` active on `(min-width: 800px)` via `gsap.matchMedia()`.
- Anchor links scroll smoothly via `gsap.to(window, { scrollTo: elem })`.

### 8.2 On-Load & Continuous Keyframes
- `.scrollToBottom-link`: fades & slides in (`opacity: 0, y: -10px` → `1, 0`, `1s`).
- `.down-arrow`: CSS `@keyframes jumpInfinite` (`translateY(-5px)` ↔ `0`, `1.5s infinite`).

### 8.3 Scroll-Triggered Animations (GSAP ScrollTrigger)
1. **Hero Logo Shrink (`>=992px`):** `.logo` animates from `y: 150, scale: 8` (`transform-origin: top left`) down to `scale: 1` in the header (`scrub: 1`, `start: "top top"`, `end: "bottom 40%"`), while `header nav` shifts `marginLeft: "0%"` → `"20%"`.
2. **Hero & Banner Parallax Zoom:** `.hero-section img` scales `1` → `1.1`; `.page-banner-section img` scales `1` → `1.2` (`scrub: 1`).
3. **Image Wipe Reveal (`.image`):** Container starts `xPercent: -50` → `0` while inner `img` animates `xPercent: 50, scale: 1.2` → `0, 1` (`1s`, `Power2.out`, `toggleActions: "restart none none reset"`).
4. **Text Reveal (`.reveal-up`):** Bidirectional `fromTo` (`y: ±100, autoAlpha: 0` → `y: 0, autoAlpha: 1`, `1s`).
5. **Room Section Pin & Color Morph:** `.rooms-content-block` pins `top top` to `bottom bottom`; each `.rooms-image-block` toggles `.active` on its nav `<li>` (shifting `span` right by `var(--sm)` over `500ms`) and tweens `.room-section` `backgroundColor` over `1.5s` (`#6e7759` → `#5f6c86` → `#ad728e` → `#6f6255`).
6. **Apartment Image Pin:** `.apartment-img` pins and scales `1` → `1.1` (`scrub: 1`).
7. **Experiences Zoom:** `.image-zoom-section img` scales `0.8` → `1` (`scrub: 1`).
8. **Subpage H1 & Intro (`>=992px`):** `.page-headding span` scales `2.8` → `1` (`transform-origin: left top`) while `.intro-grid-content` reveals from `y: 300, autoAlpha: 0` (`scrub: 1`).
9. **Subpage Sticky Copy (`>=1200px`):** `.pin-item` pins alongside its sibling gallery/media.
10. **Booking Section Circle Reveal:** `.booking-section-bg` (`150vw × 150vw`, `border-radius: 100%`) scales `0` → `1` (`scrub: 1`).

### 8.4 UI Transitions
- **Mobile Drawer (`<768px`):** Slides `translateY(-100%)` → `0%` over `1s cubic-bezier(0.25, 1.05, 0.5, 1)`; links stagger in with `transition-delay: 0.7s`.
- **Hamburger Icon (`.nav-icon`):** Morphs into an `X` in `0.1s linear`.

---

## 9. Responsive Behavior (Desktop, Tablet, Mobile)

| Viewport | Header & Navigation | Layout & Grids | Typography & Media | Notable Edge Cases |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop (`1440×900`)** | `70px` tall; 6 horizontal links; giant `alma` wordmark shrinks into header on scroll. | 2-column `.intro-section` (photo `order: 2` on right) & `.rooms-grid` (pinned left copy + scrolling right photos); `75svh` 5-column footer. | `--gutter: 5rem`, `--h5: 2.4rem`, `--h1: 7rem`. Full `100svh` hero & zoom sections. | Cleanest experience; `ScrollSmoother` active (`>=800px`). |
| **Tablet (`768×1024`)** | `65px` tall; **still uses desktop horizontal nav** (`.nav-icon` only triggers `<768px`). Hero logo stays compact (`>=992px` scaling disabled). | `<992px` collapses `.grid.two-column`, `.intro-grid`, and `.rooms-grid` to `1fr`. In `.intro-section`, photo stacks **above** text. | `.rooms-content-block` H5/description/CTA are hidden (`display: none`); the 4 room links become a horizontal pinned top bar with a dark top gradient. | Fixed bottom-right cookie padlock overlaps `"Scopri Alma ↓"`. |
| **Mobile (`390×844`)** | `59.4px` tall; `.nav-icon` (`22×13px`) toggles full-screen `100svh` `#1D1D1B` slide-down drawer (`30px` stacked links). | Single-column stacks everywhere; footer switches to `display: block` (`min-height: auto`) with vertical `--md` spacing. | `--gutter: 3rem` (`1.5rem` `<481px`), `--h1: 4.5rem`, `--h5: 1.8rem`. Room tab links shrink to `1.2rem` (`<481px`) to fit 1 row. `.image-zoom-section figure` halves to `50svh`. | Fixed bottom-right cookie padlock partially covers `"Scopri Alma ↓"`. |

---

## 10. Adaptation Notes for Our Guesthouse Website (To Build Later)

When we are ready to build the guesthouse website, we can map the exact architecture above while fixing minor source rough edges:
- **Fix Mobile/Tablet Overlap:** Ensure any floating widget or bottom-right badge does not collide with the hero `"Scroll down"` link on `768px` and `390px`.
- **Populate All Slider Slides:** Unlike the live `almahospitality.it` `.rooms-slider` (where slides 2–6 had empty `src=""`), populate every slide with real guesthouse room photography and descriptive `alt` text + `loading="lazy"` on below-the-fold images.
- **Guesthouse Content Mapping:**
  - `Bed & Breakfast` → **Rooms & Suites** (e.g., individual room showcase blocks with dynamic background color morphing per room).
  - `Appartamento` → **Villa / Family Suite / Common Lounge** (full-width `2.4/1` panoramic showcase).
  - `Esperienze` → **Island & Local Experiences** (1:1 square alternating editorial grid: excursions, snorkeling, local dining, transfers).
  - `Contatti` + `Prenota` → **Contact & Direct Booking** (retaining the expanding circular `.booking-section` reveal).
