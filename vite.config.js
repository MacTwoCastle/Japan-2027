import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { VitePWA } from 'vite-plugin-pwa';

// Basis-Pfad für GitHub Pages: https://<user>.github.io/Japan-2027/
export default defineConfig({
  base: '/Japan-2027/',
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Japan 2027',
        short_name: 'Japan 2027',
        description: 'Reiseinformationen Japan 2027',
        lang: 'de',
        start_url: '/Japan-2027/',
        scope: '/Japan-2027/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#bc002d',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      },
      workbox: { maximumFileSizeToCacheInBytes: 3000000, globPatterns: ['**/*.{js,css,html,svg,png,jpg,json,woff,woff2,ttf}'] }
    })
  ]
});
