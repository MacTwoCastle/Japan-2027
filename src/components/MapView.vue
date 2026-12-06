<template>
  <div class="mapbox">
    <div class="mapwrap" :style="{ aspectRatio: `${m.w} / ${m.h}` }">
      <img :src="base + 'maps/' + mapKey + '.jpg'" :alt="'Karte ' + mapKey" loading="lazy" />
      <svg :viewBox="`0 0 ${m.w} ${m.h}`" preserveAspectRatio="none">
        <g v-for="(s, i) in segs" :key="i">
          <path :d="s.d" fill="none" stroke="#fff" :stroke-width="s.w + 4" stroke-linecap="round" opacity=".85" />
          <path :d="s.d" fill="none" :stroke="s.c" :stroke-width="s.w" stroke-linecap="round" :stroke-dasharray="s.dash" />
        </g>
        <g v-for="(p, i) in shown" :key="p.id">
          <circle :cx="p.x" :cy="p.y" r="14" fill="#bc002d" stroke="#fff" stroke-width="3" />
          <text :x="p.x" :y="p.y + 5" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">{{ i + 1 }}</text>
          <text :x="lx(p)" :y="p.y - 20" :text-anchor="p.x > m.w * 0.62 ? 'end' : 'start'" font-size="22" font-weight="700"
                fill="#1b1b1f" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">{{ p.name }}</text>
        </g>
      </svg>
    </div>
    <div class="map-credit">© OpenStreetMap-Mitwirkende · Kacheln: OpenStreetMap Frankreich</div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import maps from '../data/maps.json';

const props = defineProps({ mapKey: { type: [String, Number], required: true }, legs: { type: Array, default: () => [] } });
const base = import.meta.env.BASE_URL;
const m = computed(() => maps[props.mapKey]);
const shown = computed(() => {
  const out = [];
  for (const p of m.value.pts) {
    const near = out.find(o => Math.hypot(o.x - p.x, o.y - p.y) < 72);
    if (near) near.name += ' · ' + p.name; else out.push({ ...p });
  }
  return out;
});
const lx = p => p.x > m.value.w * 0.62 ? p.x + 12 : p.x - 12;
const STYLE = {
  flight: { c: '#1565c0', w: 5, dash: '14 10' },
  shinkansen: { c: '#bc002d', w: 6, dash: null },
  train: { c: '#37474f', w: 5, dash: null },
  ferry: { c: '#0288d1', w: 5, dash: '3 9' },
  cable: { c: '#ef6c00', w: 6, dash: null },
  metro: { c: '#6a1b9a', w: 5, dash: null },
  walk: { c: '#2e7d32', w: 5, dash: '2 8' }
};
const segs = computed(() => {
  const byId = Object.fromEntries(m.value.pts.map(p => [p.id, p]));
  const out = [];
  const seen = new Set();
  for (const l of props.legs) {
    const a = byId[l.from], b = byId[l.to];
    if (!a || !b || l.from === l.to) continue;
    const key = [l.from, l.to].sort().join('|') + l.mode;
    if (seen.has(key)) continue;
    seen.add(key);
    const st = STYLE[l.mode] || STYLE.train;
    let d = `M${a.x},${a.y} L${b.x},${b.y}`;
    if (l.mode === 'flight') {
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y;
      d = `M${a.x},${a.y} Q${mx - dy * 0.18},${my + dx * 0.18 - 20} ${b.x},${b.y}`;
    }
    out.push({ d, ...st });
  }
  return out;
});
</script>
