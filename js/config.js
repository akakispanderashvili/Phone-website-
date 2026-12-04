/* ==========================================================================
   GANGSTER BARBERSHOP: EDITABLE CONTENT
   --------------------------------------------------------------------------
   This is the ONE file to edit for services, barbers, prices, reviews,
   hours and contacts. Every text has a Georgian (ka) and an English (en)
   version. Photos live in /assets/photos. Replace a file there (keep the
   name) or point "image"/"src" to a new photo.
   Items marked  PLACEHOLDER  still need real data.
   ========================================================================== */
window.SITE_CONFIG = {
  /* ---- Contacts ---------------------------------------------------------- */
  bookingUrl: 'https://aichatbot.ge/book/gangster-barbershop',
  phone: '+995558121611',               // used for tel: links
  phoneDisplay: '+995 558 121 611',     // shown on the page
  instagram: 'https://www.instagram.com/gangsterbarbershop.ge',
  instagramHandle: '@gangsterbarbershop.ge',
  address: {
    ka: 'თბილისი, საბურთალო, ანა კალანდაძის ქ. 5',
    en: 'Tbilisi, Saburtalo, Ana Kalandadze St. 5',
  },
  mapQuery: 'Ana Kalandadze St 5, Tbilisi',

  /* ---- Opening hours (PLACEHOLDER) -------------------------------------- */
  hours: [
    { days: { ka: 'ორშაბათი – შაბათი', en: 'Monday – Saturday' }, time: '10:00 – 21:00' },
    { days: { ka: 'კვირა', en: 'Sunday' }, time: '11:00 – 20:00' },
  ],

  currency: '₾',

  /* ---- Signature services: the 3 big photo cards (PLACEHOLDER prices) ---- */
  services: [
    {
      name: { ka: 'თმის შეჭრა', en: 'Haircut' },
      desc: { ka: 'კონსულტაცია, შეჭრა, დაბანა და სტაილინგი. კლასიკა თუ ფეიდი, შენ ირჩევ.',
              en: 'Consultation, cut, wash and styling. Classic or fade, your call.' },
      priceFrom: 40, duration: { ka: '45 წთ', en: '45 min' },
      image: 'assets/photos/service-haircut.jpg',
    },
    {
      name: { ka: 'წვერის ფორმირება', en: 'Beard shaping' },
      desc: { ka: 'ფორმა, კონტური სამართებლით, ცხელი პირსახოცი, ზეთი და ბალზამი.',
              en: 'Shape, razor line-up, hot towel, oil and balm.' },
      priceFrom: 25, duration: { ka: '30 წთ', en: '30 min' },
      image: 'assets/photos/service-beard.jpg',
    },
    {
      name: { ka: 'სტილის შექმნა', en: 'Style creation' },
      desc: { ka: 'ახალი იმიჯი თავიდან ბოლომდე: თმა, წვერი და რჩევები ყოველდღიური მოვლისთვის.',
              en: 'A new look start to finish: hair, beard and advice for everyday care.' },
      priceFrom: 50, duration: { ka: '60 წთ', en: '60 min' },
      image: 'assets/photos/service-style.jpg',
    },
  ],

  /* ---- Full price list in GEL (PLACEHOLDER prices) ----------------------- */
  prices: [
    { name: { ka: 'თმის შეჭრა', en: 'Haircut' },
      note: { ka: 'კონსულტაცია, დაბანა, სტაილინგი', en: 'Consultation, wash & styling' }, price: 40 },
    { name: { ka: 'წვერის ფორმირება', en: 'Beard shaping' },
      note: { ka: 'კონტური, ზეთი, ბალზამი', en: 'Line-up, oil & balm' }, price: 25 },
    { name: { ka: 'თმა + წვერი', en: 'Haircut + Beard' },
      note: { ka: 'სრული პაკეტი', en: 'The full package' }, price: 60 },
    { name: { ka: 'პარსვა სამართებლით და ცხელი პირსახოცით', en: 'Hot towel straight-razor shave' },
      note: { ka: 'ძველი სკოლის რიტუალი', en: 'The old-school ritual' }, price: 35 },
    { name: { ka: 'მანქანით შეჭრა', en: 'Buzz cut' },
      note: { ka: 'ერთი სიგრძე, სუფთა ხაზები', en: 'One length, clean lines' }, price: 25 },
    { name: { ka: 'ბავშვის თმის შეჭრა', en: 'Kids cut' },
      note: { ka: '12 წლამდე', en: 'Under 12' }, price: 30 },
    { name: { ka: 'წვერის შეღებვა', en: 'Beard coloring' },
      note: { ka: 'ბუნებრივი ტონი', en: 'Natural-looking tone' }, price: 30 },
    { name: { ka: 'სტილის შექმნა', en: 'Style creation' },
      note: { ka: 'ახალი იმიჯი თავიდან ბოლომდე', en: 'A new look, start to finish' }, price: 50 },
  ],

  /* ---- Crew (PLACEHOLDER names, nicknames, specialties AND photos) -------
     The photos are stock images of barbers at work. Replace them with
     photos of your own team before launch (portrait 4:5, e.g. 900x1125). */
  barbers: [
    {
      name: { ka: 'გიორგი', en: 'Giorgi' },
      nickname: { ka: '„სამართებელი“', en: '“The Razor”' },
      specialty: { ka: 'სკინ-ფეიდი და სამართებლით მუშაობა', en: 'Skin fades & razor work' },
      image: 'assets/photos/team/team-1.jpg',
    },
    {
      name: { ka: 'ლუკა', en: 'Luka' },
      nickname: { ka: '„დონი“', en: '“The Don”' },
      specialty: { ka: 'წვერის ფორმირება და სკულპტურა', en: 'Beard shaping & sculpting' },
      image: 'assets/photos/team/team-2.jpg',
    },
    {
      name: { ka: 'დათო', en: 'Dato' },
      nickname: { ka: '„ბოსი“', en: '“The Boss”' },
      specialty: { ka: 'ტექსტურა და თანამედროვე ფორმები', en: 'Texture & modern shapes' },
      image: 'assets/photos/team/team-3.jpg',
    },
    {
      name: { ka: 'ნიკა', en: 'Nika' },
      nickname: { ka: '„კონსილიერი“', en: '“The Consigliere”' },
      specialty: { ka: 'კლასიკური და თანამედროვე სტილი', en: 'Classic & modern styling' },
      image: 'assets/photos/team/team-4.jpg',
    },
  ],

  /* ---- Reviews ------------------------------------------------------------
     Add REAL reviews from your clients (Google, Instagram comments, etc.).
     While this list is empty the section shows an "Been in our chair?" card
     that sends people to Instagram. Example of one entry:
     { text: { ka: '...', en: '...' }, author: 'Levan K.', source: 'Google' },
  */
  reviews: [],

  /* ---- Gallery (photos 1 and 6 are shown bigger on desktop) -------------- */
  gallery: [
    { src: 'assets/photos/gallery/gallery-1.jpg', caption: { ka: 'ცხელი პირსახოცი', en: 'Hot towel' } },
    { src: 'assets/photos/gallery/gallery-2.jpg', caption: { ka: 'სავარძელი', en: 'The chair' } },
    { src: 'assets/photos/gallery/gallery-3.jpg', caption: { ka: 'ფეიდი', en: 'The fade' } },
    { src: 'assets/photos/gallery/gallery-4.jpg', caption: { ka: 'ძველი სკოლა', en: 'Old school' } },
    { src: 'assets/photos/gallery/gallery-5.jpg', caption: { ka: 'იარაღები', en: 'The tools' } },
    { src: 'assets/photos/gallery/gallery-6.jpg', caption: { ka: 'წვერის რიტუალი', en: 'Beard ritual' } },
    { src: 'assets/photos/gallery/gallery-7.jpg', caption: { ka: 'ხელობა', en: 'The craft' } },
    { src: 'assets/photos/gallery/gallery-8.jpg', caption: { ka: 'შედეგი', en: 'The result' } },
  ],
};
