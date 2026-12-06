<template>
  <f7-page>
    <f7-navbar :title="stations[city.station].name" back-link="Zurück" />
    <div class="city-hero" :style="{ background: gradient(city.station) }">
      <div class="cc-img" v-if="w.img" :style="{ backgroundImage: `url(${base}${w.img.src})` }"></div>
      <div class="cc-shade"></div>
      <div class="cc-body">
        <div class="cc-k">{{ stations[city.station].kanji }}</div>
        <h1>{{ stations[city.station].name }}</h1>
        <div class="cc-t">{{ city.tagline }}</div>
        <div class="cc-m">{{ city.nights }}</div>
      </div>
    </div>
    <div class="img-credit" v-if="w.img">
      Bild: <a class="external" :href="w.img.page" target="_blank" rel="noopener">{{ w.img.author }}</a>, {{ w.img.license }} (Wikimedia Commons)
    </div>

    <div class="card">
      <h3>📘 Aus den Reiseunterlagen</h3>
      <ul><li v-for="x in city.docs" :key="x">{{ x }}</li></ul>
    </div>

    <div class="card">
      <h3>📅 Tage in {{ stations[city.station].name }}</h3>
      <a v-for="d in cityDays" :key="d.id" class="mini-day" :href="`/day/${d.id}/`">
        <span class="md-d" :style="{ background: gradient(d.station) }">{{ parts(d.date).day }}.{{ parts(d.date).mon }}</span>
        <span class="md-t">Tag {{ d.id }}: {{ d.title }}</span>
        <span class="md-c">›</span>
      </a>
    </div>

    <div class="card">
      <h3>🗺️ Karte</h3>
      <MapView :map-key="mapKey" :legs="legs[mapKey]" />
      <div class="maplinks">
        <a class="btn-map external" :href="pinUrl(pin)" target="_blank" rel="noopener">Apple Karten</a>
      </div>
    </div>

    <div class="card">
      <h3>📖 Grundinformationen</h3>
      <div class="wiki-text">{{ w.extract }}</div>
      <div class="wiki-src">Quelle: <a class="external" :href="w.url" target="_blank" rel="noopener">Wikipedia – {{ w.title }}</a>, Text unter <a class="external" href="https://creativecommons.org/licenses/by-sa/4.0/deed.de" target="_blank" rel="noopener">CC BY-SA 4.0</a>, Autor:innen siehe Artikelversionsgeschichte. Gekürzt.</div>
    </div>
    <div class="card prog-head" v-if="progSights.length || extras.length"><h3>🎌 Im Programm</h3><div class="small-note" style="margin:0">Stationen, die Marco Polo fest vorsieht, ausführlicher beschrieben. Zeiten sind Richtwerte.</div></div>
    <div class="card" v-for="x in progSights" :key="x.key">
      <h3>📍 {{ x.title }}</h3>
      <div class="sight-when">{{ x.when }}</div>
      <img v-if="x.w && x.w.img" class="inline-img" :src="base + x.w.img.src" :alt="x.title" loading="lazy" />
      <div class="img-credit" style="margin:4px 0 8px" v-if="x.w && x.w.img">Bild: <a class="external" :href="x.w.img.page" target="_blank" rel="noopener">{{ x.w.img.author }}</a>, {{ x.w.img.license }} (Wikimedia Commons)</div>
      <div style="font-size:15px;line-height:1.5">{{ x.text }}</div>
      <ul class="ta-tips" v-if="x.facts"><li v-for="f in x.facts" :key="f">{{ f }}</li></ul>
      <div class="wiki-src" v-if="x.w && x.w.url">Mehr: <a class="external" :href="x.w.url" target="_blank" rel="noopener">Wikipedia – {{ x.w.title }}</a></div>
    </div>
    <div class="card" v-for="x in extras" :key="x.title">
      <h3>📌 {{ x.title }}</h3>
      <div style="font-size:15px;line-height:1.5;margin-bottom:8px">{{ x.blurb }}</div>
      <div class="wiki-text" v-if="x.w.extract">{{ short(x.w.extract) }}</div>
      <div class="img-credit" style="margin:6px 0 0" v-if="x.w.img">Bild: <a class="external" :href="x.w.img.page" target="_blank" rel="noopener">{{ x.w.img.author }}</a>, {{ x.w.img.license }}</div>
      <img v-if="x.w.img" class="inline-img" :src="base + x.w.img.src" :alt="x.title" loading="lazy" />
      <div class="wiki-src">Quelle: <a class="external" :href="x.w.url" target="_blank" rel="noopener">Wikipedia – {{ x.w.title }}</a> (CC BY-SA 4.0)</div>
    </div>

    <div class="card own">
      <h3>⭐ Eigene Empfehlungen</h3>
      <div class="rec" v-for="r in city.own" :key="r.title">
        <div class="rec-t">{{ r.title }}</div>
        <div class="rec-x">{{ r.text }}</div>
      </div>
      <div class="small-note" v-if="!city.own.length">Noch leer. Hier kommen später Ihre eigenen Empfehlungen und Notizen hin.</div>
    </div>

    <div class="card" v-if="city.stay">
      <h3>🏯 Tempelübernachtung</h3>
      <ul><li v-for="x in city.stay" :key="x">{{ x }}</li></ul>
      <div class="small-note">Zusammengefasst aus Tempel- und Tourismusseiten (Stand Dezember 2026). Jeder Tempel hat eigene Regeln.</div>
    </div>

    <div class="card" v-if="city.eat">
      <h3>🍜 Essen gehen (Tripadvisor)</h3>
      <div class="small-note" style="margin:0 0 8px">{{ city.eat.when }} {{ city.eat.note }} Stand {{ city.eat.date }}.</div>
      <div class="ta" v-for="(r, i) in city.eat.items" :key="r.name">
        <div class="ta-head"><span class="ta-rank">{{ i + 1 }}</span><span class="ta-name">{{ r.name }}</span></div>
        <div class="ta-meta">★ {{ r.rating }} ({{ r.count }}) · {{ r.kitchen }} · {{ r.price }}</div>
        <ul class="ta-tips">
          <li>{{ r.tip }}</li>
          <li>Reservierung: {{ r.res }} · Zeiten: {{ r.hours }}</li>
          <li>Vegetarisch: {{ r.veg }}</li>
        </ul>
        <a class="external ta-link" :href="r.url" target="_blank" rel="noopener">Tripadvisor ansehen</a>
      </div>
      <div class="small-note">Preisniveau: € günstig, €€–€€€ mittel, €€€€ gehoben (Tripadvisor). Rechnen Sie beim Kurs mit ca. 174 ¥ je €. Öffnungszeiten stammen meist nur vom Abruftag, „laut Lokal“ ist Eigenwerbung. Reservierung, Öffnungszeiten und Preise vorab prüfen. Kaiseki und Izakayas von Einheimischen sind auf Tripadvisor kaum vertreten.</div>
      <div class="rec-s">Quelle: <a class="external" :href="city.eat.list" target="_blank" rel="noopener">{{ city.eat.src }}</a>, in eigenen Worten zusammengefasst.</div>
    </div>

    <div class="card" v-if="city.free">
      <h3>🗓️ Vorschläge für die freie Zeit</h3>
      <div class="rec" v-for="f in city.free" :key="f.slot">
        <div class="rec-t">{{ f.slot }}</div>
        <div class="rec-x">{{ f.what }}</div>
        <div class="rec-s">Anreise: {{ f.how }} · Zeit: {{ f.time }}</div>
      </div>
      <div class="small-note">{{ city.id === 'tokyo' ? 'Rangfolge aus Tripadvisor, Anreise und Zeitbedarf sind Einschätzungen. Öffnungs- und Schließtage vorab prüfen (z. B. Shinjuku Gyoen meist montags zu).' : 'Zeitbedarf ist geschätzt, Preise und Zeiten stammen aus Webquellen. Vor Ort prüfen.' }}</div>
    </div>

    <div class="card">
      <h3>🔎 Empfehlungen (Recherche)</h3>
      <div class="rec" v-for="r in city.recs" :key="r.title">
        <div class="rec-t">{{ r.title }}</div>
        <div class="rec-x">{{ r.text }}</div>
        <div class="rec-s" v-if="r.src.url">Quelle: <a class="external" :href="r.src.url" target="_blank" rel="noopener">{{ r.src.name }}</a></div>
        <div class="rec-s" v-else>Quelle: {{ r.src.name }}</div>
      </div>
      <div class="small-note">Zusammengefasst aus Reiseportalen und Reiseführern (Stand Dezember 2026). Öffnungszeiten und Preise vor Ort prüfen.</div>
    </div>

    <div class="card" v-for="t in tSets" :key="t.title || 'x'">
      <h3>🏆 Tripadvisor Top 10<span v-if="t.title"> – {{ t.title }}</span></h3>
      <div class="small-note" style="margin:0 0 8px">Stand {{ t.date }} · ✔ = bereits im Marco-Polo-Programm. {{ t.note }} Preise stammen oft nur aus einzelnen Bewertungen, bitte prüfen.</div>
      <div class="ta" v-for="it in t.items" :key="it.rank" :class="{ prog: it.prog }">
        <div class="ta-head">
          <span class="ta-rank">{{ it.rank }}</span>
          <span class="ta-name">{{ it.name }}</span>
          <span class="ta-ok" v-if="it.prog">✔</span>
        </div>
        <div class="ta-meta">★ {{ it.rating }} ({{ it.count }})
          <span v-if="it.dur"> · ⏱ {{ it.dur }}</span><span v-if="it.fee"> · 🎫 {{ it.fee }}</span><span v-if="it.hours"> · 🕒 {{ it.hours }}</span></div>
        <ul class="ta-tips"><li v-for="x in it.tips" :key="x">{{ x }}</li></ul>
        <a class="external ta-link" :href="taUrl(it)" target="_blank" rel="noopener">Tripadvisor ansehen</a>
      </div>
      <div class="rec-t" style="margin-top:12px">Häufige Kritikpunkte</div>
      <ul class="ta-tips"><li v-for="x in t.critic" :key="x">{{ x }}</li></ul>
      <div class="rec-s">Quelle: <a class="external" :href="t.list" target="_blank" rel="noopener">Tripadvisor – Top-Sehenswürdigkeiten</a>, in eigenen Worten zusammengefasst.</div>
    </div>

    <div class="pad-bottom"></div>
  </f7-page>
