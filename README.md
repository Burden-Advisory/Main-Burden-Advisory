# Burden Advisory

Website for Burden Advisory (Burden Enterprises, LLC): Technology & AI Consulting.
Static HTML, no dependencies, hosted on Netlify from `public/`.

## Edit and build
- Page content: `src/pages/*.html` (the header comment holds title and description).
- Header, footer, metadata and structured data: `build.js`.
- Styles and scripts: `public/assets/css`, `public/assets/js` (edit directly).
- Run `npm run check`, then commit both `src/` and the generated `public/` files.
  Netlify does not build; it serves what is committed.

## Publish an article
Copy `src/insights/_template.html`, drop the underscore, fill in a real date, run `npm run check`.

## Deploy
Netlify publishes the production branch (`master`). Review a preview before merging.
The contact form uses Netlify Forms (form name `contact`) and stays hidden unless
form detection is enabled and Netlify has processed the deploy.

## Content rules
No invented clients, testimonials, certifications or partner status. No published
prices. No employer names. List hands-on services only where the capability is proven.
