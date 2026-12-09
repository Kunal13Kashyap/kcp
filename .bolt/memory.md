# Project memory

## Product intent & audience

- Bespoke editorial corporate website for **Kashyap Cooling Point**, a **proprietor-led** commercial HVAC installation business in Delhi NCR (small experienced team, real project execution — not a large corporation).
- Final design principle: "Small business. Professional execution. Genuine project experience." — sell quality of work, not organizational size.
- Audience: prospective commercial clients evaluating HVAC contractors (VRV/VRF, centralized A/C, ventilation, commissioning, maintenance).
- Pages: Home, About (short: intro + 3-point approach + project experience), Services (5 services), Projects archive + IGI Airport detail page, Clients, Contact (enquiry form, WhatsApp, map), 404.
- Functional enquiry flow is a hard requirement: real submission → database, loading/success/error states; no simulated success. No auth, accounts, admin dashboards, or payments.

## Brand personality & voice

- Premium design-agency feel; professional, clear, confident, approachable, technically informed, concise. Avoid corporate bloat, marketing repetition, exaggerated claims.
- Hero tagline: "Engineering Comfort. Powering Infrastructure."
- Never fabricate: founding year, founder bio, qualifications, certifications, years of experience, client names, project dates/budgets/capacities, equipment brands, specs, statistics, testimonials, endorsements, partnerships, or affiliations. Working at IGI Airport ≠ official partner of the airport operator.
- Unknown info stays as clearly identifiable placeholders; if proprietor's name/background arrives later, add a small personal intro to About.

## Visual design & UX direction

- **Industrial-luxury palette**, alternating light/dark sections, cinematic full-screen hero; editorial, varied layouts — no repeated card grids, no fake scrolling logo wall.
- Numbered services list with hover image previews; clients shown as clean grid of verified organizations only.
- IGI Airport: immersive case study with gallery + lightbox; featured prominently in Projects.
- **GSAP + ScrollTrigger is the primary animation engine** (hero typography, staggered reveals, image masks, parallax, animated stats, hover zoom, nav transitions, smooth scroll). Framer Motion only for small UI interactions. Constraints: no scroll hijacking, respect `prefers-reduced-motion`, cleanup ScrollTriggers/listeners on route change, mobile-optimized, site must hold up with animations disabled.
- Assets in `public/assets/{logo,hero,projects,services,clients}`; real installation photos only (prioritized: IGI Airport, VRV/VRF units, indoor/outdoor units, ducting, ventilation, equipment rooms); no AI images posing as real work; no stock when real photos exist; lazy-load below fold; smart object-fit.
- Responsive: desktop-strongest, mobile keeps identity, no horizontal overflow, touch-friendly.

## Decisions, constraints & rationale

- Stack: vite-react (JSX, Tailwind, lucide-react, `@/` alias per `.bolt/prompt`); no new UI/icon dependencies; keep existing design system, routing, and working components — refinement task, not regeneration.
- Backend mandated by user: **Node/Express + MongoDB Atlas + Mongoose + Nodemailer** in `backend/`; **Supabase/PostgreSQL explicitly prohibited**. Flow: POST `/api/enquiries` → validate → store → email notification → success/error response. Must include validation, rate limiting, spam protection, CORS restrictions, env vars, error handling.
- Existing frontend still saves enquiries via Supabase (lazily initialized at submit-time, `VITE_`-prefixed env vars) — needs migration to the Express API to comply.
- No secrets in frontend-bundled code.
- SEO: semantic HTML, heading hierarchy, per-page titles/descriptions, Open Graph, alt text, sitemap, robots.txt, lazy loading; keywords like "commercial HVAC contractor Delhi NCR", "VRV/VRF installation" — no stuffing.
- Services page: 5 concise services (VRV/VRF, Centralized A/C, Installation & Commissioning, Ventilation, Maintenance only if actually offered), each with title, short description, real photo, optional applications, enquiry CTA. Only claim services confirmed as offered.
- Projects entries: name/description, location, category (only supported ones: Commercial / Industrial / Airport-Infrastructure), real photos, short factual description. Few verified projects → display them beautifully, no artificial filler.
- README documents placeholder replacement locations; build incrementally, verify enquiry flow + main journeys before completion.

## Open questions & assumptions

- Real contact details (phone, email, WhatsApp) and domain (canonical URLs) not yet provided.
- Real installation photographs pending — stock placeholders in use.
- Verified clients: only IGI Airport project work confirmed; Clients page states more will be added as confirmed. Remaining project credentials pending.
- Maintenance service offering unconfirmed.
- Pending work: migrate enquiry persistence from frontend Supabase to the Express + MongoDB Atlas API; configure Nodemailer/SMTP credentials and notification email address.