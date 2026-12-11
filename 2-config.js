/* ============================================================
   ملف المحتوى — كل ما يتغيّر من محل إلى آخر موجود هنا.
   غيّر القيم التالية فقط، واترك index.html كما هو.
   كل نص يُكتب على الشكل: ["بالعربية", "en français"]
   ============================================================ */

window.SITE = {

  /* ---------- 1. الهوية ---------- */
  brand: {
    latin: "Dar Bahri",                 // اسم المحل بالحروف اللاتينية
    full: "Dar Bahri",            // الاسم الكامل (يظهر في أعلى الصفحة)
    sub: ["مطعم سمك · بني ملال", "Poisson · Béni Mellal"]
  },
  badge: ["موقع تجريبي", "Site démo"],

  /* ---------- 2. الاتصال ---------- */
  phone: {
    display: "06 94 13 63 13",            // كما يظهر في الصفحة
    tel: "+212694136313",                 // الرقم بالصيغة الدولية (للاتصال)
    wa: "212694136313"                    // الرقم نفسه بدون + وبدون 0 (لواتساب)
  },

  /* ---------- 3. العنوان والخريطة ---------- */
  address: {
    line: ["شارع محمد الخامس، بني ملال", "Avenue Mohammed V, Béni Mellal"],
    note: ["قريب من وسط المدينة · على الشارع الرئيسي", "Près du centre-ville · sur la grande avenue"],
    mapQuery: "Avenue Mohammed V, Beni Mellal"   // ما يُبحث عنه في خرائط جوجل
  },

  /* ---------- 4. أوقات العمل ---------- */
  hours: [
    { days: ["من الاثنين إلى الجمعة", "Lundi – Vendredi"], time: "12:00 – 23:00" },
    { days: ["السبت والأحد", "Samedi – Dimanche"],         time: "12:00 – 00:00" }
  ],

  /* ---------- 5. أعلى الصفحة (Hero) ---------- */
  hero: {
    image: "hero.jpg",
    eyebrow: ["بني ملال · شارع محمد الخامس", "Béni Mellal · Avenue Mohammed V"],
    title: ["سمك طازج،<br><em>مشوي على الجمر</em>", "Poisson frais,<br><em>grillé au feu de bois</em>"],
    lede: [
      "من البحر إلى المائدة: سمك، وقمرون، وطاجين بحري، وكل شيء يُحضَّر عند الطلب.",
      "De la mer à la table : poisson, crevettes, tajine de la mer. Tout est préparé à la commande."
    ],
    note: ["مفتوح كل يوم · 12:00 – 23:00", "Ouvert tous les jours · 12:00 – 23:00"],
    ctaPrimary: ["اطلب أو احجز طاولة عبر واتساب", "Commander ou réserver sur WhatsApp"],
    ctaSecondary: ["تصفح قائمة الطعام", "Voir le menu"]
  },

  /* ---------- 6. ثلاث نقاط تحت الصورة ---------- */
  features: [
    {
      icon: "fish",
      h: ["سمك طازج كل يوم", "Poisson du jour"],
      p: ["نختار السمك في الصباح، دون تجميد.", "On choisit le poisson le matin même, pas de congélateur."]
    },
    {
      icon: "flame",
      h: ["يُحضَّر عند الطلب", "Préparé à la commande"],
      p: ["لا شيء مُعاد التسخين: يُعدّ الطبق بعد طلبك.", "Rien n'est réchauffé : on prépare à la commande."]
    },
    {
      icon: "people",
      h: ["للعائلة والأصدقاء", "En famille ou entre amis"],
      p: ["طاولات للجميع في جوّ هادئ ومريح.", "Des tables pour tous, dans une ambiance calme."]
    }
  ],

  /* ---------- 7. قائمة الطعام (بالصور) ---------- */
  menu: {
    kicker: ["قائمة الطعام", "La carte"],
    title: ["ما يقدمه المطعم اليوم", "Ce qu'il y a sur la table"],
    sub: [
      "سمك مشوي ومقلي، وطاجين بحري، ومقبلات، ويُقدَّم كل طبق مع الخبز والسلطة.",
      "Poisson grillé, frit, tajine de la mer, entrées et accompagnements."
    ],
    note: [
      "الأطباق والأسعار المعروضة نماذج للعرض — تُستبدل بقائمة المطعم الفعلية.",
      "Prix et plats donnés à titre d'exemple : la carte définitive se remplace par celle du restaurant."
    ],
    currency: "د.ه",
    categories: [
      {
        title: ["مقبلات وحساء", "Entrées & soupes"],
        items: [
          { n: ["شوربة سمك", "Soupe de poisson"], p: "15", img: "soup.jpg", d: ["حساء سمك بالطماطم والكزبرة.", "Bouillon de poisson, tomate, coriandre."] },
          { n: ["سلطة مغربية", "Salade marocaine"], p: "20", d: ["طماطم، وفلفل، وبصل، وتونة.", "Tomate, poivron, oignon, thon."] },
          { n: ["قمرون بالثوم", "Crevettes à l'ail"], p: "45", d: ["مقلي بزيت الزيتون والثوم.", "Sautées à l'huile d'olive et à l'ail."] }
        ]
      },
      {
        title: ["من البحر", "De la mer"],
        items: [
          { n: ["سمك مشوي على الجمر", "Poisson grillé"], p: "70", img: "hero.jpg", d: ["حسب الوزن، يُقدَّم مع الخبز والسلطة.", "Selon le poids, servi avec pain et salade."] },
          { n: ["سمك مقلي", "Poisson frit"], p: "60", img: "fried.jpg", d: ["مغطى بالطحين، مقرمش، مع البطاطا.", "Pané à la farine, croustillant, avec frites."] },
          { n: ["طاجين بحري", "Tajine de la mer"], p: "75", img: "tagine.jpg", d: ["سمك وقمرون، وطماطم، وزيتون، وليمون مخلل.", "Poisson et crevettes, tomate, olives, citron confit."] },
          { n: ["كالامار مقلي", "Calamars frits"], p: "50", img: "calamari.jpg", d: ["حلقات مقرمشة مع صلصة بيضاء.", "Anneaux croustillants, sauce blanche."] }
        ]
      },
      {
        title: ["أطباق جانبية ومشروبات", "Accompagnements & boissons"],
        items: [
          { n: ["بطاطا مقلية", "Frites"], p: "15", d: ["حصة كافية.", "Portion généreuse."] },
          { n: ["خبز وسلطة", "Pain & salade"], p: "10", d: ["يُقدَّم مع كل طبق سمك.", "Servis avec chaque plat de poisson."] },
          { n: ["مشروب أو شاي بالنعناع", "Boisson ou thé"], p: "10", d: ["مشروبات غازية، أو ماء، أو شاي بالنعناع.", "Sodas, eau, thé à la menthe."] }
        ]
      }
    ]
  },

  /* ---------- 8. صور المطعم ---------- */
  gallery: {
    kicker: ["صور المطعم", "Le lieu"],
    title: ["كيف يبدو المكان", "À quoi ça ressemble"],
    sub: ["صور توضيحية — تُستبدل بصور المطعم الحقيقية.", "Photos d'illustration, remplaçables par celles du restaurant."],
    photos: [
      { src: "interior.jpg", wide: true, cap: ["القاعة", "La salle"] },
      { src: "place-2.jpg",  wide: false, cap: ["الطاولات", "Les tables"] },
      { src: "place-3.jpg",  wide: false, cap: ["السمك الطازج", "Le poisson du jour"] }
    ]
  },

  /* ---------- 9. الموقع ---------- */
  visit: {
    kicker: ["أين نحن", "Nous trouver"],
    title: ["أوقات العمل والعنوان", "Horaires et adresse"],
    hoursLabel: ["أوقات العمل", "Horaires"],
    addressLabel: ["العنوان", "Adresse"]
  },

  /* ---------- 10. آراء العملاء (نماذج) ---------- */
  reviews: {
    kicker: ["آراء العملاء", "Avis clients"],
    title: ["ماذا يقول العملاء", "Ce que disent les clients"],
    note: [
      "هذه الآراء نماذج للعرض — تُستبدل بآراء عملاء المطعم الحقيقيين.",
      "Avis d'exemple — à remplacer par les vrais avis des clients du restaurant."
    ],
    items: [
      { stars: 5, name: ["ياسين · بني ملال", "Yassine · Béni Mellal"], text: ["السمك طازج جدًا والخدمة سريعة. سنعود مرة أخرى.", "Poisson très frais et service rapide. On reviendra."] },
      { stars: 5, name: ["سعاد · الفقيه بن صالح", "Souad · Fkih Ben Salah"], text: ["الطاجين البحري لذيذ، والسعر مناسب مقارنة بالجودة.", "Le tajine de la mer est délicieux, prix correct pour la qualité."] },
      { stars: 4, name: ["مهدي · بني ملال", "Mehdi · Béni Mellal"], text: ["مكان هادئ ومناسب للعائلة، والكميات كافية.", "Endroit calme et familial, les portions sont généreuses."] }
    ]
  },

  /* ---------- 11. الشبكات الاجتماعية ---------- */
  social: {
    label: ["تابعونا", "Suivez-nous"],
    pending: ["يُضاف", "à ajouter"],
    instagram: "",     // ضع رابط إنستغرام هنا، مثال: https://instagram.com/...
    facebook: ""       // ضع رابط فيسبوك هنا
  },

  /* ---------- 12. التثبيت على الهاتف ---------- */
  install: {
    title: ["أضف الموقع إلى هاتفك", "Ajouter à l'écran d'accueil"],
    ios: [
      "من Safari: اضغط زر المشاركة ⤴ ثم «إضافة إلى الشاشة الرئيسية».",
      "Sur Safari : bouton Partager ⤴ puis « Sur l'écran d'accueil »."
    ],
    android: [
      "من Chrome: اضغط ⋮ ثم «إضافة إلى الشاشة الرئيسية».",
      "Sur Chrome : menu ⋮ puis « Ajouter à l'écran d'accueil »."
    ],
    dismiss: ["ليس الآن", "Plus tard"]
  },

  /* ---------- 13. أسفل الصفحة ---------- */
  cta: {
    title: ["هل ترغب في حجز طاولة؟", "Vous voulez réserver une table ?"],
    sub: ["اكتب لنا على واتساب وسنجيبك فورًا.", "Écrivez-nous sur WhatsApp, on répond tout de suite."],
    button: ["واتساب 06 94 13 63 13", "WhatsApp 06 94 13 63 13"]
  },
  labels: {
    whatsapp: ["واتساب", "WhatsApp"],
    call: ["اتصل", "Appeler"],
    map: ["الخريطة", "Carte"],
    order: ["اطلب أو احجز", "Commander / réserver"]
  },
  footer: {
    note: [
      "<b>موقع تجريبي (ديمو).</b> الصور والأسعار والآراء نماذج — تُستبدل بمعطيات المطعم. تصميم: أحمد برشاش — مواقع للمحلات.",
      "<b>Site de démonstration (démo).</b> Photos, prix et avis d'exemple — à remplacer par ceux du restaurant. Conçu par Ahmed Berrechach, création de sites pour commerces."
    ]
  },

  /* ---------- 14. معلومات الصفحة (SEO) ---------- */
  meta: {
    title: ["Dar Bahri — سمك طازج في بني ملال", "Dar Bahri — poisson frais à Béni Mellal"],
    description: [
      "Dar Bahri — مطعم سمك في بني ملال، شارع محمد الخامس. سمك طازج مشوي على الجمر، وقمرون، وطاجين بحري. الحجز والتواصل عبر واتساب.",
      "Dar Bahri — restaurant de poisson à Béni Mellal. Poisson grillé, crevettes, tajine de la mer. Réservation par WhatsApp."
    ]
  }
};
