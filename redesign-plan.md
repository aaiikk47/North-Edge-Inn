# North Edge Inn — Distinct Brand Redesign Plan (Desktop & Mobile)

> **Goal:** Keep the calm, spacious editorial hospitality vibe and smooth scroll-driven storytelling, while replacing all recognizable `almahospitality.it` trade-dress signatures (exact colors, single sans font, dashed pill buttons, 6.5× hero logo shrink, expanding green circle) with an original **Kanditheemu / Shaviyani Atoll** identity.

---

## 1. Visual Identity & Tokens

| Element | Previous (Alma-Derived) | New (North Edge Inn Original) |
| :--- | :--- | :--- |
| **Background Surface** | `#FFF9EE` (Cream) | `#FAF7F2` (Warm Coral-Sand) |
| **Primary Dark / Ink** | `#1D1D1B` (Dark Grey) | `#13293D` (Deep Atoll Navy) |
| **Rooms Scroll Palette** | `#6e7759` → `#5f6c86` → `#ad728e` → `#6f6255` | `#215366` (Lagoon Teal) → `#324E63` (Reef Slate) → `#A86D55` (Peach Facade) → `#425A4B` (Palm Olive) |
| **Villa Band** | `#877e98` (Lavender) | `#2C434E` (Deep Driftwood Slate) |
| **Display Typography** | Franklin Gothic URW (all-sans) | `Instrument Serif` (editorial serif headings, `-0.02em` tracking) |
| **Body / UI Typography** | Franklin Gothic URW | `Plus Jakarta Sans` (clean geometric sans for body, nav, eyebrows) |
| **Buttons** | `3rem` dashed pill borders | `0.4rem` crisp architectural buttons with `1px solid` border & `scale(0.97)` active press |

---

## 2. Desktop (`1440×900`) & Mobile (`390×844`) Layout Changes

### Homepage (`index.html`)
- **Header:** Compact `11.5rem` (`10rem` mobile) logo fixed in the header—no `6.5×` corner logo shrink. Mobile `<768px` uses a `#13293D` full-screen slide-down drawer with `Instrument Serif` links.
- **Hero (`100svh`):** Full-bleed lagoon photo with a **bottom-left editorial serif headline** (`"Quiet island mornings in Kanditheemu."`) + clean `"Explore ↓"` pill cue on bottom-right.
- **Intro + At-a-Glance Stay Strip:** 2-column editorial intro (photo right on desktop, photo top on mobile) paired with a crisp 4-item key-facts bar (`From USD 45 / night`, `Breakfast 6:30–7:30 AM`, `Free Wi-Fi`, `Shaviyani Atoll`).
- **Rooms Showcase:** Pinned left narrative + room anchor list (`>=992px`) and sticky 1-row dark-scrimmed tabs (`<=991px`) with lagoon/reef/peach/palm color morphing.
- **Private Villa (`#2C434E`):** `2.4/1` panoramic showcase (`1.4/1` mobile).
- **Direct Booking & Transfers Band:** Replaces Alma's expanding green circle with an architectural `#13293D` split band showing Malé (`MLE`) transfer routes, transparent pricing, and direct contact/booking CTAs.
- **Footer:** `#13293D` 5-column bottom-aligned layout on desktop; single-column stacked on mobile.

### Subpages (`rooms.html`, `villa.html`, `experiences.html`, `contacts.html`)
- **Banners (`65svh`):** Clean full-bleed photo with subtle editorial gradient.
- **Sticky `.pin-item` + `.rooms-slider`:** `35rem 1fr` grid on `>=1200px` with crisp square-rounded `4.6rem` bottom-right slider arrows (no dashed circles).
- **Booking Band:** Consistent `#13293D` architectural booking & transfer band across all subpages (no expanding circle).