</template>

<script setup>
import { computed } from 'vue';
import { cityById } from '../data/cities.js';
import { sights } from '../data/sights.js';
import { ta, taUrl } from '../data/tripadvisor.js';
import { days, stations } from '../data/trip.js';
import { legs } from '../data/schedule.js';
import wiki from '../data/wiki.json';
import { gradient, parts, pinUrl } from '../utils.js';
import MapView from '../components/MapView.vue';

const props = defineProps({ f7route: Object });
const base = import.meta.env.BASE_URL;
const city = cityById[props.f7route.params.id] || cityById.hiroshima;
const w = wiki[city.wiki];
const tSets = [city.id, ...(city.taExtra || [])].map(k => ta[k]).filter(Boolean);
const cityDays = days.filter(d => city.days.includes(d.id));
const progSights = (sights[city.id] || []).map(x => ({ ...x, w: x.wiki ? wiki[x.wiki] : null }));
const progWiki = new Set(progSights.map(x => x.wiki));
const extras = (city.extras || []).filter(e => !progWiki.has(e.wiki)).map(e => ({ ...e, w: wiki[e.wiki] }));
// Kartenbild: der Tag, an dem der Aufenthalt am meisten "vor Ort" ist
const MAPDAY = { hiroshima: 3, miyajima: 3, okayama: 4, koya: 6, kyoto: 8, tokyo: 10 };
const PIN = { hiroshima: 'hiroshima', miyajima: 'miyajima', okayama: 'okayama', koya: 'koya', kyoto: 'kyoto', tokyo: 'tokyo' };
const mapKey = MAPDAY[city.id];
const pin = PIN[city.id];
const short = t => (t.length > 700 ? t.slice(0, t.lastIndexOf('. ', 700) + 1) : t);
</script>
