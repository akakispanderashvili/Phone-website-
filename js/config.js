/* ==========================================================================
   GANGSTER BARBERSHOP: EDITABLE CONTENT
   --------------------------------------------------------------------------
   This is the ONE file to edit for services, barbers, prices,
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

  /* ---- Signature services: the 3 big photo cards ------------------------- */
  services: [
    {
      name: { ka: 'თმის შეჭრა', en: 'Haircut' },
      desc: { ka: 'ფეიდი, ტეიპერი, კლასიკური თუ თანამედროვე: მოკლე თმიდან გრძელამდე.',
              en: 'Fade, taper, classic or modern, from short hair to long.' },
      priceFrom: 30, duration: { ka: '30–60 წთ', en: '30–60 min' },
      image: 'assets/photos/service-haircut.jpg',
    },
    {
      name: { ka: 'წვერის ფორმირება', en: 'Beard shaping' },
      desc: { ka: 'კლასიკური, სრული თუ მოკლე წვერი, წვერის ფეიდი ან მსუბუქი ჯაგარი.',
              en: 'Classic, full or short beard, beard fade or light stubble.' },
      priceFrom: 20, duration: { ka: '15–40 წთ', en: '15–40 min' },
      image: 'assets/photos/service-beard.jpg',
    },
    {
      name: { ka: 'კომბო', en: 'Combos' },
      desc: { ka: 'თმა და წვერი ერთად, ვაქსინგით, ნიღბით ან სრული მომსახურებით.',
              en: 'Hair and beard together, with waxing, a face mask or the full service.' },
      priceFrom: 45, duration: { ka: '30–90 წთ', en: '30–90 min' },
      image: 'assets/photos/service-style.jpg',
    },
  ],

  /* ---- Full price list in GEL, grouped like the booking page ------------
     Copied from aichatbot.ge/book/gangster-barbershop. "minutes" is the
     duration. Keep this in sync when prices change there. */
  prices: [
    {
      category: { ka: 'თმა', en: 'Hair' },
      items: [
        { name: { ka: 'ფეიდი', en: 'Fade' }, price: 40, minutes: 40 },
        { name: { ka: 'ტეიპერი', en: 'Taper' }, price: 35, minutes: 30 },
        { name: { ka: 'თანამედროვე', en: 'Modern cut' }, price: 45, minutes: 50 },
        { name: { ka: 'კლასიკური', en: 'Classic cut' }, price: 45, minutes: 50 },
        { name: { ka: 'მოკლე', en: 'Short cut' }, price: 30, minutes: 30 },
        { name: { ka: 'გრძელი', en: 'Long hair' }, price: 50, minutes: 60 },
      ],
    },
    {
      category: { ka: 'წვერი', en: 'Beard' },
      items: [
        { name: { ka: 'კლასიკური წვერი', en: 'Classic beard' }, price: 35, minutes: 35 },
        { name: { ka: 'სრული წვერი', en: 'Full beard' }, price: 40, minutes: 40 },
        { name: { ka: 'მოკლე წვერი', en: 'Short beard' }, price: 25, minutes: 20 },
        { name: { ka: 'წვერის ფეიდი', en: 'Beard fade' }, price: 30, minutes: 30 },
        { name: { ka: 'მსუბუქი ჯაგარი', en: 'Light stubble' }, price: 20, minutes: 15 },
      ],
    },
    {
      category: { ka: 'ბავშვები', en: 'Kids' },
      items: [
        { name: { ka: 'ბავშვის შეჭრა 0–5 წელი', en: 'Kids cut, ages 0–5' }, price: 40, minutes: 40 },
        { name: { ka: 'ბავშვის შეჭრა 6–12 წელი', en: 'Kids cut, ages 6–12' }, price: 40, minutes: 40 },
        { name: { ka: 'ბავშვის შეჭრა 13–17 წელი', en: 'Kids cut, ages 13–17' }, price: 40, minutes: 40 },
      ],
    },
    {
      category: { ka: 'კომბო', en: 'Combos' },
      items: [
        { name: { ka: 'თმა, წვერი და ვაქსინგი', en: 'Hair, beard & waxing' }, price: 90, minutes: 90 },
        { name: { ka: 'თმა, წვერი და ნიღაბი', en: 'Hair, beard & face mask' }, price: 90, minutes: 90 },
        { name: { ka: 'წვერი, ვაქსინგი და ნიღაბი', en: 'Beard, waxing & face mask' }, price: 70, minutes: 60 },
        { name: { ka: 'სრული მომსახურება', en: 'Full service' }, price: 100, minutes: 90 },
        { name: { ka: 'თმის გადაპარსვა და წვერის მოწესრიგება', en: 'Head shave & beard trim' }, price: 50, minutes: 40 },
        { name: { ka: 'თმის გადაპარსვა და წვერის გადაპარსვა', en: 'Head shave & beard shave' }, price: 45, minutes: 30 },
        { name: { ka: 'თმის შეჭრა + წვერის მოწესრიგება', en: 'Haircut + beard trim' }, price: 70, minutes: 60 },
        { name: { ka: 'თმის გადაპარსვა', en: 'Head shave' }, price: 25, minutes: 15 },
        { name: { ka: 'ცვილი', en: 'Waxing' }, price: 15, minutes: 10 },
        { name: { ka: 'წარბები', en: 'Eyebrows' }, price: 10, minutes: 10 },
      ],
    },
  ],

  /* ---- Crew ------------------------------------------------------------
     "nickname" is optional (leave it '' to hide it). Photos: portrait 4:5.
     Add a "specialty" per barber when you have it. */
  barbers: [
    {
      name: { ka: 'თემური', en: 'Temuri' },
      nickname: { ka: '', en: '' },
      specialty: { ka: 'ბარბერი', en: 'Barber' },
      image: 'assets/photos/team/temuri.jpg',
    },
    {
      name: { ka: 'თენგო', en: 'Tengo' },
      nickname: { ka: '', en: '' },
      specialty: { ka: 'ბარბერი', en: 'Barber' },
      image: 'assets/photos/team/tengo.jpg',
    },
    {
      name: { ka: 'როლანდი', en: 'Rolandi' },
      nickname: { ka: '', en: '' },
      specialty: { ka: 'ბარბერი', en: 'Barber' },
      image: 'assets/photos/team/rolandi.jpg',
    },
  ],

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
