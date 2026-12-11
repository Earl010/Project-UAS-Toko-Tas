/**
 * ============================================================================
 * js/data.js — Data Produk Tas, Kategori, Kode Promo, dan Opsi Pengiriman
 * Proyek UAS Pemrograman Web 1 (Absen 17: Digital Store & Order Management - Toko Tas)
 * Menggunakan struktur data JavaScript: Array of Objects & Nested Objects
 * ============================================================================
 */

const BAG_CATEGORIES = [
  { id: 'Ransel', label: 'Ransel', icon: '🎒', desc: 'Nyaman untuk kuliah, kerja & travel' },
  { id: 'Tote Bag', label: 'Tote Bag', icon: '👜', desc: 'Kapasitas luas dengan siluet elegan' },
  { id: 'Selempang', label: 'Selempang', icon: '👝', desc: 'Praktis dan ringkas untuk harian' },
  { id: 'Tas Kerja', label: 'Tas Kerja', icon: '💼', desc: 'Profesional dengan kompartemen laptop' },
  { id: 'Clutch', label: 'Clutch & Pesta', icon: '✨', desc: 'Sentuhan mewah untuk acara formal' }
];

const BAG_PRODUCTS = [
  {
    id: 'BAG-001',
    name: 'Aurelia Structured Tote',
    category: 'Tote Bag',
    price: 485000,
    oldPrice: 560000,
    rating: 4.9,
    sold: 214,
    stock: 15,
    badge: 'Terlaris',
    featured: true,
    image: 'assets/images/tas-tote-cognac.jpg',
    material: 'Kulit Vegan Premium',
    dimensions: '38 x 28 x 13 cm',
    weight: '680 gram',
    colors: [
      { name: 'Cognac Tan', hex: '#A45D3A', image: 'assets/images/tas-tote-cognac.jpg' },
      { name: 'Espresso', hex: '#3B281E', image: 'assets/images/variants/bag-001-espresso.jpg' },
      { name: 'Sand Cream', hex: '#D8C7B2', image: 'assets/images/variants/bag-001-sand-cream.jpg' }
    ],
    description:
      'Tote bag berstruktur kokoh dengan aksen hardware emas brushed. Muat laptop hingga 14 inci, buku catatan, serta pouch kosmetik dengan kompartemen resleting aman.'
  },
  {
    id: 'BAG-002',
    name: 'Kaelen Urban Laptop Backpack',
    category: 'Ransel',
    price: 540000,
    oldPrice: 620000,
    rating: 4.8,
    sold: 186,
    stock: 12,
    badge: 'Baru',
    featured: true,
    image: 'assets/images/tas-ransel-urban.jpg',
    material: 'Kanvas Anti-Air & Kulit Sintetis',
    dimensions: '44 x 30 x 15 cm',
    weight: '890 gram',
    colors: [
      { name: 'Dark Espresso', hex: '#3A2B24', image: 'assets/images/tas-ransel-urban.jpg' },
      { name: 'Charcoal Black', hex: '#232323', image: 'assets/images/variants/bag-002-charcoal.jpg' }
    ],
    description:
      'Ransel minimalis modern untuk pekerja kreatif dan mahasiswa. Dilengkapi slot laptop empuk hingga 15,6 inci, resleting kuningan tahan lama, dan bantalan punggung ergonomis.'
  },
  {
    id: 'BAG-003',
    name: 'Camille Cream Crossbody',
    category: 'Selempang',
    price: 365000,
    oldPrice: null,
    rating: 4.9,
    sold: 312,
    stock: 20,
    badge: 'Favorit',
    featured: true,
    image: 'assets/images/tas-selempang-cream.jpg',
    material: 'Pebbled Vegan Leather',
    dimensions: '23 x 17 x 8 cm',
    weight: '420 gram',
    colors: [
      { name: 'Cream Beige', hex: '#E8DFD1', image: 'assets/images/tas-selempang-cream.jpg' },
      { name: 'Warm Taupe', hex: '#A89483', image: 'assets/images/variants/bag-003-taupe.jpg' },
      { name: 'Midnight Black', hex: '#1F1E1E', image: 'assets/images/variants/bag-003-black.jpg' }
    ],
    description:
      'Tas selempang chic bertekstur lembut dengan pengait logam emas minimalis dan tali bahu yang dapat diatur panjangnya. Cocok untuk hangout maupun semi-formal.'
  },
  {
    id: 'BAG-004',
    name: 'Sovereign 15" Work Briefcase',
    category: 'Tas Kerja',
    price: 695000,
    oldPrice: 780000,
    rating: 4.9,
    sold: 98,
    stock: 8,
    badge: 'Promo',
    featured: true,
    image: 'assets/images/tas-kerja-briefcase.jpg',
    material: 'Full-Grain Pebbled Leather',
    dimensions: '40 x 29 x 10 cm',
    weight: '950 gram',
    colors: [
      { name: 'Charcoal Black', hex: '#242426', image: 'assets/images/tas-kerja-briefcase.jpg' },
      { name: 'Deep Brown', hex: '#4B3224', image: 'assets/images/variants/bag-004-deep-brown.jpg' }
    ],
    description:
      'Tas kerja profesional dengan tampilan tegas dan elegan. Dilengkapi strap selempang lepas-pasang, slot laptop 15 inci berlapis beludru, serta organizer dokumen dan kartu.'
  },
  {
    id: 'BAG-005',
    name: 'Lumiere Champagne Satin Clutch',
    category: 'Clutch',
    price: 325000,
    oldPrice: null,
    rating: 4.8,
    sold: 74,
    stock: 10,
    badge: 'Eksklusif',
    featured: false,
    image: 'assets/images/tas-clutch-gold.jpg',
    material: 'Satin Silk & Gold Metal Frame',
    dimensions: '22 x 12 x 5 cm',
    weight: '310 gram',
    colors: [
      { name: 'Champagne Gold', hex: '#D9BF93', image: 'assets/images/tas-clutch-gold.jpg' },
      { name: 'Pearl Ivory', hex: '#F1ECE1', image: 'assets/images/variants/bag-005-pearl-ivory.jpg' }
    ],
    description:
      'Clutch pesta berbahan satin berkilau lembut dengan bingkai emas elegan dan rantai tipis lepas-pasang. Menyempurnakan penampilan formal di acara resepsi dan gala.'
  },
  {
    id: 'BAG-006',
    name: 'Nomad Olive Roll-Top Backpack',
    category: 'Ransel',
    price: 495000,
    oldPrice: 550000,
    rating: 4.7,
    sold: 142,
    stock: 14,
    badge: 'Travel',
    featured: false,
    image: 'assets/images/tas-ransel-canvas.jpg',
    material: 'Waxed Canvas & Leather Trim',
    dimensions: '48 x 31 x 16 cm',
    weight: '920 gram',
    colors: [
      { name: 'Olive Sage', hex: '#687059', image: 'assets/images/tas-ransel-canvas.jpg' },
      { name: 'Khaki Sand', hex: '#B5A48B', image: 'assets/images/variants/bag-006-khaki-sand.jpg' }
    ],
    description:
      'Ransel roll-top berkapasitas fleksibel dengan bahan kanvas tahan percikan air dan aksen sabuk kulit tan. Ideal untuk perjalanan akhir pekan maupun aktivitas luar ruang.'
  },
  {
    id: 'BAG-007',
    name: 'Saddle Vintage Messenger Bag',
    category: 'Selempang',
    price: 445000,
    oldPrice: 495000,
    rating: 4.8,
    sold: 129,
    stock: 11,
    badge: 'Unisex',
    featured: false,
    image: 'assets/images/tas-selempang-messenger.jpg',
    material: 'Pull-Up Vintage Leather',
    dimensions: '33 x 25 x 11 cm',
    weight: '760 gram',
    colors: [
      { name: 'Saddle Brown', hex: '#8A4F2B', image: 'assets/images/tas-selempang-messenger.jpg' },
      { name: 'Walnut', hex: '#5C3A21', image: 'assets/images/variants/bag-007-walnut.jpg' }
    ],
    description:
      'Tas messenger unisex bergaya klasik dengan dua kantong depan fungsional dan gesper kuningan antik. Muat tablet 11 inci, kamera mirrorless, hingga perlengkapan harian.'
  },
  {
    id: 'BAG-008',
    name: 'Sora Ivory Everyday Canvas Tote',
    category: 'Tote Bag',
    price: 275000,
    oldPrice: null,
    rating: 4.7,
    sold: 263,
    stock: 25,
    badge: 'Best Value',
    featured: false,
    image: 'assets/images/tas-tote-kanvas.jpg',
    material: 'Heavy Cotton Canvas 16oz & Leather',
    dimensions: '36 x 31 x 14 cm',
    weight: '520 gram',
    colors: [
      { name: 'Ivory Espresso', hex: '#EFECE6', image: 'assets/images/tas-tote-kanvas.jpg' },
      { name: 'Oatmeal', hex: '#DCD2C2', image: 'assets/images/variants/bag-008-oatmeal.jpg' }
    ],
    description:
      'Tote bag harian berbahan kanvas katun tebal dengan gagang kulit cokelat tua dan kantong depan cepat-akses. Ringan, modis, dan mudah dipadukan dengan gaya kasual.'
  },
  {
    id: 'BAG-009',
    name: 'Vespera Slate Navy Backpack',
    category: 'Ransel',
    price: 525000,
    oldPrice: 595000,
    rating: 4.9,
    sold: 164,
    stock: 16,
    badge: 'Baru',
    featured: true,
    image: 'assets/images/tas-ransel-navy.jpg',
    material: 'Ballistic Canvas & Kulit Vegan',
    dimensions: '43 x 29 x 14 cm',
    weight: '850 gram',
    colors: [
      { name: 'Slate Navy', hex: '#2A3A54', image: 'assets/images/tas-ransel-navy.jpg' },
      { name: 'Midnight Black', hex: '#1E2229', image: 'assets/images/variants/bag-009-black.jpg' },
      { name: 'Steel Grey', hex: '#5E6875', image: 'assets/images/variants/bag-009-steel-grey.jpg' }
    ],
    description:
      'Ransel komuter berwarna navy elegan dengan siluet ramping anti-percikan air. Dilengkapi kompartemen laptop 15 inci, saku depan cepat-akses, dan bantalan bahu breathable.'
  },
  {
    id: 'BAG-010',
    name: 'Celeste Burgundy Structured Tote',
    category: 'Tote Bag',
    price: 495000,
    oldPrice: 575000,
    rating: 4.9,
    sold: 158,
    stock: 13,
    badge: 'Favorit',
    featured: true,
    image: 'assets/images/tas-tote-burgundy.jpg',
    material: 'Pebbled Vegan Leather',
    dimensions: '37 x 27 x 13 cm',
    weight: '670 gram',
    colors: [
      { name: 'Deep Burgundy', hex: '#70222E', image: 'assets/images/tas-tote-burgundy.jpg' },
      { name: 'Wine Berry', hex: '#551B27', image: 'assets/images/variants/bag-010-wine-berry.jpg' },
      { name: 'Warm Cocoa', hex: '#4F352B', image: 'assets/images/variants/bag-010-warm-cocoa.jpg' }
    ],
    description:
      'Tote bag berstruktur warna burgundy mewah yang memberi aksen tegas pada gaya kantor maupun acara semi-formal. Muat laptop 14 inci dengan saku resleting bagian dalam.'
  },
  {
    id: 'BAG-011',
    name: 'Arden Obsidian Classic Tote',
    category: 'Tote Bag',
    price: 475000,
    oldPrice: null,
    rating: 4.8,
    sold: 204,
    stock: 18,
    badge: 'Terlaris',
    featured: false,
    image: 'assets/images/tas-tote-obsidian.jpg',
    material: 'Matte Grain Vegan Leather',
    dimensions: '38 x 28 x 14 cm',
    weight: '690 gram',
    colors: [
      { name: 'Obsidian Black', hex: '#232325', image: 'assets/images/tas-tote-obsidian.jpg' },
      { name: 'Charcoal', hex: '#3C3D42', image: 'assets/images/variants/bag-011-charcoal.jpg' }
    ],
    description:
      'Tote bag hitam klasik bertekstur matte lembut dengan kapasitas lega untuk dokumen A4, tablet, dan perlengkapan harian. Mudah dipadukan dengan segala busana.'
  },
  {
    id: 'BAG-012',
    name: 'Elara Charcoal Vintage Messenger',
    category: 'Selempang',
    price: 460000,
    oldPrice: 520000,
    rating: 4.8,
    sold: 147,
    stock: 14,
    badge: 'Unisex',
    featured: true,
    image: 'assets/images/tas-selempang-charcoal.jpg',
    material: 'Distressed Matte Vegan Leather',
    dimensions: '32 x 24 x 10 cm',
    weight: '740 gram',
    colors: [
      { name: 'Matte Charcoal', hex: '#36383E', image: 'assets/images/tas-selempang-charcoal.jpg' },
      { name: 'Graphite', hex: '#4C5058', image: 'assets/images/variants/bag-012-graphite.jpg' },
      { name: 'Espresso', hex: '#3D2E27', image: 'assets/images/variants/bag-012-espresso.jpg' }
    ],
    description:
      'Tas selempang messenger bernuansa charcoal modern dengan dua kantong depan bergesper ganda dan tali webbing kokoh. Ideal untuk kuliah, fotografi, hingga perjalanan kota.'
  },
  {
    id: 'BAG-013',
    name: 'Atelier Cognac 15" Work Briefcase',
    category: 'Tas Kerja',
    price: 715000,
    oldPrice: 795000,
    rating: 4.9,
    sold: 112,
    stock: 9,
    badge: 'Eksklusif',
    featured: false,
    image: 'assets/images/tas-kerja-cognac.jpg',
    material: 'Full-Grain Pebbled Leather',
    dimensions: '40 x 29 x 10 cm',
    weight: '940 gram',
    colors: [
      { name: 'Cognac Saddle', hex: '#92522E', image: 'assets/images/tas-kerja-cognac.jpg' },
      { name: 'Mahogany', hex: '#5C311E', image: 'assets/images/variants/bag-013-mahogany.jpg' }
    ],
    description:
      'Tas kerja kulit cognac hangat dengan resleting logam presisi, pegangan empuk, dan tali bahu lepas-pasang. Menjaga laptop 15 inci dan berkas presentasi tetap rapi.'
  },
  {
    id: 'BAG-014',
    name: 'Verona Espresso Executive Satchel',
    category: 'Tas Kerja',
    price: 645000,
    oldPrice: 720000,
    rating: 4.8,
    sold: 89,
    stock: 11,
    badge: 'Promo',
    featured: false,
    image: 'assets/images/tas-kerja-satchel.jpg',
    material: 'Pull-Up Leather & Suede Lining',
    dimensions: '36 x 26 x 11 cm',
    weight: '820 gram',
    colors: [
      { name: 'Deep Espresso', hex: '#4A3024', image: 'assets/images/tas-kerja-satchel.jpg' },
      { name: 'Dark Walnut', hex: '#3B261C', image: 'assets/images/variants/bag-014-dark-walnut.jpg' }
    ],
    description:
      'Satchel kerja berkarakter eksekutif dengan penutup flap gesper klasik dan lapisan dalam suede lembut. Muat laptop 14 inci, charger, dan buku catatan kerja.'
  },
  {
    id: 'BAG-015',
    name: 'Aureole Rose Satin Evening Clutch',
    category: 'Clutch',
    price: 345000,
    oldPrice: 395000,
    rating: 4.9,
    sold: 96,
    stock: 12,
    badge: 'Baru',
    featured: true,
    image: 'assets/images/tas-clutch-rose.jpg',
    material: 'Duchess Satin & Rose-Gold Frame',
    dimensions: '22 x 12 x 5 cm',
    weight: '315 gram',
    colors: [
      { name: 'Dusty Rose', hex: '#C8838F', image: 'assets/images/tas-clutch-rose.jpg' },
      { name: 'Blush Pearl', hex: '#DFB4BC', image: 'assets/images/variants/bag-015-blush-pearl.jpg' }
    ],
    description:
      'Clutch pesta berbahan duchess satin warna dusty rose dengan bingkai logam rose-gold dan rantai halus lepas-pasang. Memberi sentuhan feminin elegan di acara spesial.'
  },
  {
    id: 'BAG-016',
    name: 'Celestia Silver Mist Silk Clutch',
    category: 'Clutch',
    price: 355000,
    oldPrice: null,
    rating: 4.8,
    sold: 68,
    stock: 10,
    badge: 'Eksklusif',
    featured: false,
    image: 'assets/images/tas-clutch-silver.jpg',
    material: 'Silk Satin & Gunmetal Frame',
    dimensions: '22 x 12 x 5 cm',
    weight: '310 gram',
    colors: [
      { name: 'Silver Mist', hex: '#7A8694', image: 'assets/images/tas-clutch-silver.jpg' },
      { name: 'Slate Pearl', hex: '#596470', image: 'assets/images/variants/bag-016-slate-pearl.jpg' }
    ],
    description:
      'Clutch satin bernuansa silver mist modern dengan pengunci geometris gunmetal yang berkilau lembut. Sempurna untuk gala dinner, wisuda, maupun pesta malam.'
  }
];

// Kode promo yang dapat digunakan di halaman Keranjang & Checkout
const PROMO_CODES = {
  VELORA10: {
    code: 'VELORA10',
    type: 'percent',
    value: 10,
    minSubtotal: 300000,
    description: 'Diskon 10% untuk minimal belanja Rp300.000'
  },
  TASBARU50: {
    code: 'TASBARU50',
    type: 'fixed',
    value: 50000,
    minSubtotal: 450000,
    description: 'Potongan langsung Rp50.000 untuk minimal belanja Rp450.000'
  },
  ONGKIRFREE: {
    code: 'ONGKIRFREE',
    type: 'shipping',
    value: 25000,
    minSubtotal: 250000,
    description: 'Potongan ongkir hingga Rp25.000 (min. belanja Rp250.000)'
  }
};

// Opsi kurir pengiriman
const SHIPPING_OPTIONS = {
  reguler: { id: 'reguler', label: 'Reguler (JNE / J&T — 2-4 Hari)', cost: 18000 },
  kilat: { id: 'kilat', label: 'Kilat / Next Day (1-2 Hari)', cost: 32000 },
  instan: { id: 'instan', label: 'Instan Kurir (Same Day Jabodetabek/Serang)', cost: 45000 }
};
