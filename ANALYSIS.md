# Raj's Coffee — Site Analysis

## Site Classification
- **Type:** Single-page landing / marketing site
- **URL:** https://jazzy-frangipane-8ec8f5.netlify.app/
- **Routing:** No client-side routing; single HTML page with anchor sections
- **Framework:** Vanilla HTML/CSS/JS with Lenis smooth scroll library

## Routes & Structure
Single page with sections:
1. Hero Carousel (3 product slides)
2. Ritual / About section (split layout)
3. Testimonials (horizontal scroll cards)
4. Collection / Products section (placeholder — Shopify integration broken)
5. Process sections x3 (fullscreen video backgrounds)
6. Footer (4-column grid + brand title)

## Visual Tokens

### Typography
- **Headings:** Playfair Display (serif), italic, weights 400/700
- **Body:** Inter (sans-serif), weights 400/500/600/700
- **Hero headline:** clamp(56px, 8vw, 96px)
- **Section titles:** clamp(36px, 5vw, 56px)
- **Process headlines:** clamp(48px, 6vw, 80px)
- **Body text:** 15-16px, line-height 1.6-1.7
- **Labels:** 11-13px, uppercase, letter-spacing 0.15-0.25em

### Colors
| Token | Value |
|-------|-------|
| Caramel/Gold accent | #C4A484 |
| Dark brown | #2C1810 |
| Light background | #FAFAFA |
| Dark text | #121212 |
| Secondary text | #444 |
| Muted text | #888 |
| Border | #E5E5E5 |
| White text | #FFF |
| Overlay | rgba(0,0,0,0.4) |

### Effects
- Glassmorphism on CTA buttons (backdrop-filter: blur(10px))
- Card hover: translateY(-5px) + shadow
- Testimonials: horizontal scroll with snap
- Scroll reveal animations (opacity + translateY)

## Components Inventory
- **Navbar:** Logo (italic serif) + 4 links + cart icon [OBSERVED]
- **Hero Carousel:** 3 slides with video backgrounds, prev/next arrows, pagination dots, scroll indicator [OBSERVED]
- **Ritual Section:** Split layout — text left, video right [OBSERVED]
- **Testimonial Cards:** Name, rating stars, verified badge, quote, date [OBSERVED]
- **Collection Section:** Label + headline + subtext (Shopify products missing) [OBSERVED]
- **Process Sections:** Fullscreen video bg + overlay + centered text [OBSERVED]
- **Footer:** 4-column grid, payment badges, large brand text, chat button [OBSERVED]

## Assets
- 7 videos hosted on Netlify (all .mp4)
- No images (all visuals are video-based)
- Google Fonts: Playfair Display, Inter
- Icons: custom SVGs (arrows, cart, check, chat)

## Responsive Behavior [INFERRED-HIGH]
- Mobile: nav links hidden, padding reduced, single-column footer
- Breakpoint at 768px observed in CSS
- Typography scales with clamp() functions

## Scroll & Animation
- Lenis smooth scroll library [OBSERVED]
- Scroll-triggered reveals on ritual section content [OBSERVED]
- Carousel auto-advances every ~8s [INFERRED-HIGH]
- Card hover transitions (300ms) [OBSERVED]
- Scroll indicator bounce animation [OBSERVED]
