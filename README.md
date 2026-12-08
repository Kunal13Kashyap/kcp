# Kashyap Cooling Point — Corporate Website

Premium corporate website for **Kashyap Cooling Point**, an HVAC engineering and installation company based in Delhi NCR, India. Commercial and industrial HVAC: VRV/VRF systems, centralized air conditioning, ventilation. Project experience includes **Indira Gandhi International Airport (IGI Airport), New Delhi**.

## Tech Stack

**Frontend** (project root): React 18 + Vite + TypeScript, Tailwind CSS, GSAP + ScrollTrigger, React Router, Lucide React. Enquiries are stored in Supabase (configured via environment variables, no setup needed).

**Backend** (`backend/`): Node.js + Express, MongoDB Atlas + Mongoose, Nodemailer, express-validator, express-rate-limit. An optional standalone enquiry API for self-hosted deployments.

## Quick Start (Frontend)

```bash
npm install
npm run dev      # development server
npm run build    # production build
```

The enquiry form works out of the box (Supabase is pre-configured in the environment). Submissions are stored in the `enquiries` table and are intended to be reviewed by the business owner via the database or an admin tool.

## Backend Setup (optional, for self-hosting)

```bash
cd backend
npm install
cp .env.example .env   # then edit .env with your values
npm run dev
```

Configure in `backend/.env`:

| Variable | Purpose |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | SMTP credentials for Nodemailer |
| `ENQUIRY_NOTIFY_EMAIL` | Where enquiry notifications are sent |
| `CORS_ORIGIN` | Allowed frontend origin |

API: `POST /api/enquiries` — validated, sanitized, rate-limited (5 requests / 15 min).

## Replacing Placeholder Images

Stock photographs are used as placeholders. Replace them with real company photos:

- **Hero**: `src/sections/Hero.tsx`
- **Homepage sections**: `src/sections/*.tsx`
- **Projects** (incl. IGI Airport gallery): `src/data/projects.ts`
- **Services**: `src/data/services.ts`
- **About / Contact / Clients**: respective files in `src/pages/`

When the company supplies actual photographs (IGI Airport installations, VRV/VRF outdoor units, plant rooms, ducting), swap the image URLs and update alt text. Recommended folder for local assets: `public/assets/{logo,hero,projects,services,clients}/`.

## Updating Verified Content

- **Statistics**: `src/data/company.ts` — currently placeholder (`--`) until verified figures are provided. Change `target` values and set `placeholder: false` once confirmed.
- **Clients**: `src/data/company.ts` — only IGI Airport is verified; add confirmed clients there.
- **Contact details**: `src/data/company.ts` — phone/email/WhatsApp use placeholders.
- **Project details**: `src/data/projects.ts` — year/scope/systems are marked `—` where unconfirmed; fill in with verified data only.

## SEO

Per-page titles/descriptions update automatically per route; `public/robots.txt` and `public/sitemap.xml` are included. Update the canonical domain in `public/sitemap.xml` and `public/robots.txt` once the final domain is live.

## Project Structure

```
├── src/
│   ├── components/    # Navbar, Footer, EnquiryForm, SectionHeader, ScrollToTop
│   ├── sections/      # Hero, Intro, Services, FeaturedProjects, Capabilities, Stats, Clients, EnquiryCTA
│   ├── pages/         # Home, About, Services, Projects, ProjectDetail, Clients, Contact, NotFound
│   ├── data/          # company.ts, services.ts, projects.ts (all editable content)
│   ├── hooks/         # GSAP animation hooks, page meta
│   ├── services/      # Supabase client + enquiry submission
│   ├── layouts/       # Layout
│   └── App.tsx        # Router
├── backend/           # Optional standalone Express/MongoDB enquiry API
└── public/            # robots.txt, sitemap.xml, favicon
```
