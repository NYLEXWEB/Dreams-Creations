# MASTER PROMPT: Dreams Creations (Photography / Films)

## 0. Your role and the stakes
Act as a veteran UI/UX art director and a senior Astro engineer. This is a **pitch design**: the client confirms the project only if this first version impresses them. It must feel like a luxury wedding film, stay fast on a mid-range Android phone, and never feel crowded. Photos do the talking.

## 1. Before writing code
1. Inspect `/public`. List every image with its dimensions, orientation, file size and whether it is colour or black and white. Actually look at each one.
2. Pick the hero, the pinned-story and the gallery images from that review. Never crop through faces; set `object-position` per image.
3. Write a short plan (image map, sections, motion) and then build. Do not invent image filenames.
4. Find the logo file. If it is missing, ask for it.

## 2. Client facts (use only these)
- Brand: **Dreams Creations | Photography & Films**
- Line from their Instagram: "Your dream wedding makers"
- Service: professional wedding photography and cinematography in India
- Instagram: https://www.instagram.com/dreamscreationsofficial (20.2K followers, 573 posts on 16 Dec 2026)
- WhatsApp / phone: +91 97467 95024 (`https://wa.me/919746795024`)
- Couples in their highlights: Harsha & Haby, Anand & Anne, Jishnu & Ravena. Use a name only on a photo confirmed to be that couple.
- Unknown: address, email, Facebook URL, pricing, years of experience, testimonials.

**Never invent** reviews, awards, statistics, prices or an address. Keep unknowns in `src/data/site.ts` and hide anything empty.

## 3. Stack
- Astro (latest stable, 7.x), TypeScript, static output
- Tailwind CSS v4 via `@tailwindcss/vite`
- GSAP + ScrollTrigger + SplitText (all free) for scroll and text motion
- Lenis for smooth scroll
- `react-icons`, rendered inside `.astro` files with **no** `client:` directive, so they ship zero JS
- CSS transitions for hover. Add `motion` (Framer Motion) only if a React island truly needs it; do not run two animation libraries for the same job.

Check current official docs for APIs before using them.

## 4. Design system
### Colour (sampled from the logo)
| Token | Hex | Use |
|---|---|---|
| `--mist` | `#8CA1AF` | logo blue-grey: lines, large type on dark |
| `--gold` | `#DB8F1C` | logo amber: accent, sparkles, buttons with dark text |
| `--gold-deep` | `#8F5A0A` | amber text on light backgrounds |
| `--ink` | `#172027` | dark sections, body text |
| `--paper` | `#FBFBFA` | light sections |
| `--grey` | `#66686A` | secondary text |

`--mist` and `--gold` are too light for small text on white. Do not use them there.

### Type
- Display: **Cinzel Decorative** (400, 700), closest free match to the logo lettering. Use only for large headings.
- Editorial accent: **Cormorant Garamond** italic, for the tagline and couple names.
- Body and UI: **Mulish**, matching the logo's "Photography/Films".
- Never redraw the logo in a font. Use the image file.

### Logo
Make a transparent, trimmed version (the supplied file has a white background). On dark surfaces, keep amber and blue-grey and lighten the grey subtitle. Do not recolour or distort it.

## 5. Signature idea: "From a frame to a memory"
Their work moves between black and white and colour. Make that the identity: photos arrive in black and white and bloom into colour as they reach the centre of the screen. The logo's four-point sparkle appears only at these moments and on the primary button. Everything else stays quiet.

## 6. Page structure (single page, very little text)
1. **Preloader** (max 1.2 s, once per session): logo fades in with two sparkles, then a curtain lifts. It must not block the hero image from loading.
2. **Nav:** transparent over hero, solid after scroll, hides on scroll down. Mobile: full-screen menu with staggered links.
3. **Hero:** a framed print that expands to full bleed on scroll. Headline "Your dream wedding makers" with a line-by-line reveal. One button: "Check your date".
4. **Intro:** one sentence, large, words lighting up with scroll.
5. **Love stories:** pinned section. Desktop: horizontal reel. Mobile: full-width cards stacking over each other.
6. **Gallery:** editorial uneven grid, 9 to 12 photos, filters only if the images support them. Tap opens a lightbox with swipe, keyboard and focus trapping.
7. **Films:** large cinematic poster linking to their Instagram reels. Embed video only if files exist; no heavy third-party embeds.
8. **Services:** Wedding, Engagement, Pre/Post-wedding, Cinematography as a large list; hovering or scrolling swaps the photo. Mark in `site.ts` that the client must confirm these.
9. **How it works:** Enquire, Plan, Shoot, Deliver, joined by a line that draws on scroll. Also to be confirmed.
10. **Instagram strip:** slow marquee of local photos, follow button.
11. **Contact:** form plus WhatsApp, call and Instagram.
12. **Map and footer.**

