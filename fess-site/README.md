# Fess Technical College Muyuka — Static Site Clone

Pixel-perfect static HTML/CSS/JS mirror of https://fess-technical-college.lovable.app/

Built from the actual source HTML, translating every Tailwind CSS class
to vanilla CSS with exact spacing, typography, and layout values.

## Structure

    fess-site/
    ├── index.html          Home
    ├── about.html           History
    ├── programs.html        Programs
    ├── admissions.html      Admissions
    ├── updates.html         Updates & News
    ├── support.html         Support / Pledge
    ├── projects.html        Upcoming Projects
    ├── contact.html         Contact / Map
    ├── css/style.css        All styles
    ├── js/main.js           Mobile menu + forms
    └── images/              (place workshop.jpg here)

## Download the hero image

    https://fess-technical-college.lovable.app/assets/workshop-Dyb10lf4.jpg

Save as images/workshop.jpg. The homepage has an onerror fallback
that loads it from the original URL if the local file is missing.

## Brand colors

The exact brand colors are defined in the original Lovable CSS bundle
which could not be fetched. The current values (--brand-primary and
--brand-secondary in css/style.css) are close approximations. If you
know the exact hex codes, update the two CSS variables at the top of
css/style.css and the rgba() references that use (22,101,52,...).

## Deploy

No build step. Drag to Netlify, push to GitHub Pages, or serve from
any web server.
