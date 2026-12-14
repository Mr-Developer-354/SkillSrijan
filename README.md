# Skill Srijan website

A multi-page static website (HTML, CSS, JavaScript). No build step and no dependencies.

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `company.html` | Company: aim, motto, vision, founders, team |
| `skill-clubs.html` | Skill Clubs |
| `products.html` | Products and kits |
| `services.html` | Services and trades |
| `gallery.html` | Gallery and achievements |
| `contact.html` | Contact form and details |
| `404.html` | Page not found |

## Where to edit content

Almost everything you will change is in **`assets/js/content.js`**:
- Site name, tagline, email, phone, address, social links
- Menu items
- Home page headline, intro and stats
- Aim, motto, vision, founders and team
- Skill clubs, products, services and gallery items
- Offers banner, contact form dropdown options

Edit the text between the quotes and keep the commas. The header, footer and cards update on every page.

Text that lives directly in a page (section headings and short intros) is in the HTML file for that page.

## Adding photos

1. Put the image in `assets/img/`, for example `workshop1.jpg`.
2. In `content.js`, set `image: "assets/img/workshop1.jpg"` on a gallery item.
3. For founders and team, set `photo` the same way.

## Adding a new club, product or service

Copy an existing entry in `content.js` and change the text. Cards are generated automatically.

## Contact form

The form works, but it does not send anything yet. To receive enquiries, set `data-endpoint` on the `<form id="contact-form">` element in `contact.html` to your form service URL (for example Formspree or Google Apps Script). The form then posts there.

## Fonts

Fonts load from Google Fonts, so the site needs an internet connection to show them.

## Run locally

Open `index.html` in a browser, or run:

    python3 -m http.server 8000

Then visit http://localhost:8000

## Folder layout

    index.html ... 404.html   pages
    assets/css/styles.css     design
    assets/js/content.js      YOUR CONTENT (edit this)
    assets/js/main.js         engine (no need to edit)
    assets/icons.svg          icon set
    assets/img/               photos and favicon
