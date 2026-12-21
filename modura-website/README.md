# Modura Consultancy and Advocacy Limited — Website

A multi-page corporate website built with **React 18**, **React Router** and **Vite**. Plain CSS design system, no UI framework. The Manrope font is bundled locally through npm, so the site makes no calls to external font or image services.

## Requirements

- [Node.js](https://nodejs.org) 18 or newer (20 LTS recommended)

## Install and run locally

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build      # outputs to /dist
npm run preview    # serves the built site locally to check it
```

Upload the contents of `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, cPanel, etc.).

**Important:** because the site uses client-side routing, the host must serve `index.html` for unknown paths (otherwise refreshing `/about` gives a 404). On Netlify and Cloudflare Pages this works automatically via `public/_redirects`. On Vercel it works out of the box. On Apache/cPanel add a rewrite rule to `index.html`.

## Contact form setup (required before launch)

The form validates required fields and email format, shows success and error messages and includes a privacy notice and a spam honeypot. It has no backend of its own, so it posts to a form service of your choice. Formspree is pre-configured:

1. Create a free form at https://formspree.io and set its notification email to Modura's official address.
2. Copy `.env.example` to `.env` and paste the form URL:
   ```
   VITE_FORM_ENDPOINT=https://formspree.io/f/your-form-id
   ```
3. Restart `npm run dev`, or rebuild with `npm run build`. For hosted builds, set `VITE_FORM_ENDPOINT` as an environment variable in the host's dashboard.

Until an endpoint is set, submitting a valid form shows a clear message that the form is not connected; it never pretends the message was sent. Any service that accepts a JSON POST can be used instead.

## Editing content

| What | Where |
| --- | --- |
| Email, phone, address, social links | `src/data/siteConfig.js` (set a value to replace its on-site placeholder) |
| Services, industries, values, approach steps | `src/data/content.js` |
| Page copy (hero, About, etc.) | `src/pages/*.jsx` |
| Colours, spacing, typography | CSS variables at the top of `src/styles/global.css` |
| Navigation links | `NAV_LINKS` in `src/data/siteConfig.js` |

Brand colours: Midnight Navy `#141A2E`, Warm Ivory `#FAF6F0`, Copper-Gold `#D48C6A`.

## Images

The site ships with two original abstract illustrations (`public/images/hero-network.svg` and `structure.svg`) in the brand palette. To use photography instead, add the image files to `public/images/` and update the `<img src>` in `src/pages/Home.jsx`. Use professional, relevant imagery (procurement, logistics, business partnerships) and keep a consistent style.

## Project structure

```
modura-website/
├── public/
│   ├── images/          illustrations (replace with photography if desired)
│   ├── favicon.svg
│   └── _redirects       SPA fallback for Netlify / Cloudflare Pages
├── src/
│   ├── components/      Header, Footer, Logo, CTASection, Seo, ScrollToTop
│   ├── data/            siteConfig.js (contact details), content.js (copy data)
│   ├── pages/           Home, About, Services, Industries, Contact, NotFound
│   ├── styles/          global.css (design system)
│   ├── App.jsx          routes
│   └── main.jsx         entry point
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Notes

- No testimonials, statistics, certifications, clients or awards are included, since none were supplied.
- Each page sets its own title and meta description (`src/components/Seo.jsx`).
