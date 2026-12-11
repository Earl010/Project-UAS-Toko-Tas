# VELORA Bags — Aplikasi Toko Tas Online

Proyek **Ujian Akhir Semester (UAS) Pemrograman Web 1**  
Program Studi Sistem Informasi S-1 — Universitas Pamulang Kampus Serang

- **No. Absen:** 17
- **Tema Proyek:** Digital Store & Order Management
- **Studi Kasus:** Toko Tas
- **Deskripsi:** Aplikasi toko tas online untuk menampilkan katalog tas, kategori dan harga produk, keranjang belanja, serta pemesanan dan manajemen pesanan produk.

---

## Struktur Halaman (4 Halaman HTML5 Semantik)

1. **`index.html` (Beranda)** — Hero banner, daftar kategori tas, produk unggulan, keunggulan toko, FAQ Accordion (jQuery), dan form berlangganan newsletter dengan validasi email.
2. **`katalog.html` (Katalog Tas)** — Katalog lengkap 8 model tas dengan filter kategori (jQuery), pencarian real-time, pengurutan harga/rating/popularitas, filter favorit (wishlist), dan modal detail produk (pilih warna & jumlah).
3. **`keranjang.html` (Keranjang & Checkout)** — Pengelolaan jumlah item (`+`/`-`/hapus/kosongkan), penerapan kode promo (`VELORA10`, `TASBARU50`, `ONGKIRFREE`), kalkulasi ongkos kirim otomatis sesuai kurir, dan formulir pemesanan dengan validasi lengkap.
4. **`pesanan.html` (Manajemen & Riwayat Pesanan)** — Statistik ringkasan pesanan, filter berdasarkan status (`Diproses`, `Dikirim`, `Selesai`, `Dibatalkan`), simulasi pembaruan status pesanan, serta modal struk/invoice yang dapat dicetak.

---

## Pemenuhan Ketentuan UAS

| Ketentuan | Implementasi dalam Proyek |
|---|---|
| Minimal 3 halaman HTML saling terhubung | 4 halaman: `index.html`, `katalog.html`, `keranjang.html`, `pesanan.html` |
| Minimal 5 fitur utama sesuai tema | 7 fitur: Katalog & Detail Produk, Filter/Pencarian/Sortir, Wishlist, Keranjang Belanja, Kode Promo & Ongkir, Checkout + Validasi Form, Riwayat Pesanan & Cetak Struk |
| HTML5 & Semantic HTML | `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<figure>`, `<figcaption>`, `<footer>` |
| CSS Responsif | CSS Grid, Flexbox, CSS Variables, Media Queries untuk desktop, tablet (`<=1024px`), dan mobile (`<=768px`, `<=480px`) |
| JavaScript: Function, Selection, Looping, Object | `js/data.js` (Array of Objects), `js/store.js`, `js/katalog.js`, `js/keranjang.js`, `js/pesanan.js` (`if/else`, `switch`, `for`, `forEach`, `filter`, `map`, `reduce`) |
| DOM & EventListener | Event delegation, `querySelector`, `createElement`, `addEventListener` di seluruh halaman |
| jQuery minimal pada 1 fitur | Filter katalog dengan `.fadeOut()`/`.fadeIn()`, Accordion FAQ `.slideToggle()`, Menu mobile `.slideToggle()`, Modal `.fadeIn()`/`.fadeOut()`, Toast notification, & Back-to-Top `.animate()` |
| Validasi Form | Validasi form Checkout (nama, email, no. HP Indonesia, kota, alamat, pembayaran) & validasi email Newsletter |
| LocalStorage | Menyimpan data `velora_bags_cart`, `velora_bags_wishlist`, dan `velora_bags_orders` secara persisten di browser |

---

## Struktur Folder

```text
UAS/
├── index.html
├── katalog.html
├── keranjang.html
├── pesanan.html
├── css/
│   └── style.css
├── js/
│   ├── data.js         # Data produk tas, kategori, kode promo, dan kurir
│   ├── store.js        # Pengelolaan LocalStorage (keranjang, wishlist, pesanan)
│   ├── main.js         # Logika global, modal detail produk, toast, FAQ jQuery
│   ├── katalog.js      # Filter kategori, pencarian, sortir & animasi jQuery
│   ├── keranjang.js    # Kalkulasi harga/promo/ongkir & validasi form checkout
│   └── pesanan.js      # Statistik pesanan, filter status & modal cetak struk
├── assets/
│   └── images/         # Gambar produk tas lokal
└── README.md
```

---

## Kode Promo untuk Demo

Saat mendemokan halaman **Keranjang & Checkout**, gunakan kode promo berikut:
- `VELORA10` — Diskon 10% (minimal belanja Rp300.000)
- `TASBARU50` — Potongan Rp50.000 (minimal belanja Rp450.000)
- `ONGKIRFREE` — Potongan ongkir hingga Rp25.000 (minimal belanja Rp250.000)

---

## Cara Menjalankan

1. **Langsung di Browser:** Klik dua kali `index.html` atau buka menggunakan Live Server di VS Code.
2. **Publikasi GitHub Pages:** Push seluruh folder ini ke repository GitHub, lalu aktifkan **Settings → Pages → Branch: `main` (root)** untuk mendapatkan link website publik.
