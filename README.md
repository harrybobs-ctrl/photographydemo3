# Multi-tenant photography demo website

A static, mobile-first website for Indian (Tamil Nadu) photography and videography studios.
One copy of the site serves every customer: each customer gets their own demo link, and the
pages fill in that customer's business name, city, phone, WhatsApp, email, address, areas served
and social links from one configuration file.

Plain HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no server. Works on GitHub Pages as-is.

## Publish on GitHub Pages

1. Create a repository (for example `photo-demo`) and upload everything in this folder, including the hidden `.nojekyll` file.
2. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. After a minute the site is live at `https://USERNAME.github.io/REPOSITORY-NAME/`.
4. Replace `USERNAME.github.io/REPOSITORY-NAME` in `assets/js/site-config.js` (`siteUrl`), `sitemap.xml` and `robots.txt` with your real address.

## Give each customer a unique demo link

Customers live in `assets/js/site-config.js` under `tenants`. The key is the customer's slug:

```text
https://USERNAME.github.io/REPOSITORY-NAME/?c=demo-chennai
https://USERNAME.github.io/REPOSITORY-NAME/?c=murugan-studio-madurai
https://USERNAME.github.io/REPOSITORY-NAME/?c=kovai-clicks
```

To add a customer, copy one entry, give it a new slug (lowercase, hyphens) and change the values:

| Field | Example |
|---|---|
| `businessName` | `"Sri Murugan Studio"` |
| `tagline` | `"Your Story, Our Frames"` |
| `photographerName` | `"Senthil Kumar"` |
| `phone`, `whatsapp` | digits with country code, `"919894012345"` |
| `email` | `"contact@studio.in"` |
| `address` | full street address |
| `city`, `state` | `"Madurai"`, `"Tamil Nadu"` |
| `areasServed` | `["Madurai", "Dindigul", "Theni"]` |
| `googleMapsUrl`, `facebook`, `instagram`, `youtube`, `pinterest` | full URLs |
| `since`, `celebrations`, `teamSize`, `awards` | optional numbers shown in the stats strips |

Anything left out falls back to `DEFAULT_TENANT` at the bottom of the file. A visitor's customer is
remembered while they move between pages, and every internal link keeps the `?c=` value.

## How it works

* Page text contains placeholders such as `{{business}}`, `{{city}}`, `{{phone}}`. `assets/js/main.js` reads the tenant and replaces them in text, alt text, titles, meta tags and JSON-LD.
* Links with `data-link="tel|wa|mail|maps|facebook|instagram|youtube|pinterest"` get the tenant's URLs.
* `data-areas` blocks are built from `areasServed`.
* Enquiry and "Check Your Date" forms open WhatsApp with the details pre-filled to the tenant's WhatsApp number.
* LocalBusiness + ProfessionalService schema is generated per tenant. Breadcrumb schema is on every page and FAQ schema only on pages with visible FAQs.

## Pages (top menu only)

`index.html` (Home), `weddings/`, `pre-wedding/`, `services/`, `reels/`, `films/`, `portfolio/` (dropdown items filter it: `portfolio/#weddings`, `#pre-wedding`, `#engagement`, `#baby-shower`, `#birthday`, `#puberty`), `about/`, `enquiry/`.
Also `privacy-policy/`, `terms-and-conditions/` (footer) and `404.html`.

## Images

All photos are free Unsplash images (Unsplash License), loaded in HD from the Unsplash CDN. `data/image-manifest.json`
lists every image by service category, the pages it is used on, and whether it is an exact match or the closest
available match (marked `closest:`). To use a customer's own photos, upload them to `assets/images/` and change the
paths in the pages, or swap the URLs listed in the manifest.

## Files

```text
index.html, 404.html, robots.txt, sitemap.xml, .nojekyll
about/ enquiry/ films/ portfolio/ pre-wedding/ reels/ services/ weddings/ privacy-policy/ terms-and-conditions/
assets/css/styles.css        shared styles
assets/css/responsive.css    breakpoints (320px → 1920px), safe-area insets
assets/js/site-config.js     CENTRAL CUSTOMER CONFIGURATION
assets/js/main.js            tenant loading, placeholders, schema, forms, modal
assets/js/navigation.js      sticky header, mobile drawer, dropdown
assets/js/gallery.js         portfolio filter + lightbox
data/services.json           services and their related pages
data/image-manifest.json     image-to-service map
```
