# 🐟 Website UMKM Ikan Segar Bersih

Landing page satu halaman untuk usaha penjualan ikan segar siap masak (Patin, Lele, dan Gurame) yang menyasar pelaku UMKM seperti warung makan, catering, dan rumah makan. Pemesanan dilakukan langsung lewat WhatsApp, sehingga tidak memerlukan sistem keranjang atau backend.

## Tentang Proyek

Banyak UMKM kuliner masih membeli bahan baku ikan secara manual ke pasar. Website ini membantu penjual mempromosikan produknya secara online: menampilkan jenis ikan, harga grosir, paket langganan, dan cara order yang mudah, dengan tombol pesan langsung ke WhatsApp.

## Fitur

- **Hero section** berisi headline, badge keunggulan, tombol order WhatsApp, dan ringkasan pesanan
- **Keunggulan layanan**: ikan bersih siap masak, potongan sesuai pesanan, dan kemitraan jangka panjang
- **Cara order** dalam 4 langkah, dan **profil pengelola usaha**
- **Katalog produk**: Ikan Patin, Lele, dan Gurame lengkap dengan harga per kg, minimum order, dan opsi potongan
- **Form order** untuk memilih jenis ikan, berat, potongan, dan alamat, lengkap dengan perkiraan harga dan pesan WhatsApp otomatis
- **Testimoni pelanggan**, muncul otomatis setelah testimoni asli diisi
- **Paket harga**: Paket Makanan Kecil, Paket Catering & Rumah Makan, dan Paket Event & Arisan
- **FAQ interaktif** (accordion) seputar kesegaran, pembayaran, ongkir, dan keluhan
- **Tombol WhatsApp melayang** yang selalu terlihat di layar
- **Tampilan responsif** untuk HP, tablet, dan desktop
- **Mode gelap otomatis** mengikuti pengaturan perangkat (`prefers-color-scheme`)
- **Animasi scroll reveal** dan smooth scroll antar bagian halaman
- **Menu navigasi** yang tetap terlihat saat halaman digulir
- **SEO dasar**: meta description, atribut bahasa `id`, dan pratinjau saat link dibagikan

## Teknologi

- React 19 dan Vite 8
- CSS3 (CSS variables, Grid, Flexbox, animasi)
- Font: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) via Google Fonts

Prototipe awal (`ipo.html`) dibuat dengan HTML, CSS, dan JavaScript tanpa framework.

## Struktur Proyek

```
web.site.umkm/
├── Ikan-Segar/                    # Website utama (React + Vite)
│   ├── index.html                 # Judul, deskripsi, dan pratinjau link
│   ├── public/                    # Favicon, gambar pratinjau, syarat.html, dan privasi.html
│   └── src/
│       ├── dataUsaha.js           # Data usaha: nomor, harga, foto, testimoni, identitas
│       ├── App.jsx                # Isi halaman
│       ├── OrderForm.jsx          # Form order dan isi pesan WhatsApp
│       └── App.css                # Tampilan
├── web_site_UMKM/ipo.html         # Prototipe awal, tidak dipakai lagi
└── README.md
```

## Cara Menjalankan

Butuh [Node.js](https://nodejs.org) versi 24 atau lebih baru.

```bash
git clone https://github.com/shofyantoqodaery/web.site.umkm.git
cd web.site.umkm/Ikan-Segar
npm install
npm run dev
```

Perintah lain: `npm run build` (hasil siap publikasi di folder `dist`), `npm run preview` (melihat hasil build), dan `npm run lint` (memeriksa kode).

## Kustomisasi

Hampir semua data usaha ada di `src/dataUsaha.js`. Cari tulisan `ISI` di file itu untuk melihat yang belum lengkap. Saat website dijalankan dengan `npm run dev`, data yang belum diisi muncul sebagai tanda kuning. Tanda itu tidak ikut ke website jadi.

| Data di `src/dataUsaha.js` | Keterangan |
| --- | --- |
| `waNumber` | Nomor WhatsApp dan telepon untuk semua tombol (format `62xxxxxxxxxx`) |
| `identity` | Alamat, jam buka, jadwal antar, dan NIB di bagian bawah halaman |
| `policies` | Tautan Syarat & Ketentuan dan Kebijakan Privasi |
| `testimonials` | Testimoni asli yang sudah diizinkan pemberinya |
| `heroImage` dan `image` | Foto milik sendiri, disimpan di folder `public` |
| `manager` | Nama dan foto pengelola usaha |
| `price` dan `minKg` | Harga eceran per kg dan minimum order, dipakai kartu produk, form order, dan daftar paket |
| `subscriptionPrice` | Harga langganan per kg di Paket Catering & Rumah Makan |
| `cuts` | Pilihan potongan di form order |

Bagian lain:

| Bagian | Lokasi |
| --- | --- |
| Isi paket, keunggulan, dan FAQ | `src/App.jsx` |
| Syarat & Ketentuan dan Kebijakan Privasi | `public/syarat.html` dan `public/privasi.html`; perbarui bila nomor, alamat, ongkir, minimum order, atau cara bayar berubah |
| Isi pesan WhatsApp | `buildMessage` di `src/OrderForm.jsx` |
| Warna tema | Blok `:root` di `src/App.css` |

## Deploy

Website ini bisa dipublikasikan gratis di Netlify, yang membolehkan pemakaian komersial. Paket gratis GitHub Pages dan Vercel tidak ditujukan untuk situs bisnis.

Pengaturan di Netlify:

- Base directory: `Ikan-Segar`
- Build command: `npm run build`
- Publish directory: `Ikan-Segar/dist`

Pratinjau link di WhatsApp membutuhkan alamat website lengkap. Di Netlify alamat terbaca otomatis. Di tempat lain, salin `.env.example` menjadi `.env` lalu isi `VITE_SITE_URL` sebelum build.

## Kontribusi

Saran dan perbaikan sangat diterima. Silakan buka *issue* atau kirim *pull request*.

## Lisensi

Tentukan lisensi sesuai kebutuhan, misalnya [MIT](https://choosealicense.com/licenses/mit/).

## Kontak

Dikembangkan oleh **Shofyanto Qodaery**.
