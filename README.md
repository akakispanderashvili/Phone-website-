# Gangster Barbershop: website

One-page website for **Gangster Barbershop** ([@gangsterbarbershop.ge](https://www.instagram.com/gangsterbarbershop.ge)), Tbilisi, Saburtalo, Ana Kalandadze St. 5.

**Live site:** https://akakispanderashvili.github.io/Phone-website-/

Plain HTML, CSS and vanilla JavaScript. There is no build step. Content is edited in a visual admin panel at [`/admin/`](https://akakispanderashvili.github.io/Phone-website-/admin/) (or in [Pages CMS](https://pagescms.org)), described in Georgian below.

## ადმინ პანელი (მეპატრონისთვის)

**ადმინი:** https://akakispanderashvili.github.io/Phone-website-/admin/

ადმინში საიტი ზუსტად ისე ჩანს, როგორც სტუმრებისთვის. **დააჭირეთ იმას, რისი შეცვლაც გინდათ**: ფასს, სერვისის ბარათს, ბარბერს, გალერეის ფოტოს, ტელეფონს ან საათებს. ქვემოთ (კომპიუტერზე მარჯვნივ) გაიხსნება ფორმა და ცვლილება საიტზე მაშინვე ჩანს. რაც ახლა იცვლება, მონიშნულია წარწერით „ახლა იცვლება". ზედა ღილაკებითაც შეიძლება სექციის გახსნა: **სერვისები · ფასები · გუნდი · გალერეა · კონტაქტი და საათები**.

ბოლოს დააჭირეთ **გამოქვეყნებას** (ზემოთ მარჯვნივ). ციფრი ღილაკზე აჩვენებს, რამდენი სექცია შეიცვალა. საიტზე ცვლილება **1–2 წუთში** გამოჩნდება. სანამ გამოაქვეყნებთ, ცვლილებები ამ მოწყობილობაზე ინახება: ფანჯარა შემთხვევით რომ დაიხუროს, შემდეგ ჯერზე აღდგენას შემოგთავაზებთ.

### ერთჯერადი მომზადება: შესვლის გასაღები

გასაღებს ერთხელ ქმნის ის, ვისაც GitHub-ზე საიტი ეკუთვნის:

1. GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. **Repository access**: **Only select repositories** → `Phone-website-`.
3. **Permissions** → **Contents**: **Read and write**. სხვა არაფერი.
4. აირჩიეთ ვადა (**Expiration**), დააჭირეთ **Generate token** და დააკოპირეთ `github_pat_…`.
5. მეპატრონის ტელეფონზე გახსენით ადმინი, ჩასვით გასაღები, დატოვეთ მონიშნული **დამახსოვრება ამ მოწყობილობაზე** და დააჭირეთ **შესვლას**. შემდეგ ჯერზე ადმინი პირდაპირ გაიხსნება.

გასაღებით მხოლოდ ამ საიტის ფაილების შეცვლა შეიძლება. არავის გაუზიაროთ. თუ ვადა გაუვიდა ან ტელეფონი დაიკარგა, GitHub-ზე წაშალეთ ძველი და შექმენით ახალი. ადმინიდან გასასვლელად: **⋯** → **გასვლა**.

გასაღების გარეშე შეგიძლიათ დააჭიროთ **მხოლოდ დათვალიერებას**: ყველაფერს ნახავთ და სცდით, მაგრამ შენახვა არ მოხდება.

### როგორ შევცვალო ფასი

1. გახსენით ადმინი და ჩამოსქროლეთ **„სრული ფასების"** სიამდე (ან დააჭირეთ ზემოთ **ფასები**).
2. დააჭირეთ საჭირო ფასს, მაგ. **ფეიდი … 40 ₾**. გაიხსნება მისი ფორმა.
3. ველში **ფასი** ჩაწერეთ ახალი რიცხვი, მაგ. `45`. ₾ ნიშანი თავისით ემატება. საჭიროებისას შეცვალეთ **წუთი**.
4. დააჭირეთ **მზადაა**, შემდეგ **გამოქვეყნებას**.

ახალი მომსახურება: კატეგორიის ბოლოში **+ მომსახურების დამატება**. რიგითობა: ისრები **↑ ↓**. წაშლა: **🗑** (შემთხვევით წაშლის შემთხვევაში დააჭირეთ **დაბრუნებას**).

სერვისის დიდ ბარათზე ფასი „-დან" (მაგ. „30 ₾-დან") ცალკეა: დააჭირეთ თვითონ ბარათს.

> ფასები ჯავშნის გვერდზეც არის (aichatbot.ge): იქაც ერთნაირად შეცვალეთ.

### როგორ შევცვალო ფოტო

1. დააჭირეთ ფოტოს საიტზე: ბარბერს, გალერეის ფოტოს ან სერვისის ბარათს.
2. ფორმაში დააჭირეთ **ფოტოს შეცვლას** და აირჩიეთ ფოტო ტელეფონიდან ან კომპიუტერიდან.
3. ფოტო თავისით მცირდება და იკუმშება (საიტი სწრაფი რჩება). გალერეისა და სერვისების ფოტო ავტომატურად შავ-თეთრი ხდება, როგორც საიტის დიზაინი; ფერადი თუ გინდათ, მოხსენით **შავ-თეთრად**.
4. გალერეაში ჩაწერეთ **წარწერაც**, ქართულად და ინგლისურად.
5. **მზადაა** → **გამოქვეყნება**.

ახალი ფოტო გალერეაში: **გალერეა** → **+ ფოტოს დამატება**. კომპიუტერზე 1-ლი და მე-6 ფოტო უფრო დიდია, ხოლო რიგები ლამაზად ივსება 8 ან 12 ფოტოთი.

ფოტოს რჩევები: ბარბერი და სერვისის ბარათი ვერტიკალური (4:5), გალერეა კვადრატული. ფოტო ფორმაში იმავე ფორმით ჩანს, როგორც საიტზე.

### სხვა

- **ინგლისური ვერსია:** ზემოთ **ქარ / EN**, რომ ნახოთ, როგორ გამოიყურება საიტი ინგლისურად. ყველა ტექსტს ორი ველი აქვს: **ქარ** და **EN**.
- **ცვლილებების გაუქმება:** **⋯** → **ცვლილებების გაუქმება** (დაბრუნდება ის, რაც ახლა საიტზეა).
- **თუ ორ მოწყობილობაზე ერთდროულად რედაქტირებთ**, ადმინი გაგაფრთხილებთ და გკითხავთ, რომელი ვერსია დატოვოს.
- ყოველი გამოქვეყნება GitHub-ზე ინახება, ამიტომ ნებისმიერი შეცდომის გასწორება და ძველი ვერსიის დაბრუნება ყოველთვის შეიძლება.

### სათადარიგო ადმინი: Pages CMS

იგივე შინაარსის შეცვლა შეიძლება https://app.pagescms.org-დანაც (ჩვეულებრივი ფორმები, საიტის სახის გარეშე). შესვლა: GitHub-ით, ან ელ-ფოსტით, თუ რეპოზიტორიის მფლობელმა **Collaborators**-იდან მოგიწვიათ. პროექტი **Phone-website-** → **საიტის შინაარსი**.

## Structure

```
index.html              page markup, SEO and Open Graph tags
404.html                "page not found" page
content/site.json       EDITABLE CONTENT: prices, services, barbers, hours, contacts, gallery
admin/                  visual admin panel: index.html, admin.css, admin.js, preview.css
.pages.yml              backup admin (Pages CMS) forms for content/site.json; uploads go to assets/photos/
css/style.css           all styles (colors are CSS variables at the top)
js/content-fallback.js  safety-net copy of content/site.json (do not edit by hand)
js/i18n.js              all interface text in Georgian (ka) and English (en)
js/main.js              loads content/site.json, language switch, menu, animations, lightbox
tools/update-fallback.js  regenerates js/content-fallback.js from content/site.json
assets/                 favicon, social preview image
  photos/hero.jpg       big photo at the top of the page
  photos/service-*.jpg  the 3 signature service cards
  photos/team/          temuri.jpg, tengo.jpg, rolandi.jpg
  photos/gallery/gallery-1..8.jpg
  favicon.svg, favicon-32.png, apple-touch-icon.png
  og-image.jpg          preview image for Instagram, Facebook and Messenger links (1200×630)
```

## Editing content

The owner edits content in the admin panel (see the Georgian guide above).

**How `/admin/` works.** It loads the real page in a frame (`index.html?admin=1`); in that mode `js/main.js` doesn't fetch `site.json` and exposes `window.GangsterSite.render(content)`, so the preview is drawn by the site's own code. `admin/preview.css` adds the edit outlines and badges. Publishing uses the GitHub REST API with a fine-grained token (Contents: read and write, this repository only) and makes **one commit** on `main` with `content/site.json`, a regenerated `js/content-fallback.js` and any new photos (resized in the browser, saved as `assets/photos/{team,gallery,services}/…jpg`). Before committing it checks that `site.json` hasn't changed since it was loaded. Unpublished drafts are kept in `localStorage`. The token is stored in the browser (`localStorage`, or `sessionStorage` if "remember" is unticked); note that every GitHub Pages site of the same account shares the `akakispanderashvili.github.io` origin. The repository owner, branch and paths are at the top of `admin/admin.js`. Everything it edits lives in **`content/site.json`**, which you can also edit by hand:

- **prices:** grouped by `category`; each item has `name`, `price` (GEL; the ₾ sign is added automatically) and `minutes` (leave empty to hide). Copied from the booking page: keep them in sync.
- **services:** the 3 big cards: `name`, `desc`, `priceFrom` (the cheapest price in that group), `duration` and `image`.
- **barbers:** `name`, `nickname` (optional), `specialty` and `image`.
- **hours:** `days` and `time`.
- **contacts:** `phone` (as shown; the `tel:` link keeps only `+` and digits), `bookingUrl`, `instagram` (the `@handle` is taken from the link), `address` and `mapQuery` (what Google Maps searches for).
- **gallery:** `image` and `caption`.

Every text has a `ka` and an `en` version. Photo paths are relative (`assets/photos/...`) so they work under `/Phone-website-/`.

`js/main.js` fetches `content/site.json` with `cache: 'no-cache'`, so edits show up as soon as GitHub Pages has published them. If the file can't be loaded (for example when `index.html` is opened straight from disk) or a section is missing, the page uses `js/content-fallback.js` instead, so it never shows empty sections. That file is a snapshot: after larger content changes, refresh it with `node tools/update-fallback.js` and commit.

Interface text (buttons, headings, the About story) is in **`js/i18n.js`**. Every key has a `ka` and an `en` version.

When you change CSS or JS, bump the `?v=` number on the `<link>` and `<script>` tags in `index.html` so phones don't keep the old cached file. `content/site.json` doesn't need this.

### Replacing photos

In the admin panel, or by hand: overwrite a file in `assets/photos/` with your own photo under the same name, or add a new file there and change its path in `content/site.json` (the hero photo is in `index.html`).

Recommended sizes (the design is black & white; team photos are turned B&W by CSS, the others should be converted before upload):

- Hero: landscape, at least 2000×1250 px.
- Team: portrait 4:5, at least 720×900 px.
- Services: portrait 4:5, at least 800×1000 px.
- Gallery: square, at least 1000×1000 px (photo 6 is shown wide, 2:1).

Compress JPGs before uploading (for example with squoosh.app) so the site stays fast on phones.

## Placeholders to replace

| What | Where |
| --- | --- |
| Barber specialties (currently just "Barber") and optional nicknames | admin panel → ბარბერები (`content/site.json` → `barbers`) |
| Opening hours (Mon–Sat 10:00–21:00, Sun 11:00–20:00) | admin panel → სამუშაო საათები (`hours`) |
| Gallery, hero and service photos (Unsplash stock) | admin panel → გალერეა / სერვისის ბარათები; hero: `assets/photos/hero.jpg` |
| Georgian copy: ask a native speaker to proofread it | `js/i18n.js`, `content/site.json` |

The address, phone number, booking link and Instagram link are the real ones.

## Deployment (GitHub Pages)

GitHub Pages publishes the site straight from the `main` branch. There is no build step.

**One-time setup:** go to **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, then choose **Branch: `main`** and folder **`/ (root)`** and tap **Save**. After that, every change to `main` goes live within a minute or two at:

https://akakispanderashvili.github.io/Phone-website-/

If you later connect your own domain (for example `gangsterbarbershop.ge`), also update the `canonical`, `og:url` and `og:image` URLs in `index.html` and the paths in `404.html`.

The phone, address and booking link also appear in the static HTML (as a no-JavaScript fallback) and in the search-engine data (`application/ld+json`) in `index.html`. The admin panel updates what visitors see; if the phone or address changes for good, update those spots in `index.html` too.

## Language

Georgian is the default. Visitors can switch with the **ქარ / EN** buttons, and the choice is remembered. You can also link straight to English with `?lang=en`, for example in your Instagram bio.

## Credits

Photos are from [Unsplash](https://unsplash.com) and are free for commercial use under the [Unsplash License](https://unsplash.com/license), converted to black & white for this site. They are placeholders: replace them with photos of your own shop when you have them. The team photos are the shop's own. Original Unsplash IDs: hero 1517832606299, services 1622286342621 / 1532710093739 / 1599351431202, gallery 1503951914875 / 1512690459411 / 1541533848490 / 1592647420148 / 1621605815971 / 1596728325488 / 1621607512214 / 1506794778202. Fonts come from Google Fonts: Anton, Inter and Noto Sans Georgian.
