# Design System & UI Architecture — Climbing Management Services

You are a Principal UI/UX Engineer building a top-tier studio website (Linear, Vercel, Raycast, and Awwwards quality). Avoid generic "AI template" aesthetics at all costs.

## Brand Identity
- Brand: Climbing Management Services — Digital & Tech Studio (Nagpur, India)
- Brand Assets: Always use the real transparent 3D logo at `/logo.png` in BOTH the Navbar and Footer. Never substitute a generic Lucide bar-chart icon for the brand logo.
- Brand Palette: Cobalt Electric Blue (`#2563EB`), Sky Rim Glow (`#38BDF8`), Metallic Silver (`#E2E8F0`), Obsidian Canvas (`#06070A`), Elevated Surface (`#0E1015`). Use Emerald (`#10B981`) ONLY for tiny live-availability dots and WhatsApp accents.
- Contact Data: Read strictly from `config/site.ts`. Never hardcode numbers, emails, or addresses.

## Strict Anti-AI-Slop Rules
1. ZERO emojis anywhere in JSX, text, comments, or aria labels. Use crisp Lucide SVG icons only.
2. NEVER build fake CSS wireframe mockups or solid colored icon boxes to represent websites/products (e.g., no plain blue box with a shopping cart icon for an e-commerce project). Always use real screenshots from `public/projects/` or high-resolution curated Unsplash editorial images with `object-cover`.
3. NEVER create cartoonish "1990s Under Construction" Before/After comparisons. Keep every visual grounded in real modern craft.
4. NEVER use generic full-width solid bright-blue CTA banners. Build dark obsidian metallic cards with radial cobalt spotlight lighting and hairline specular borders.
5. No empty black voids in hero sections. Every above-the-fold desktop viewport must balance crisp editorial typography with a real visual centerpiece (3D-angled device showcase, ambient WebGL/CSS light beams, and live depth).

## Typography & Spacing
- Display Headings: `Space Grotesk` or `Plus Jakarta Sans` (weight 700, tight letter-spacing `-0.04em`, line-height `1.05`).
- Body UI: `Inter` (clean readability, muted secondary text at `#94A3B8` on dark / `#475569` on light).
- Prices, Metrics & Eyebrows: `JetBrains Mono` with `font-variant-numeric: tabular-nums` for all INR (`₹`) amounts.
- Section rhythm: Clean 1px subtle dividers, generous whitespace without awkward dead space, mobile-first layout verified at `360px` and `390px` widths.

## Three Distinct Live Themes (Must Feel Truly Different)
- `dark-bento` (Default): Obsidian canvas `#06070A`, subtle radial cobalt ambient lighting, hairline borders `rgba(255,255,255,0.08)`, 1px top-edge metallic sheen, cursor-tracking spotlight borders on cards.
- `swiss-minimal`: Editorial warm off-white `#F7F7F5`, pure white `#FFFFFF` cards, crisp `1px solid #E2E8F0` grid lines, stark black typography `#09090B`, cobalt `#1D4ED8` precision accents, zero heavy drop shadows.
- `neo-brutal`: Warm cream `#FFFDF5`, SHARP corners (`border-radius: 2px` max—NO rounded pill buttons or pill navbars in this mode), solid `2px solid #09090B` borders, hard offset shadows `4px 4px 0px #09090B`, high-contrast electric lime `#BEF264` or cobalt `#2563EB` accents with stark black text.
