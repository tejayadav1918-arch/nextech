# NEXTECH GEN website

Frontend only: React, Vite, Tailwind CSS, React Router, Framer Motion, React Three Fiber. No server or database.

## Run

    npm install
    npm run dev       # local preview at http://localhost:5173
    npm run build     # production files in dist/

Needs Node 20.19 or newer.

## Publish

1. Copy `.env.example` to `.env` and set your domain.
2. Run `npm run build`.
3. Upload the contents of `dist/` (including the hidden `.htaccess` on cPanel). Vercel and Netlify also work.

## Before going live

- **Images** are loaded from Unsplash. They could not be previewed while building, so check every page and
  replace any that are wrong or show only the pastel placeholder. The photo IDs are in `src/data/` and `src/pages/`.
- **Testimonials** are labelled samples (`src/pages/Home.jsx`). Add real, approved ones or remove the section.
- **Privacy Policy and Terms** are drafts. Have a legal adviser review them.
- **Social links**: add URLs in `src/data/company.js`. Empty ones are hidden.
- **Service wording** (`src/data/services.js`): confirm that every feature and FAQ answer is something you offer.

## Forms

The forms validate the input, then open WhatsApp or the visitor's email app with the message filled in.
The visitor presses send there.

## Notes

- Company details, highlights, technologies and industries: `src/data/company.js`.
- Body text uses a darker grey than #94A3B8 so that it stays readable.
