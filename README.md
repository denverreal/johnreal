# johnreal.com — John Real Home Tech

One-page static site for **John Real Home Tech**, a residential IT services company in Whitefish, MT installing home networks, whole-home WiFi, security cameras, security/access systems and smart home tech across the Flathead Valley.

Plain HTML/CSS/JS — no build step. Ready for GitHub Pages.

## Files
- `index.html` — the page
- `styles.css` — all styles
- `script.js` — mobile menu, scroll animations, contact form behavior, footer year
- `assets/logo.svg` (dark, for light backgrounds), `assets/logo-light.svg` (light, for dark backgrounds), `assets/logo-mark.svg` (icon / favicon)
- `CNAME` — custom domain for GitHub Pages

## Placeholders to replace before launch
1. **Phone** `(406) 555-0148` — in `index.html` (contact section, twice: display text and `tel:` link).
2. **Email** `hello@johnreal.com` — in `index.html` (contact section). Make sure this mailbox exists.
3. **Contact form** — front-end only. It shows a "thanks" message and sends nothing. To make it work:
   - **Formspree:** create a form at formspree.io, then in `index.html` change the form tag to
     `<form class="contact-form" id="contact-form" action="https://formspree.io/f/YOUR_ID" method="POST">`
     and in `script.js` delete the contact-form block (or replace it with a `fetch` to that URL).
   - **Netlify Forms** (if you host on Netlify instead): add `data-netlify="true"` and `name="contact"` to the form tag and remove the JS submit handler.
4. **Photos** — the site uses illustrations only (no stock photos). Real install photos (clean racks, ceiling access points, camera placements) would be a strong addition once you have them.

Deliberately left out: reviews/testimonials, years in business, project counts, certifications and pricing — add only real ones.

**Worth checking:** Montana may require a license for low-voltage / alarm system installation, and you'll likely want liability insurance. Confirm with the state before advertising security system installs.

## Publish on GitHub Pages
1. Create a GitHub repo (e.g. `johnreal-site`) and upload all files in this folder (keep the `assets` folder).
2. Repo **Settings → Pages** → Source: *Deploy from a branch* → `main` / root → Save.
3. In Settings → Pages, confirm the custom domain shows `johnreal.com`.
4. At your domain registrar, add DNS records:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `YOUR-GITHUB-USERNAME.github.io`
5. Once DNS resolves (minutes to a few hours), tick **Enforce HTTPS** in Settings → Pages.

If the old deck-company site is already in a repo, just replace its files with these — the `CNAME` stays the same.
