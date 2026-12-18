# Gangster Barbershop: website

One-page website for **Gangster Barbershop** ([@gangsterbarbershop.ge](https://www.instagram.com/gangsterbarbershop.ge)), Tbilisi, Saburtalo, Ana Kalandadze St. 5.

**Live site:** https://akakispanderashvili.github.io/Phone-website-/

Plain HTML, CSS and vanilla JavaScript. There is no build step. Content is edited in an admin panel ([Pages CMS](https://pagescms.org)), described in Georgian below.

## ადმინ პანელი (მეპატრონისთვის)

ფასები, სერვისის ბარათები, ბარბერები, სამუშაო საათები, კონტაქტები და გალერეის ფოტოები იცვლება ადმინ პანელიდან, კოდის გარეშე. ადმინ პანელი არის **Pages CMS**: https://app.pagescms.org

ყოველი შენახვის შემდეგ საიტი თავისით განახლდება **1–2 წუთში**. თუ ცვლილება არ ჩანს, გვერდი განაახლეთ (ტელეფონზე: ჩამოსქროლეთ ზემოდან ქვემოთ).

### ერთჯერადი მომზადება (აკეთებს ის, ვისაც GitHub-ზე ეს რეპოზიტორია ეკუთვნის)

1. გახსენით https://app.pagescms.org და შედით **Sign in with GitHub**-ით.
2. დააყენეთ Pages CMS-ის GitHub App რეპოზიტორიაზე `akakispanderashvili/Phone-website-` (საიტი თავად შემოგთავაზებთ).
3. გახსენით პროექტი `Phone-website-`, ბრენჩი `main`.
4. მარცხნივ **Collaborators** → **Invite collaborator** → ჩაწერეთ მეპატრონის ელ-ფოსტა → **Send invitations**.

მეპატრონეს GitHub-ის ანგარიში არ სჭირდება.

### შესვლა ადმინში

1. გახსენით მოსაწვევი წერილი ელ-ფოსტაში და დააჭირეთ ბმულს (ან გახსენით https://app.pagescms.org).
2. აირჩიეთ **Continue with email** და ჩაწერეთ **იგივე ელ-ფოსტა**, რომელზეც მოსაწვევი მოვიდა. ელ-ფოსტაზე მოვა 6-ნიშნა კოდი: ჩაწერეთ.
3. აირჩიეთ პროექტი **Phone-website-**.
4. მარცხენა მენიუში გახსენით **საიტის შინაარსი**. ფოტოები ცალკე არის **ფოტოები**-ში.

ფორმაში სექციებია: **ფასები**, **სერვისის ბარათები**, **ბარბერები**, **სამუშაო საათები**, **კონტაქტები**, **გალერეა**. ჩანაწერზე დაჭერით ის იხსნება, გადათრევით იცვლება რიგითობა.

### როგორ შევცვალო ფასი

1. **საიტის შინაარსი** → **ფასები**.
2. გახსენით კატეგორია (მაგ. **თმა**), შემდეგ საჭირო მომსახურება (მაგ. **ფეიდი**).
3. ველში **ფასი (₾)** ჩაწერეთ ახალი ფასი, **მხოლოდ რიცხვი** (მაგ. `45`). ₾ ნიშანი თავისით ემატება.
4. საჭიროების შემთხვევაში შეცვალეთ **ხანგრძლივობა (წუთი)**.
5. დააჭირეთ **Save**-ს (ზემოთ მარჯვნივ).

ახალი მომსახურება: კატეგორიის სიის ბოლოში დააჭირეთ **Add item**-ს და შეავსეთ სახელი ქართულად და ინგლისურად, ფასი და წუთები. წასაშლელად ჩანაწერთან აირჩიეთ **Remove item**.

თუ სერვისის დიდ ბარათზე ფასი „-დან" უნდა შეიცვალოს (მაგ. „30 ₾-დან"), ის ცალკეა: **სერვისის ბარათები** → ბარათი → **ფასი „-დან" (₾)**.

> ფასები ჯავშნის გვერდზეც არის (aichatbot.ge): იქაც ერთნაირად შეცვალეთ.

### როგორ შევცვალო ფოტო

1. **საიტის შინაარსი** → **ბარბერები**, **გალერეა** ან **სერვისის ბარათები**.
2. გახსენით საჭირო ჩანაწერი და ველში **ფოტო** დააჭირეთ ფოტოს.
3. აირჩიეთ **Upload**, ატვირთეთ ფოტო კომპიუტერიდან ან ტელეფონიდან და მონიშნეთ ის. (ან აირჩიეთ უკვე ატვირთული ფოტო.)
4. გალერეაში შეცვალეთ **წარწერაც**, ქართულად და ინგლისურად.
5. დააჭირეთ **Save**-ს.

ახალი ფოტო გალერეაში: **გალერეა** → **Add item**. კომპიუტერზე 1-ლი და მე-6 ფოტო უფრო დიდია, ხოლო რიგები ლამაზად ივსება 8 ან 12 ფოტოთი.

ფოტოს რჩევები:

- ფორმატი: JPG, PNG ან WEBP, მაქსიმუმ 5 MB. ტელეფონის ფოტოები ჯობია ჯერ შეკუმშოთ (მაგ. https://squoosh.app), რომ საიტი სწრაფად ჩაიტვირთოს.
- ბარბერი: ვერტიკალური (4:5), მინიმუმ 720×900. საიტზე ავტომატურად შავ-თეთრად ჩანს.
- გალერეა: კვადრატული, მინიმუმ 1000×1000. სერვისის ბარათი: ვერტიკალური (4:5), მინიმუმ 800×1000.
- საიტის დიზაინი შავ-თეთრია. გალერეისა და სერვისის ფოტოები ისე გამოჩნდება, როგორც ატვირთავთ, ამიტომ ფერადი ფოტო ჯობია ჯერ შავ-თეთრად გადააკეთოთ.

### სხვა ცვლილებები

- **სამუშაო საათები**: დღეები (ქართულად/ინგლისურად) და საათები, მაგ. `10:00 – 21:00`.
- **კონტაქტები**: ტელეფონი (ისე, როგორც საიტზე უნდა ჩანდეს), ჯავშნის ბმული, Instagram-ის ბმული, მისამართი და მისამართი რუკისთვის.
- **ბარბერები**: სახელი, ზედმეტსახელი (არასავალდებულო), სპეციალობა, ფოტო. ახალი ბარბერი: **Add item**.

ყოველი ცვლილება ინახება GitHub-ზე, ამიტომ ნებისმიერი შეცდომის გასწორება და ძველი ვერსიის დაბრუნება ყოველთვის შეიძლება.


## Structure

```
index.html              page markup, SEO and Open Graph tags
404.html                "page not found" page
content/site.json       EDITABLE CONTENT: prices, services, barbers, hours, contacts, gallery
.pages.yml              admin panel (Pages CMS) forms for content/site.json; uploads go to assets/photos/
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

The owner edits content in the admin panel (see the Georgian guide above). Everything it edits lives in **`content/site.json`**, which you can also edit by hand:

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
