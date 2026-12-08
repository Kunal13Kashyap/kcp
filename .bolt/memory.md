# Project memory

## Product intent & audience

- Bespoke editorial corporate website for **Kashyap Cooling Point**, a commercial HVAC engineering company in Delhi NCR.
- Core story: engineering expertise + real project execution; **IGI Airport installation** is the flagship case study and central credibility anchor.
- Audience: commercial/enterprise clients evaluating HVAC contractors (VRV/VRF, ducting, mechanical rooms, commercial A/C infrastructure).
- Pages: Home, About, Services (6 services), Projects archive (category filters) + individual project details, Clients, Contact (live map, enquiry form, WhatsApp), 404.
- Functional enquiry flow is a hard requirement: real submission → database, with loading/success/error states; no simulated success.

## Brand personality & voice

- Premium design-agency feel for an established engineering firm: expertise, reliability, technical capability, commercial credibility.
- Hero tagline used: "Engineering Comfort. Powering Infrastructure."
- Editorial, non-templated layouts; varied section compositions, no repeated card grid pattern.
- Never fabricate company facts, clients, or project credentials — only IGI Airport is verified so far; stats show "--" until confirmed.

## Visual design & UX direction

- **Industrial-luxury palette** with alternating light and dark sections; cinematic full-screen homepage hero.
- Numbered services list with hover image previews; capabilities section; statistics band; clients grid; enquiry call-out footer.
- IGI Airport page: immersive case study with image gallery + lightbox.
- **GSAP + ScrollTrigger is the primary animation engine**: hero typography entrance, staggered reveals, image mask/reveal, subtle parallax, animated stats, hover zoom, nav transitions, smooth scroll, gallery interactions. Framer Motion only for small UI interactions.
- Animation constraints: no scroll hijacking, no excessive motion, respect `prefers-reduced-motion`, cleanup ScrollTriggers/listeners on route changes, mobile-optimized, site must remain beautiful with animations disabled.
- Assets in `public/assets/{logo,hero,projects,services,clients}`; real company photos only — no AI images posing as real installations; use clearly named placeholders until photos arrive; lazy-load below-the-fold; smart object-fit/position.
- Responsive: desktop-strongest experience, mobile keeps the same identity (not compressed desktop); no horizontal overflow; touch-friendly.

## Decisions, constraints & rationale

- Frontend: vite-react (JSX, Tailwind, lucide-react icons, `@/` alias per `.bolt/prompt`); frontend/backend separated; standalone Express + MongoDB Atlas + Nodemailer API in `backend/` for self-hosting with validation, sanitization, rate limiting, email notifications, error handling; no auth/accounts.
- Enquiry DB client currently uses **Supabase from the frontend** — env vars must be `VITE_`-prefixed (Vite requirement) or explicitly mapped in Vite config; Supabase client is **lazily initialized at submit-time**, not at startup, so missing credentials degrade to a form error instead of crashing the app.
- No secrets in frontend-bundled code; keep credentials in env vars.
- SEO: semantic HTML, heading hierarchy, per-page titles/descriptions, Open Graph, alt text, sitemap, robots.txt, lazy loading; target keywords like "commercial HVAC contractor Delhi NCR", "VRV/VRF installation" — no keyword stuffing.
- Placeholder data (phone, email, WhatsApp, stats, client list, stock photos) must be swapped with real values; README documents replacement locations.
- Execution discipline: build incrementally by phase, don't regenerate working components, verify enquiry flow + main journeys before completion.

## Open questions & assumptions

- Real contact details (phone, email, WhatsApp) and domain (for canonical URLs) not yet provided.
- Company statistics, full verified client list, and remaining project credentials pending confirmation.
- Real installation photographs not yet supplied — stock placeholders in use; prioritized shots: IGI Airport, VRV/VRF outdoor units, indoor installs, mechanical rooms, ducting/ventilation, commercial infrastructure.
- Tension to resolve: original spec calls for Express backend as the enquiry pipeline, but current working implementation saves enquiries via Supabase from the frontend — confirm whether to keep Supabase or migrate to the self-hosted Express + MongoDB API for production.
- Email notification address and Nodemailer/SMTP credentials still to be configured.