# Gangster Barbershop: website

One-page website for **Gangster Barbershop** ([@gangsterbarbershop.ge](https://www.instagram.com/gangsterbarbershop.ge)), Tbilisi, Saburtalo, Ana Kalandadze St. 5.

**Live site:** https://akakispanderashvili.github.io/Phone-website-/

Plain HTML, CSS and vanilla JavaScript. There is no build step: open `index.html` in a browser and it works.

## Structure

```
index.html              page markup, SEO and Open Graph tags
404.html                "page not found" page
css/style.css           all styles (colors are CSS variables at the top)
js/config.js            EDITABLE CONTENT: services, barbers, prices, reviews, hours, contacts, gallery
js/i18n.js              all interface text in Georgian (ka) and English (en)
js/main.js              language switch, menu, animations, lightbox
assets/                 favicon, social preview image
  photos/hero.jpg       big photo at the top of the page
  photos/about.jpg      "Old-School Code" section
  photos/quote.jpg      background behind the quote
  photos/service-*.jpg  the 3 signature service cards
  photos/team/team-1..4.jpg
  photos/gallery/gallery-1..8.jpg
  favicon.svg, favicon-32.png, apple-touch-icon.png
  og-image.jpg          preview image for Instagram, Facebook and Messenger links (1200×630)
```

## Editing content

Almost everything you will want to change lives in **`js/config.js`**:

- **Services:** the 3 big cards: `name`, `desc`, `priceFrom`, `duration` and `image`.
- **Barbers:** `name`, `nickname`, `specialty` (in `ka` and `en`) and `image`.
- **Prices:** `name`, `note` and `price` (a number in GEL; the ₾ sign is added automatically).
- **Reviews:** paste real client reviews (`text`, `author`, `source`). While the list is empty, the section shows a "Been in our chair?" card linking to Instagram.
- **Hours:** `days` and `time`.
- **Gallery:** `src` and `caption`.
- **Contacts:** booking link, phone, Instagram and address.

Interface text (buttons, headings, the About story) is in **`js/i18n.js`**. Every key has a `ka` and an `en` version.

### Replacing photos

The easiest way: overwrite a file in `assets/photos/` with your own photo under the same name. Or put a new file there and change its path in `js/config.js` (hero, about and quote photos are in `index.html`).

Recommended sizes (the design is black & white, so convert photos to B&W or let Claude do it):

- Hero: landscape, at least 2000×1250 px.
- Team: portrait 4:5, at least 720×900 px.
- Services and about: portrait 4:5, at least 800×1000 px.
- Gallery: square, at least 1000×1000 px (photo 6 is shown wide, 2:1).

Compress JPGs before uploading (for example with squoosh.app) so the site stays fast on phones.

## Placeholders to replace

| What | Where |
| --- | --- |
| Barber names, nicknames and specialties (Giorgi "The Razor", Luka "The Don", Dato "The Boss", Nika "The Consigliere") | `js/config.js` → `barbers` |
| Team photos (stock photos of barbers, **replace with your real team before launch**) | `assets/photos/team/` |
| Service durations (45 / 30 / 60 min) and "from" prices | `js/config.js` → `services` |
| Reviews (empty until you add real ones) | `js/config.js` → `reviews` |
| All prices (40 / 25 / 60 / 35 / 25 / 30 / 30 / 50 ₾) | `js/config.js` → `prices` |
| Opening hours (Mon–Sat 10:00–21:00, Sun 11:00–20:00) | `js/config.js` → `hours` |
| Gallery, hero, about, quote and service photos (Unsplash stock) | `assets/photos/` and `js/config.js` → `gallery` |
| Kids-cut age limit ("Under 12") and the short price notes | `js/config.js` → `prices[].note` |
| About story, the three rules and the quote | `js/i18n.js` → `about.*`, `quote.*` |
| Georgian copy: ask a native speaker to proofread it | `js/i18n.js`, `js/config.js` |

The address, phone number, booking link and Instagram link are the real ones.

## Deployment (GitHub Pages)

GitHub Pages publishes the site straight from the `main` branch. There is no build step.

**One-time setup:** go to **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, then choose **Branch: `main`** and folder **`/ (root)`** and tap **Save**. After that, every change to `main` goes live within a minute or two at:

https://akakispanderashvili.github.io/Phone-website-/

If you later connect your own domain (for example `gangsterbarbershop.ge`), also update the `canonical`, `og:url` and `og:image` URLs in `index.html` and the paths in `404.html`.

## Language

Georgian is the default. Visitors can switch with the **ქარ / EN** buttons, and the choice is remembered. You can also link straight to English with `?lang=en`, for example in your Instagram bio.

## Credits

Photos are from [Unsplash](https://unsplash.com) and are free for commercial use under the [Unsplash License](https://unsplash.com/license), converted to black & white for this site. They are placeholders: replace them with photos of your own shop and team when you have them. Original Unsplash IDs: hero 1517832606299, about 1585747860715, quote 1519085360753, services 1622286342621 / 1532710093739 / 1599351431202, team 1598524374912 / 1622287162716 / 1567894340315 / 1593702288056, gallery 1503951914875 / 1512690459411 / 1541533848490 / 1592647420148 / 1621605815971 / 1596728325488 / 1621607512214 / 1506794778202. Fonts come from Google Fonts: Anton, Inter, Playfair Display and Noto Sans Georgian.
