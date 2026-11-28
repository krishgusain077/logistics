# Urban Logistics — React Landing Page

Responsive single-page React marketing landing page for **Urban Logistics India**, built with React 18, Vite 5, and CSS Modules (mobile-first, BEM-style class names).

**Job ID:** TCUgvPNmp65lQWPmL0FX  
**Live Preview:** _(pending Vercel/Netlify deployment)_  
**GitHub Repo:** https://github.com/krishgusain077/logistics  
**Source Directory:** `INPUT_FILES/STARTER_REACT/`

## Setup & Commands

Requires **Node.js 18+**.

```bash
cd INPUT_FILES/STARTER_REACT
npm install
npm run dev        # Local dev server (http://localhost:5173)
npm run build      # Production bundle → dist/
npm run preview    # Preview built site locally
```

## Components

| Component | File | Description |
|-----------|------|-------------|
| `Header` | `src/components/Header.jsx` | Sticky white bar; SVG logo; desktop nav (`Services`, `Why Urban`, `Industries`, `Get a quote`); accessible mobile hamburger (`aria-expanded`, `Escape` closes and restores focus); skip-to-main link |
| `Hero` | `src/components/Hero.jsx` | Eyebrow pill (`LOGISTICS, SIMPLIFIED`); H1 headline; body copy; primary (`Explore services → #services`) and secondary (`Talk to us → #contact`) CTAs; eager-loaded `logistics_hero.svg` |
| `Services` | `src/components/Services.jsx` | 3 service cards from `src/data/content.js` (Freight, Warehousing, Last-mile) with lazy-loaded SVG icons; responsive 1/2/3-column grid |
| `WhyUrban` | `src/components/WhyUrban.jsx` | Dark primary panel; 4 bullet points; `Request a callback → #contact` CTA |
| `Industries` | `src/components/Industries.jsx` | Section heading; 4 industry labels (Retail, Manufacturing, D2C brands, Growing enterprises) |
| `Contact` | `src/components/Contact.jsx` | Labelled enquiry form (Name, Business email, Shipment need, Consent checkbox); client-side validation; `role="alert"` per-field errors; focus-on-first-invalid; `role="status"` local-only confirmation; **zero network requests** |
| `Footer` | `src/components/Footer.jsx` | Dark footer; `#privacy` section with one-paragraph notice; Privacy and Contact links; copyright |

## Dependencies

- **Runtime:** `react` (`^18.3.1`), `react-dom` (`^18.3.1`)
- **Dev/Build:** `vite` (`^5.4.10`) + `vite.config.js` (`esbuild: { jsx: 'automatic' }`)
- No other runtime dependencies.

## Brand Tokens (CSS custom properties in `App.module.css`)

| Token | Value | Usage |
|-------|-------|-------|
| `--primary` | `#142B37` | Headings, header, footer background |
| `--accent` | `#20A887` | Accent green |
| `--accent-accessible` | `#167D64` | Buttons (accessible contrast) |
| `--pale` | `#EAF8F4` | Service card backgrounds, hero contact bg |
| `--warm` | `#F6C98B` | Focus ring, logo highlight |
| `--bg` | `#F8FAF8` | Page background |
| `--muted` | `#5B717B` | Secondary text |

## Deployment Notes

Deploy `INPUT_FILES/STARTER_REACT/dist/` to Vercel or Netlify:
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Root:** `INPUT_FILES/STARTER_REACT/`
