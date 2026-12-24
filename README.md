# Veridex Global Solutions — React + Vite

A responsive, single-page company landing site with a light/dark theme, scroll reveal effects, a lightweight Three.js hero accent, leadership profiles and a Web3Forms contact form.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. Upload the contents of `dist/` to a static host.

## Web3Forms setup

The supplied Web3Forms access key is already configured as a fallback in `src/components/ContactForm.jsx`. For local environment configuration, copy `.env.example` to `.env` and set:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

Vite `VITE_` variables are included in browser code. This is expected for Web3Forms access keys, which are intended for client-side form integrations. Do not place passwords or private API credentials in Vite environment variables.

The form sends only Name, Email ID and Phone Number. Phone validation accepts a 10-digit Indian mobile number beginning with 6–9, optionally prefixed with `+91` or `0`. Spaces and hyphens are ignored for validation.

## Quick edit guide

| What to change | File / location |
|---|---|
| Company name, legal name, tagline, About copy, Vision, Mission | `src/content.js` → `company` |
| Service titles, descriptions and bullet points | `src/content.js` → `services` |
| Owner names, roles, portrait filenames and alt text | `src/content.js` → `leaders` |
| Official email, phone and address | `src/content.js` → `contact` |
| Main logo images | `public/images/veridex-logo-light.webp` and `public/images/veridex-logo-dark.webp` |
| Logo file paths used by header/footer | `src/App.jsx` → `Brand()` |
| Leadership portrait files | `public/images/` and `src/content.js` → `leaders` |
| Web3Forms access key | `.env` → `VITE_WEB3FORMS_ACCESS_KEY`; fallback is in `src/components/ContactForm.jsx` |
| Phone number validation rule | `src/components/ContactForm.jsx` → `isValidIndianPhone()` |
| Page colors, typography, spacing, responsive layout | `src/styles.css` |
| Browser title and SEO description | `index.html` |

## Notes before publishing

- Confirm the legal company name and whether “Pvt. Ltd.” is the exact registered styling.
- Confirm the proposed service categories are currently deliverable before publishing them.
- Add verified public business contact details in `src/content.js`. The form currently collects visitor details and submits them to Web3Forms; recipient notification settings are managed in the Web3Forms account.
- Test a successful and failed form submission before launch.
- The contact form includes client-side validation and basic honeypot markup. Add/enable Web3Forms spam protection (for example, hCaptcha) in the account if needed.
- The theme preference is saved in localStorage.
- The Three.js hero accent is decorative. It pauses rendering while outside the viewport and respects reduced-motion preferences.
- This is a static frontend. It does not include a custom database or private backend.
