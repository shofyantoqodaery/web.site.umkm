import { useState } from 'react'
import { cuts, policies } from './dataUsaha.js'

const rupiah = (value) => `Rp${Math.round(value).toLocaleString('id-ID')}`
const kilo = (value) => `${value.toLocaleString('id-ID')} kg`

function buildMessage(items, total, address, note) {
  const lines = [
    'Halo, saya mau order ikan segar:',
    '',
    ...items.map(({ name, kg, cut, price }) => `- ${name}: ${kilo(kg)}, ${cut.toLowerCase()} (${rupiah(kg * price)})`),
    '',
    `Perkiraan harga ikan: ${rupiah(total)}, belum termasuk ongkir`,
    `Alamat antar: ${address}`,
  ]
  if (note) lines.push(`Catatan: ${note}`)
  lines.push('', 'Mohon konfirmasi stok, ongkir, dan harga akhirnya.')
  return lines.join('\n')
}

function openWhatsApp(url) {
  const tab = window.open(url, '_blank')
  if (tab) tab.opener = null
  // Browser di dalam aplikasi (misalnya Instagram) bisa memblokir tab baru.
  else window.location.href = url
}

function OrderForm({ products, weights, onWeightChange, waLink }) {
  const [chosenCuts, setChosenCuts] = useState({})
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const items = products
    .map((product) => ({
      ...product,
      kg: Number(weights[product.id] || 0),
      cut: chosenCuts[product.id] || cuts[0],
    }))
    .filter(({ kg }) => kg !== 0)
  const total = items.reduce((sum, { kg, price }) => sum + Math.max(kg, 0) * price, 0)

  const errors = {}
  items.forEach(({ id, name, kg, minKg }) => {
    if (kg < minKg) errors[`kg-${id}`] = `Minimum order ${name} ${minKg} kg.`
  })
  if (items.length === 0) errors[`kg-${products[0].id}`] = 'Isi berat minimal satu jenis ikan.'
  if (!address.trim()) errors.alamat = 'Isi alamat antar.'

  const errorProps = (field) =>
    submitted && errors[field] ? { 'aria-invalid': true, 'aria-describedby': `${field}-error` } : {}
  const errorText = (field) =>
    submitted && errors[field] && <p className="order-error" id={`${field}-error`}>{errors[field]}</p>

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    const fields = ['alamat', ...products.map(({ id }) => `kg-${id}`)].filter((field) => errors[field])
    if (fields.length > 0) {
      const inputs = [...event.currentTarget.elements]
      inputs.find((input) => fields.includes(input.id))?.focus()
      return
    }
    openWhatsApp(waLink(buildMessage(items, total, address.trim(), note.trim())))
  }

  return (
    <form className="order-form" onSubmit={handleSubmit} noValidate>
      {products.map(({ id, name, price, minKg }) => (
        <fieldset className="order-item" key={id}>
          <legend>{name}</legend>
          <p className="order-hint">{rupiah(price)}/kg, min. {minKg} kg</p>
          <div className="order-field">
            <label htmlFor={`kg-${id}`}>Berat (kg)</label>
            <input
              id={`kg-${id}`}
              type="number"
              inputMode="decimal"
              min="0"
              step="any"
              placeholder="0"
              value={weights[id] || ''}
              onChange={(event) => onWeightChange(id, event.target.value)}
              {...errorProps(`kg-${id}`)}
            />
          </div>
          <div className="order-field">
            <label htmlFor={`potongan-${id}`}>Potongan</label>
            <select
              id={`potongan-${id}`}
              value={chosenCuts[id] || cuts[0]}
              onChange={(event) => setChosenCuts({ ...chosenCuts, [id]: event.target.value })}
            >
              {cuts.map((cut) => <option key={cut}>{cut}</option>)}
            </select>
          </div>
          {errorText(`kg-${id}`)}
        </fieldset>
      ))}

      <div className="order-field">
        <label htmlFor="alamat">Alamat antar</label>
        <textarea
          id="alamat"
          rows="3"
          autoComplete="street-address"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          {...errorProps('alamat')}
        />
        {errorText('alamat')}
      </div>

      <div className="order-field">
        <label htmlFor="catatan">Catatan (opsional)</label>
        <input
          id="catatan"
          type="text"
          placeholder="Misalnya tanggal dan jam antar"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
      </div>

      <div className="order-total" aria-live="polite">
        <span>Perkiraan harga ikan</span>
        <strong>{rupiah(total)}</strong>
      </div>
      <p className="order-hint">Belum termasuk ongkir. Harga akhir dikonfirmasi lewat WhatsApp.</p>

      <button type="submit" className="btn btn-wa">Kirim Pesanan via WhatsApp</button>
      <p className="order-hint">WhatsApp akan terbuka dengan pesan yang sudah terisi. Periksa dulu, lalu kirim.</p>
      <p className="order-hint order-links">
        {policies.filter(({ url }) => url).map(({ label, url }) => <a href={url} target="_blank" rel="noopener" key={label}>{label}</a>)}
      </p>
    </form>
  )
}

export default OrderForm
