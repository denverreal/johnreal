# John Real Design and Build — Website

A one-page marketing site for a custom high-end deck design & build company in Whitefish, MT. Built as plain HTML/CSS/JS — no build step, no framework, ready to host on **GitHub Pages**.

## What's in here

```
index.html              The whole site (single page, anchor-linked sections)
assets/css/styles.css   All styling
assets/js/main.js       Nav, gallery filtering, lightbox, scroll reveals, demo contact form
assets/img/logo.svg     Full-color logo (dark text) for light backgrounds
assets/img/logo-light.svg  Cream/copper logo for dark backgrounds (used in header/footer)
assets/img/logo-mark.svg   Icon-only mark, used as the favicon
CNAME                   Custom domain file, currently set to johnreal.com
.nojekyll                Tells GitHub Pages to skip Jekyll processing
```

## Before you launch — things to swap out

This was built fast as a strong starting point, not a finished, launch-ready business site. A few things are placeholders on purpose:

1. **Photography.** Every photo in the hero, "Our Approach," and portfolio gallery is licensed stock photography from Unsplash, chosen to match the quality bar and mountain-modern style you're going for (similar tier to Malmquist Construction and Finmark Construction's work). None of it is an actual John Real Design and Build project. Swap these for real project photos as soon as you have them — the gallery grid and lightbox will work the same way with your own images, just replace the `src`/`data-full` URLs in `index.html`.
2. **Contact info.** Phone number `(406) 555-0148` and email `hello@johnreal.com` are placeholders — update them in `index.html` (they appear in the header, the contact section, and the footer) and in `CNAME`/meta tags if your domain changes.
3. **Contact form.** The form in the Contact section is front-end only — it doesn't send email anywhere. Right now, submitting it just shows an on-page "thanks" message (see `main.js`). To make it functional, the easiest options are:
   - [Formspree](https://formspree.io) — add `action="https://formspree.io/f/yourFormId"` and `method="POST"` to the `<form>` tag, no backend needed.
   - [Netlify Forms](https://docs.netlify.com/forms/setup/) — if you ever move hosting to Netlify instead of GitHub Pages, add `data-netlify="true"` to the form.
   - A serverless function (AWS Lambda, Cloudflare Worker, etc.) if you want full control.
4. **Testimonials / reviews.** Intentionally left out rather than filled with placeholder quotes — add real client testimonials once you have them.
5. **Business details.** No claims about years in business, project counts, or licensing are made anywhere on the site — add these once you have real numbers/credentials to point to.

## Hosting it on GitHub Pages

1. Create a new GitHub repository (public, since GitHub Pages on the free tier requires a public repo unless you're on GitHub Enterprise/Pro).
2. Push everything in this folder to the repository root:
   ```bash
   cd johnreal-design-build
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages**.
4. Under "Build and deployment," set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`. Save.
5. GitHub will publish the site at `https://<your-username>.github.io/<your-repo>/` within a minute or two.

### Using your own domain (johnreal.com)

The `CNAME` file in this repo is already set to `johnreal.com`, which is what GitHub Pages needs to serve the site on your own domain instead of the `github.io` address.

1. At your domain registrar (wherever `johnreal.com` is registered), add these DNS records:
   - Four `A` records for the apex domain (`johnreal.com`) pointing to GitHub's Pages IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - A `CNAME` record for `www` pointing to `<your-username>.github.io`.
2. Back in **Settings → Pages** on GitHub, enter `johnreal.com` as the custom domain and save (this is already staged via the `CNAME` file, but GitHub will confirm/verify it here).
3. Once DNS propagates (can take a few minutes to a few hours), check **Enforce HTTPS** in the same settings panel.

If you'd rather keep the free `github.io` URL for now, just delete the `CNAME` file and skip the DNS steps.

## Local preview

No build tools needed — just open `index.html` in a browser, or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing the content

Everything is in `index.html`, organized into clearly commented sections (`HEADER`, `HERO`, `INTRO / PHILOSOPHY`, `GALLERY`, `SERVICES`, `PROCESS`, `SERVICE AREA`, `CONTACT`, `FOOTER`). Colors, fonts, and spacing are controlled from CSS custom properties at the top of `assets/css/styles.css` under `:root` — change `--copper`, `--charcoal`, etc. there to shift the whole palette at once.
