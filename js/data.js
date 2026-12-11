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
      { name: 'Cognac Tan', hex: '#A45D3A' },
      { name: 'Espresso', hex: '#3B281E' },
      { name: 'Sand Cream', hex: '#D8C7B2' }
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
      { name: 'Dark Espresso', hex: '#3A2B24' },
      { name: 'Charcoal Black', hex: '#232323' }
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
      { name: 'Cream Beige', hex: '#E8DFD1' },
      { name: 'Warm Taupe', hex: '#A89483' },
      { name: 'Midnight Black', hex: '#1F1E1E' }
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
      { name: 'Charcoal Black', hex: '#242426' },
      { name: 'Deep Brown', hex: '#4B3224' }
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
      { name: 'Champagne Gold', hex: '#D9BF93' },
      { name: 'Pearl Ivory', hex: '#F1ECE1' }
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
      { name: 'Olive Sage', hex: '#687059' },
      { name: 'Khaki Sand', hex: '#B5A48B' }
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
      { name: 'Saddle Brown', hex: '#8A4F2B' },
      { name: 'Walnut', hex: '#5C3A21' }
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
      { name: 'Ivory Espresso', hex: '#EFECE6' },
      { name: 'Oatmeal', hex: '#DCD2C2' }
    ],
    description:
      'Tote bag harian berbahan kanvas katun tebal dengan gagang kulit cokelat tua dan kantong depan cepat-akses. Ringan, modis, dan mudah dipadukan dengan gaya kasual.'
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
