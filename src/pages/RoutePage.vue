<template>
  <f7-page>
    <f7-navbar title="Route" large />
    <div class="hint">Von Hiroshima bis Tokio: 5 Stationen, 12 Tage, überwiegend mit Shinkansen und Bahn.</div>
    <div class="timeline">
      <template v-for="(s, i) in stops" :key="s.key">
        <div class="tl-item">
          <div class="tl-dot" :style="{ background: gradient(s.key) }">{{ stations[s.key].emoji }}</div>
          <h4>{{ stations[s.key].name }}<span class="kj">{{ stations[s.key].kanji }}</span></h4>
          <div class="meta">{{ s.when }} · {{ s.what }}</div>
          <a class="btn-map external" :href="mapsUrl(s.q)" target="_blank" rel="noopener" style="margin-top:0">🗺️ Karte</a>
        </div>
        <div v-if="s.next" class="tl-travel">{{ s.next }}</div>
      </template>
    </div>
    <div class="hint">Kartenlinks öffnen Apple Karten und brauchen Internet. Offline-Karten folgen.</div>
    <div class="pad-bottom"></div>
  </f7-page>
</template>

<script setup>
import { stations } from '../data/trip.js';
import { gradient, mapsUrl } from '../utils.js';

const stops = [
  { key: 'hiroshima', when: '20.–22. Mai', what: 'Friedenspark, Miyajima', q: 'Hiroshima Peace Memorial Park', next: '🚄 Shinkansen' },
  { key: 'okayama',   when: '22.–23. Mai', what: 'Naoshima Kunstinsel', q: 'Okayama Station', next: '🚄 Shinkansen via Himeji, Osaka · 🚡 Standseilbahn' },
  { key: 'koya',      when: '23.–25. Mai', what: 'Tempelherberge, Okunoin', q: 'Koyasan Okunoin', next: '🚃 Zug' },
  { key: 'kyoto',     when: '25.–27. Mai', what: 'Kochkurs, Kinkaku-ji, Fushimi Inari', q: 'Kyoto Station', next: '🚄 Shinkansen via Kamakura' },
  { key: 'tokyo',     when: '27.–30. Mai', what: 'Harajuku, Shibuya, Asakusa', q: 'Tokyo Station', next: null }
];
</script>
