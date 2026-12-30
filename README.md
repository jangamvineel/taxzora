# Taxzora

Marketing site for Taxzora, a US individual tax preparation service.

Three pages, shared CSS and a small script. No framework, no package manager, no build
step: the files in this repository are the site. Vercel serves them as they are.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | About us |
| `contact.html` | Contact us |

## Structure

```
.
├── index.html
├── about.html
├── contact.html
├── vercel.json           clean URLs + basic security headers
├── robots.txt
├── sitemap.xml
└── assets
    ├── css/styles.css    all styling, mobile-first, single file
    ├── js/main.js        mobile nav, footer year, contact form handling
    ├── favicon.svg
    └── og-image.png      1200x630 social preview image
```

## Local preview

Any static server works. From the repository root:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Opening the HTML files directly with `file://` also
works, except that extensionless links such as `/about` need the server.

## Deploy on Vercel (one time)

1. In Vercel, choose **Add New → Project** and import this repository.
2. Framework preset: **Other**. Build command: none. Output directory: leave empty.
3. Deploy. Vercel gives you a `*.vercel.app` URL straight away.
4. In **Settings → Domains**, add `taxzora.com` and `www.taxzora.com` and follow the DNS
   records Vercel shows you.

Every push to the default branch deploys automatically from then on.

`vercel.json` sets `cleanUrls`, so `/about` and `/contact` work without the `.html`
suffix, and adds a few response headers. Delete it if you would rather not use it.

## Before the site goes live

Everything below is a placeholder or a claim that needs a real answer. None of it is
invented credentials or reviews; the site deliberately makes no claims about licences,
professional memberships, client numbers or outcomes.

| Where | What | Action |
| --- | --- | --- |
| Footer, Contact, FAQ, About | Phone number `(555) 012-3456` | Replace with the real number (also in the `tel:` link, which must be digits only) |
| Footer, Contact, About, FAQ | Email `hello@taxzora.com` | Confirm the address exists and is monitored |
| Contact, About, Footer | Opening hours "Monday to Friday, 9am to 6pm" | Set the real hours and time zone |
| Contact | "We aim to reply within one business day" | Confirm or change |
| About | "Who prepares your return" paragraph | State where the team is actually based, who prepares returns and what qualifications they hold |
| Everywhere | No preparer identification is shown | Add the preparer tax identification number (PTIN) and business details a filed return must carry, in the footer or on the About page |
| Home, About, Contact | "Secure upload link" / private document link | Point this at the real document portal once one exists |
| About, Home | Fee and turnaround wording ("quoted in writing", "a few business days") | Confirm these are the actual policies |
| `sitemap.xml`, `robots.txt`, canonical and Open Graph tags | `https://taxzora.com` | Change if the live domain differs |
| Contact form | Sends by opening the visitor's email client | See below to switch to a hosted endpoint |

## The contact form

The form has no backend. On submit, `assets/js/main.js` validates the fields and opens
the visitor's email client with the details filled in, addressed to the address in
`data-email` on the `<form>` element.

To collect submissions server-side instead, point the form at a form service:

1. Create a form at Formspree, Basin, Netlify Forms or similar and copy the endpoint URL.
2. In `contact.html`, change `<form id="contact-form" data-email="hello@taxzora.com" novalidate>`
   to `<form id="contact-form" action="https://your-endpoint" method="POST">`.
3. In `assets/js/main.js`, remove the `event.preventDefault()` line inside the submit
   handler so the browser posts the form normally (keep the validation above it).

## Editing

- Colours, type and spacing are CSS custom properties at the top of `assets/css/styles.css`.
- The header and footer are repeated in each page; change all three when you change one.
- Headings use the serif stack, body text the system sans stack. No web fonts are loaded,
  so pages render immediately and work offline.
