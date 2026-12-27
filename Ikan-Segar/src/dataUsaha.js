// Semua data usaha ada di file ini. Cari tulisan "ISI" untuk melihat yang belum lengkap.
// Data yang masih kosong ('') tidak ditampilkan di website, dan muncul sebagai
// tanda kuning saat website dijalankan dengan "npm run dev".

// Nomor WhatsApp dan telepon, format 62xxxxxxxxxx.
export const waNumber = '6281511714033'

export const identity = [
  { label: 'Alamat', value: 'Jl. Pemda/Cipayung Kp. Curug No.58, RT.5/RW.2, Pakansari, Kec. Cibinong, Kabupaten Bogor, Jawa Barat 16915' },
  { label: 'Jam buka', value: 'Setiap hari, 07.00-17.00' },
  { label: 'Jadwal antar', value: 'Sesuai kesepakatan lewat WhatsApp' },
  { label: 'NIB', value: '' }, // ISI: Nomor Induk Berusaha dari OSS
]

// Halaman ini ada di folder public. Bila nomor, alamat, ongkir, minimum order, atau cara
// bayar berubah, perbarui juga isi syarat.html dan privasi.html.
export const policies = [
  { label: 'Syarat & Ketentuan', url: '/syarat.html' },
  { label: 'Kebijakan Privasi', url: '/privasi.html' },
]

// ISI: testimoni asli dan sudah diizinkan pemberinya. Simpan bukti izin dan chat-nya.
// Bagian testimoni muncul otomatis setelah ada isinya. Contoh:
// { name: 'Nama asli', role: 'Usaha, Kota', text: 'Isi testimoni', rating: 5 },
// Hapus "rating" bila pelanggan tidak memberi bintang.
export const testimonials = []

// Foto utama, disimpan di folder public. heroAlt menjelaskan isi foto untuk pembaca layar.
// Setelah semua gambar Pinterest diganti, hapus baris Pinterest di public/privasi.html.
export const heroImage = '/foto-utama.webp'
export const heroAlt = 'Pria berbaju batik dan berpeci hitam, tersenyum ke arah kamera'

export const cuts = ['Utuh', 'Fillet', 'Steak', 'Cabe-cabean']

// ISI: ganti "image" dengan foto sendiri. Simpan di folder public, lalu tulis contoh '/patin.webp'.
// price = harga eceran per kg, subscriptionPrice = harga langganan 50-200 kg per pekan.
export const products = [
  {
    id: 'patin',
    name: 'Ikan Patin',
    description: 'Daging putih tebal, sedikit duri, cocok untuk pecel, bakar, asam pedas, dan sup.',
    price: 32800,
    subscriptionPrice: 30800,
    image: 'https://i.pinimg.com/1200x/ac/15/50/ac15505fd598a621100e83e01633a332.jpg',
    options: ['Fillet tersedia', 'Steak 2cm'],
    minKg: 10,
  },
  {
    id: 'lele',
    name: 'Ikan Lele',
    description: 'Cocok untuk pecel lele, lele goreng tepung, dan lele bakar. Ukuran 4-6 ekor/kg.',
    price: 35800,
    subscriptionPrice: 32800,
    image: 'https://i.pinimg.com/1200x/53/13/00/53130000a55ef338385c91343e8fcc7f.jpg',
    options: ['Bersih total', 'Siap goreng'],
    minKg: 10,
  },
  {
    id: 'gurame',
    name: 'Ikan Gurame',
    description: 'Gurame 600-800 gram/ekor. Cocok untuk gurame bakar madu, asam manis, dan steak.',
    price: 60800,
    subscriptionPrice: 57800,
    image: 'https://i.pinimg.com/1200x/5e/e1/17/5ee1175a51bca197680613f5a9453127.jpg',
    badge: 'Premium',
    badgeClass: 'badge-hot',
    options: ['Fillet premium', 'Steak tebal'],
    minKg: 5,
  },
]
