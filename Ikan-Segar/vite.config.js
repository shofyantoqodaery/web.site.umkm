import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Pratinjau link butuh alamat lengkap (https://...). Alamat diambil dari
// VITE_SITE_URL di file .env, atau dari URL yang disediakan Netlify saat build.
function siteUrl(url) {
  return {
    name: 'site-url',
    transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', url),
  }
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const url = (env.VITE_SITE_URL || env.URL || '').replace(/\/+$/, '')

  if (command === 'build' && !url) {
    console.warn('VITE_SITE_URL belum diisi: gambar pratinjau link tidak akan muncul di WhatsApp.')
  }

  return { plugins: [react(), siteUrl(url)] }
})