No testimonials section until real reviews are supplied.

## 7. Motion rules
- Each section gets **one** distinct movement. No identical fade-up everywhere.
- Desktop: image parallax, magnetic buttons, soft image zoom on hover, custom "View" cursor over gallery only.
- Mobile: no hover-only information. Use scroll-driven colour bloom, stacking cards, swipe, and press feedback.
- Animate only `transform`, `opacity`, `clip-path`. For the colour bloom, cross-fade a colour image over a black and white copy, or apply `filter` to a few images only.
- Honour `prefers-reduced-motion`. All content must be visible if JS fails.
- No scroll hijacking.

## 8. Integrations
- **Floating WhatsApp button:** `FaWhatsapp` (from `react-icons/fa6`), `#25D366`, bottom right, safe-area padding, `aria-label`, prefilled message "Hi Dreams Creations, I'd like to check availability for my wedding." It must not cover the form's submit button.
- **Instagram:** `FaInstagram` in nav, strip and footer.
- **Contact form:** name, phone, event type, date, venue, message. With no backend, submit opens WhatsApp with these values URL-encoded. Label the button "Send on WhatsApp". Validate inline.
- **Google Map:** lazy iframe, loaded only when near the viewport. Put `mapQuery` in `site.ts`. While it is empty, show a "Serving weddings across India" panel; never pin a guessed location.

## 9. Performance (required, follow this code)
Images in `/public` are **not** optimised by Astro. Copy the chosen photos to `src/assets/photos/` and serve them from there. Keep originals untouched, and remove unused copies from the deployed `public` folder.

```astro
---
// src/components/Photo.astro
import { Picture } from 'astro:assets';
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });
const { name, alt, priority = false, sizes = '(max-width:768px) 100vw, 50vw' } = Astro.props;
const src = files[`/src/assets/photos/${name}`]?.default;
if (!src) throw new Error(`Missing photo: ${name}`);
const widths = [480, 768, 1200, 1800].filter((w) => w <= src.width);
---
<Picture src={src} alt={alt} formats={['avif', 'webp']}
  widths={widths.length ? widths : [src.width]} sizes={sizes}
  loading={priority ? 'eager' : 'lazy'}
  fetchpriority={priority ? 'high' : 'auto'} decoding="async" />
```

Smooth scroll, one shared ticker:

```ts
// src/scripts/motion.ts
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  // create section animations here
  return () => { gsap.ticker.remove(tick); lenis.destroy(); };
});
```

Also:
- Use Astro's Fonts API, only the weights used, preload the display and body fonts.
- Hero image is the LCP: `priority`, never starting at `opacity: 0`.
- Lazy-load lightbox code on first tap.
- Set aspect ratios everywhere to avoid layout shift.
- Call `ScrollTrigger.refresh()` after fonts load.

**Targets (mobile Lighthouse):** Performance 90+, Accessibility 95+, SEO 95+, LCP under 2.5 s, CLS under 0.1, hero image under 200 KB, initial JS under 120 KB gzipped.

## 10. SEO and accessibility
Title "Dreams Creations | Wedding Photography & Films", meta description, Open Graph image, favicon from the logo sparkle, JSON-LD using only known facts, meaningful alt text, visible focus, 44 px touch targets. Add `noindex` while this is a client preview.

## 11. Finish and verify
1. Run `astro check` and `npm run build`; fix all errors.
2. Screenshot at 360, 390, 768 and 1440 px. Fix cropped faces, overflow, unreadable text and crowded areas.
3. Test menu, lightbox, form, WhatsApp link and reduced motion.
4. Run Lighthouse on the production build and report the real scores.
5. Critique the result as the art director, remove anything decorative that adds nothing, and polish once more.
6. Deliver a short summary and a list of details still needed from the client.
