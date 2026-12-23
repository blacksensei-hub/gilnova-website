# Gilnova Properties: website (v1)

A multi-page marketing and listings site for Gilnova Properties, a real estate sales and rentals business in Ghana. Plain HTML, CSS and JavaScript. No build step: the `site/` folder is the whole website.

## What's here

```
GILNOVA/
├── site/                  THE WEBSITE (this is what gets uploaded)
│   ├── index.html         Home: hero search, featured listings, services, FAQ, brief form
│   ├── listings.html      All properties, with filters kept in the address bar
│   ├── property.html      One property (property.html?ref=GL-101): gallery, details, viewing form
│   ├── services.html      Every service in six groups, each linking to the brief form
│   ├── about.html         About, mission, vision (from the business profile)
│   ├── contact.html       WhatsApp, phone, email, brief form
│   └── assets/
│       ├── css/site.css   All styling (colours and fonts are at the top)
│       ├── js/data.js     Settings and EVERY LISTING. Edit this to add or change properties.
│       ├── js/site.js     Shared behaviour: header, menu, motion, forms
│       ├── js/listings.js Filters
│       ├── js/property.js Property page and photo viewer
│       └── img/brand/     Logo, favicons, share image
├── src/partials/          Shared header, footer, head and brief form
├── tools/stamp.mjs        Copies the partials into every page and versions the CSS/JS links
├── tools/serve.py         Local preview server
├── vercel.json            Hosting settings: publish the site/ folder only
├── docs/
│   ├── design-package.md  Every design decision and line of copy
│   └── content-to-confirm.md  What the client still needs to confirm or send
├── assets/brand/          The client's original logo and business profile
├── BRAND.md, CREDITS.md
```

## Preview it

- Quick look: double-click `site/index.html`.
- Proper preview (recommended): run the preview server from the GILNOVA folder, then open http://localhost:5180. It tells the browser not to keep old copies, so a reload always shows the latest version.

```powershell
python tools/serve.py
```

Every stylesheet and script link carries a version tag (`site.css?v=...`) made from the file's contents by `node tools/stamp.mjs`. Run the stamp step after changing the CSS or JavaScript too, so browsers (and the client's visitors after an update) fetch the new file instead of an old saved one.

## Common changes

- **Add or edit a listing:** open `site/assets/js/data.js`, copy one listing block and change it. Each listing needs a unique `ref` (GL-111 and so on). For real photos, put them in `site/assets/img/listings/` and use `{ src: "assets/img/listings/your-photo.jpg", alt: "..." }`. Then run the stamp step below, so returning visitors get the new listings straight away.
- **Turn off sample mode** once real listings are in: `sampleMode: false` in `data.js`.
- **Change the WhatsApp number or phones:** `business` at the top of `data.js`, and the links in `src/partials/` (then run the stamp step below).
- **Change the header, footer or brief form, the stylesheet or any script:** edit the file, then run:

```powershell
node tools/stamp.mjs
```

## How enquiries work

There's no server, so every form opens WhatsApp with the visitor's details already typed into a message to the business number. Nothing is stored on the website. To also receive enquiries by email later, add a form service (for example Formspree).

## Hosting

The site is live on Vercel at https://gilnovaproperties.vercel.app. Every push to `main` publishes it again automatically. `vercel.json` tells Vercel to publish only the `site/` folder, and there's no build step.

To move to another address, such as the client's own domain, replace `https://gilnovaproperties.vercel.app` in `src/partials/head.html` and in every page in `site/` (og tags, canonical links, JSON-LD), run `node tools/stamp.mjs`, then commit and push.

## Still to do

- A scroll-scrubbed hero film, once the client approves it. Concepts are in `docs/design-package.md`, section 5.
- Real listings and photos, social handles and the office address: see `docs/content-to-confirm.md`.
