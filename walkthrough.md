# Walkthrough — Premium Awwwards-Style Rebuild

We have fully rebuilt the **OVERSTATE** homepage into a luxury, Awwwards-style experience featuring custom GSAP, Lenis, and Tailwind CSS animations.

## Key Changes Made

### 1. Animations & Interactions
- **Page Load:** Starts black with a thin expanding line, fading to white over `0.8s` to trigger the main entrance timeline.
- **Header Navigation:** Elements stagger down from the top (`y -40→0`, staggered by `0.08s`).
- **Hero Section:**
  - Giant background typography scale (`105%→100%`) and parallax movement at a `0.3` ratio.
  - The hero title splits by words using `SplitType`, staggering up (`y 80→0`, stagger `0.08s`, `power4.out`).
  - Model visual enters with slide + scale-down, followed by a slow infinite floating motion (`translateY -8px↔8px`, `6s`).
  - Floating product card slides in and lifts `10px` on hover with a clean image zoom.
  - **Sticky Pinning:** Hero remains pinned for `150vh` on scroll, during which the heading scales down and moves up, the model shifts right, and background text enlarges.
- **Scroll Indicator:** Bottom-left bouncing arrow circle smooth-scrolls to Categories using Lenis.
- **Marquee:** Slow horizontal scroll that automatically reverses scroll direction on scroll-up.
- **Section & Image Reveals:** Staggered clip-path reveal animations (`clip-path inset(100% 0 0 0) → inset(0% 0 0 0)`) on scroll.
- **Custom Cursor:** Custom circle cursor with outer ring and inner dot that follows the mouse smoothly and shows context-aware labels (`VIEW`, `SHOP`, `OPEN`, `EXPLORE`).

### 2. Infrastructure & Layout
- Rebuilt styles entirely using **Tailwind CSS v4** + `@tailwindcss/postcss` plugin.
- Added **Lenis Smooth Scroll** synchronizing with the GSAP animation ticker.
- Configured modular React components:
  - [SmoothScroll.jsx](file:///Users/dhruvpatil/Desktop/nail/tshirt/app/components/SmoothScroll.jsx)
  - [CustomCursor.jsx](file:///Users/dhruvpatil/Desktop/nail/tshirt/app/components/CustomCursor.jsx)
  - [PageLoader.jsx](file:///Users/dhruvpatil/Desktop/nail/tshirt/app/components/PageLoader.jsx)
  - [TextReveal.jsx](file:///Users/dhruvpatil/Desktop/nail/tshirt/app/components/TextReveal.jsx)
  - [ImageReveal.jsx](file:///Users/dhruvpatil/Desktop/nail/tshirt/app/components/ImageReveal.jsx)
  - [SectionReveal.jsx](file:///Users/dhruvpatil/Desktop/nail/tshirt/app/components/SectionReveal.jsx)

## Verification
- Ran `npm run build`: successfully built statically with **zero warnings/errors**.
- Launched development server on port `3000` with hot reloading enabled.
