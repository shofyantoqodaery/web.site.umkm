import { useEffect, useState } from 'react'
import OrderForm from './OrderForm.jsx'
import { cuts, heroAlt, heroImage, identity, manager, policies, products, testimonials, waNumber } from './dataUsaha.js'
import './App.css'

const waLink = (message) =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`

const features = [
  ['✓', 'Bersih Total, Siap Masak', 'Dibersihkan: buang insang, perut, dan kulit bila diminta. Dipotong sesuai pesanan. Tinggal bumbu & masak.'],
  ['⬡', 'Potongan Sesuai Pesanan', 'Pilih utuh, fillet, steak, atau cabe-cabean tanpa biaya tambahan. Foto hasil potongan dapat dikirim sebelum pengiriman.'],
  ['★', 'Kemitraan Jangka Panjang', 'Prioritas stok untuk pelanggan rutin, harga khusus untuk volume besar, dan konsultasi menu gratis.'],
]

const steps = [
  ['Isi form', 'Pilih ikan, berat, potongan, dan alamat, lalu kirim lewat WhatsApp.'],
  ['Kami konfirmasi', 'Kami balas dengan stok, ongkir, jadwal antar, dan total harga.'],
  ['Bayar', 'Transfer bank atau QRIS. Nota kami kirim lewat WhatsApp.'],
  ['Kami antar', 'Pesanan diantar setelah lunas, sesuai jadwal yang disepakati.'],
]

const faqs = [
  ['Apakah ikan benar-benar segar?', 'Ikan dibersihkan dan dipotong di tempat kami sebelum diantar. Foto ikan dapat kami kirim lewat WhatsApp sebelum pengiriman.'],
  ['Bagaimana cara order & pembayaran?', 'Klik tombol WhatsApp, sebutkan jenis ikan, berat, potongan, dan alamat. Kami kirim konfirmasi harga, nomor rekening/QRIS, lalu Anda dapat membayar. Pesanan diantar setelah pembayaran lunas.'],
  ['Berapa minimum order & biaya antar?', 'Minimum 10 kg untuk Patin/Lele dan 5 kg untuk Gurame, dihitung dari ikan utuh sebelum dibersihkan. Ongkir Jabodetabek Rp15.000 dan gratis untuk pesanan di atas 50 kg.'],
  ['Bisa meminta potongan khusus?', 'Bisa. Kami melayani fillet, steak, atau potongan cabe-cabean sesuai permintaan tanpa biaya tambahan. Foto hasil potongan dapat dikirim sebelum pengiriman.'],
  ['Bagaimana jika ikan rusak atau tidak sesuai?', 'Kirim fotonya lewat WhatsApp secepatnya setelah pesanan diterima. Kami bahas solusinya bersama Anda.'],
  ['Apakah ada diskon untuk langganan bulanan?', 'Ada. Paket catering dengan volume 50 kg atau lebih per pekan mendapat harga spesial, ongkir gratis, jadwal antar tetap, dan nota/faktur.'],
]

const menuItems = [
  ['#produk', 'Produk'],
  ['#order', 'Order'],
  ...(testimonials.length > 0 ? [['#testimoni', 'Testimoni']] : []),
  ['#paket', 'Harga'],
  ['#fitur', 'Keunggulan'],
  ['#faq', 'FAQ'],
  ['#kontak', 'Kontak'],
]

function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <div className="container">
        <a href="#" className="site-logo">IkanSegarBersih</a>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="menu-utama" onClick={() => setOpen(!open)}>
          {open ? 'Tutup' : 'Menu'}
        </button>
        <nav id="menu-utama" className={`site-menu ${open ? 'open' : ''}`} aria-label="Menu utama">
          {menuItems.map(([href, label]) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Stars({ count }) {
  return (
    <div className="testimonial-stars" role="img" aria-label={`${count} dari 5 bintang`}>
      {Array.from({ length: count }, (_, index) => (
        <span key={index}>★</span>
      ))}
    </div>
  )
}

const priceList = (key) =>
  products.map((product) => `${product.name.replace('Ikan ', '')} Rp${product[key].toLocaleString('id-ID')}/kg`)

// Hanya terlihat saat "npm run dev", tidak ikut ke website jadi.
function Isi({ children }) {
  return import.meta.env.DEV ? <span className="isi">ISI: {children}</span> : null
}

function App() {
  const [weights, setWeights] = useState({})
  const setWeight = (id, kg) => setWeights((current) => ({ ...current, [id]: kg }))

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <SiteHeader />

      <main>
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge-row">
                <span className="badge badge-fresh">Siap Masak</span>
                <span className="badge badge-new">Antar Gratis &gt;50kg</span>
              </div>
              <h1 className="hero-title">Ikan <span>Segar</span> Siap Masak untuk Bisnis UMKM Anda</h1>
              <p className="hero-desc">Patin, Lele, & Gurame dibersihkan & dipotong di tempat. Pesan lewat WhatsApp, kami antar sampai tujuan.</p>
              <div className="hero-actions">
                <a href={waLink('Halo, saya mau order ikan segar untuk UMKM saya')} target="_blank" rel="noopener" className="btn btn-wa">Order via WhatsApp</a>
                <a href="#produk" className="btn btn-outline">Lihat Produk & Harga</a>
              </div>
              <div className="hero-stats">
                <div className="hero-stat"><span className="hero-stat-value">{products.length}</span><span className="hero-stat-label">Jenis Ikan</span></div>
                <div className="hero-stat"><span className="hero-stat-value">{cuts.length}</span><span className="hero-stat-label">Pilihan Potongan</span></div>
                <div className="hero-stat"><span className="hero-stat-value">{Math.min(...products.map(({ minKg }) => minKg))}kg</span><span className="hero-stat-label">Order Mulai Dari</span></div>
                <div className="hero-stat"><span className="hero-stat-value">&gt;50kg</span><span className="hero-stat-label">Gratis Ongkir</span></div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-img-wrap">
                <img src={heroImage} alt={heroAlt} loading="eager" />
              </div>
              <div className="hero-floating-cards" aria-hidden="true">
                <div className="float-card"><div className="float-icon blue">✓</div><div className="float-text"><strong>Pilihan Bayar</strong><span>Transfer/QRIS</span></div></div>
                <div className="float-card"><div className="float-icon orange">▣</div><div className="float-text"><strong>Siap Antar</strong><span>Area Jabodetabek</span></div></div>
                <div className="float-card"><div className="float-icon green">⬡</div><div className="float-text"><strong>Bersih & Dipotong</strong><span>Sesuai Pesanan</span></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="produk">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Produk Kami</span>
            <h2 className="section-title">3 Jenis Ikan Andalan UMKM</h2>
            <p className="section-desc">Dibersihkan standar dapur: utuh, fillet, steak, atau cabe-cabean.</p>
          </div>
          <div className="products-grid">
            {products.map((product) => (
              <article className="product-card reveal" key={product.name}>
                {product.badge && <span className={`product-badge badge ${product.badgeClass}`}>{product.badge}</span>}
                <img className="product-img" src={product.image} alt={`${product.name} segar bersih`} loading="lazy" />
                <div className="product-body">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-desc">{product.description}</p>
                  <div className="product-meta">{product.options.map((option) => <span className="badge badge-fresh" key={option}>{option}</span>)}</div>
                  <div className="product-price">Rp {product.price.toLocaleString('id-ID')}<sub>/kg</sub></div>
                  <p className="product-minimum">Min. order {product.minKg}kg | Gratis ongkir &gt;50kg</p>
                  <div className="product-actions">
                    <a href="#form-order" onClick={() => weights[product.id] || setWeight(product.id, String(product.minKg))} className="btn btn-primary" style={{ flex: 1 }}>Order {product.name.replace('Ikan ', '')}</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="section-action reveal">
            <a href={waLink('Halo, saya mau tanya stok dan harga terkini')} target="_blank" rel="noopener" className="btn btn-outline">Cek Stok & Harga Hari Ini</a>
          </div>
        </div>
      </section>

      <section className="order section" id="order">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Cara Order</span>
            <h2 className="section-title">Pesan dalam 4 Langkah</h2>
          </div>
          <ol className="steps reveal">
            {steps.map(([title, description]) => (
              <li className="step" key={title}>
                <h3 className="step-title">{title}</h3>
                <p className="step-desc">{description}</p>
              </li>
            ))}
          </ol>
          <div className="order-intro" id="form-order">
            <h3 className="order-heading">Susun Pesanan Anda</h3>
            <p>Isi berat ikan yang dibutuhkan, dihitung dari ikan utuh sebelum dibersihkan. Kosongkan yang tidak dipesan.</p>
          </div>
          <OrderForm products={products} weights={weights} onWeightChange={setWeight} waLink={waLink} />
        </div>
      </section>

      {testimonials.length === 0 && <Isi>testimoni asli (bagian ini disembunyikan sampai ada isinya)</Isi>}
      {testimonials.length > 0 && (
        <section className="testimonials section" id="testimoni">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">Testimoni</span>
              <h2 className="section-title">Kata Pelanggan Kami</h2>
            </div>
            <div className="testimonials-grid">
              {testimonials.map(({ name, role, text, rating }) => (
                <article className="testimonial-card reveal" key={name}>
                  {rating && <Stars count={rating} />}
                  <p className="testimonial-text">&ldquo;{text}&rdquo;</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar" aria-hidden="true">{name.split(' ').slice(0, 2).map((word) => word[0]).join('')}</div>
                    <div><div className="testimonial-name">{name}</div><div className="testimonial-role">{role}</div></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pricing section" id="paket">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Paket Harga</span>
            <h2 className="section-title">Mudah, Transparan, Tanpa Ribet</h2>
            <p className="section-desc">Pilih paket yang cocok dengan skala bisnis Anda.</p>
          </div>
          <div className="pricing-grid">
            {[
              ['Paket Makanan Kecil', 'Cocok untuk warung makan, rumah makan kecil, dan stok 20-50kg/pekan', [...priceList('price'), 'Min. order 10kg (Gurame 5kg)', 'Ongkir Rp15.000 (gratis >50kg)'], 'Mau paket kecil 20kg campur', 'Order Paket Ini'],
              ['Paket Catering & Rumah Makan', 'Volume 50-200kg/pekan, prioritas stok & harga spesial', [...priceList('subscriptionPrice'), 'Gratis ongkir Jabodetabek', 'Jadwal antar tetap', 'Nota & faktur'], 'Mau paket catering 100kg bulanan', 'Daftar Mitra Langganan'],
              ['Paket Event & Arisan', 'Kebutuhan sekali besar untuk arisan, syukuran, atau event kantor', ['Pilihan ikan bebas', 'Min. 30kg total', 'Potongan custom', 'Antar sesuai jadwal', 'Bisa konsultasi resep'], 'Butuh ikan event 50kg besok', 'Konsultasi Event'],
            ].map(([title, description, items, message, label], index) => (
              <article className={`pricing-card reveal ${index === 1 ? 'popular' : ''}`} key={title}>
                {index === 1 && <span className="pricing-popular-tag badge badge-fresh">Harga Lebih Hemat</span>}
                <h3 className="pricing-title">{title}</h3>
                <p className="pricing-desc">{description}</p>
                <ul className="pricing-list">
                  {items.map((item) => <li className="pricing-item" key={item}><span>✓</span>{item}</li>)}
                </ul>
                <a href={waLink(message)} target="_blank" rel="noopener" className={`btn ${index === 1 ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%' }}>{label}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="features section" id="fitur">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Kenapa Pilih Kami</span>
            <h2 className="section-title">Dibangun untuk Kebutuhan UMKM Makanan</h2>
            <p className="section-desc">Hemat waktu menyiapkan ikan, dari pembersihan sampai pemotongan.</p>
          </div>
          <div className="features-grid">
            {features.map(([icon, title, description]) => (
              <article className="feature-card reveal" key={title}>
                <div className="feature-icon">{icon}</div>
                <h3 className="feature-title">{title}</h3>
                <p className="feature-desc">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="pengelola">
        <div className="container manager reveal">
          <img className="manager-photo" src={manager.photo} alt={manager.alt} loading="lazy" />
          <div>
            <span className="section-tag">Pengelola Usaha</span>
            <h2 className="section-title">{manager.name}</h2>
            <p className="section-desc">Pengelola IkanSegarBersih di Pakansari, Cibinong. Punya pertanyaan soal stok, potongan, atau langganan? Tanyakan langsung lewat WhatsApp.</p>
            <a href={waLink('Halo, saya mau bertanya tentang ikan segar')} target="_blank" rel="noopener" className="btn btn-outline">Tanya via WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="faq section" id="faq">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-tag">Pertanyaan Umum</span>
            <h2 className="section-title">Semua yang Perlu Anda Tahu</h2>
            <p className="section-desc">Pertanyaan lain? Langsung chat WhatsApp, kami balas cepat.</p>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details className="faq-item reveal" key={question}>
                <summary
                  className="faq-question"
                  onClick={(event) => {
                    const currentItem = event.currentTarget.parentElement
                    document.querySelectorAll('.faq-item[open]').forEach((item) => {
                      if (item !== currentItem) item.removeAttribute('open')
                    })
                  }}
                >
                  {question}<span className="faq-icon">⌄</span>
                </summary>
                <div className="faq-answer">{answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta section" id="kontak">
        <div className="container">
          <h2 className="cta-title reveal">Siap Pesan Ikan untuk Usaha Anda?</h2>
          <p className="cta-desc reveal">Ikan Patin, Lele, dan Gurame yang sudah dibersihkan dan siap masak.</p>
          <div className="cta-actions">
            <a href={waLink('Halo, saya mau coba order ikan segar untuk UMKM saya')} target="_blank" rel="noopener" className="btn btn-primary reveal">Order Sekarang via WhatsApp</a>
            <a href={`tel:+${waNumber}`} className="btn btn-outline reveal">Hubungi Langsung</a>
          </div>
        </div>
      </section>

      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="footer-logo">IkanSegarBersih</a>
              <p className="footer-desc">Ikan Patin, Lele, dan Gurame segar dibersihkan di tempat. Harga grosir untuk UMKM, warung, catering, dan rumah makan.</p>
              <ul className="footer-links">
                {identity.map(({ label, value }) => (value
                  ? <li key={label}>{label}: {value}</li>
                  : import.meta.env.DEV && <li key={label}><Isi>{label}</Isi></li>
                ))}
              </ul>
            </div>
            <nav><h4 className="footer-title">Produk</h4><ul className="footer-links"><li><a href="#produk">Ikan Patin</a></li><li><a href="#produk">Ikan Lele</a></li><li><a href="#produk">Ikan Gurame</a></li><li><a href="#paket">Paket & Harga</a></li></ul></nav>
            <nav><h4 className="footer-title">Bantuan</h4><ul className="footer-links"><li><a href="#faq">FAQ</a></li><li><a href={waLink('Halo, saya mau bertanya')} target="_blank" rel="noopener">Chat WhatsApp</a></li><li><a href={`tel:+${waNumber}`}>Telepon</a></li><li><a href="#kontak">Kirim Pesan</a></li></ul></nav>
            <nav><h4 className="footer-title">Info</h4><ul className="footer-links">{policies.map(({ label, url }) => (url
              ? <li key={label}><a href={url}>{label}</a></li>
              : import.meta.env.DEV && <li key={label}><Isi>halaman {label}</Isi></li>
            ))}<li><a href="#faq">Keluhan Pesanan</a></li><li><a href="#paket">Jadi Mitra</a></li></ul></nav>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} IkanSegarBersih. Dibangun untuk UMKM Indonesia.</p>
          </div>
        </div>
      </footer>

      <div className="wa-float" aria-label="Chat WhatsApp">
       <a
          href={waLink('Halo, saya mau tanya tentang ikan segar')}
          target="_blank"
          rel="noopener"
          aria-label="Order via WhatsApp"
        >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.472.099-.174.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.051 21.785h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
        <span className="wa-tooltip">Order Cepat via WhatsApp</span>
        </a>                      
      </div>
    </>
  )
}

export default App
