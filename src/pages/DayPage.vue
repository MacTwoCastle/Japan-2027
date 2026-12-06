<template>
  <f7-page>
    <f7-navbar :title="`Tag ${day.id}`" back-link="Zurück" />
    <div class="day-hero" :style="{ background: gradient(day.station) }">
      <div class="kb">{{ stations[day.station].kanji }}</div>
      <div class="eyebrow">{{ longDate(day.date) }} · Tag {{ day.id }} von 12</div>
      <h1>{{ day.title }}</h1>
      <div class="place">{{ stations[day.station].emoji }} {{ day.place }}</div>
      <div class="chips" v-if="day.meals.length" style="margin-top:12px">
        <span class="pill" v-for="m in day.meals" :key="m">🍽️ {{ MEAL[m] }} inklusive</span>
      </div>
    </div>

    <div class="card">
      <h3>📖 Der Tag im Überblick</h3>
      <div style="font-size:15px;line-height:1.5">{{ day.summary }}</div>
    </div>

    <div class="card">
      <h3>🕒 Zeiten &amp; Tagesablauf</h3>
      <div class="budget">
        <div><span>Reisezeit</span><b>{{ budget[day.id].travel }}</b></div>
        <div><span>Sightseeing</span><b>{{ budget[day.id].sight }}</b></div>
      </div>
      <div class="slot" v-for="s in slots[day.id]" :key="s.t + s.txt" :class="s.kind">
        <div class="st">{{ s.t }}</div>
        <div class="sx">{{ KIND[s.kind] }} {{ s.txt }}</div>
      </div>
      <div class="small-note">Feste Uhrzeiten nur bei Flügen (Reisebestätigung). Alle anderen Zeiten sind Richtwerte aus dem Programm und dem Fahrplan; der Scout legt die Details vor Ort fest.</div>
    </div>

    <div class="card">
      <h3>🧭 Strecken</h3>
      <LegList :legs="legs[day.id]" />
    </div>

    <div class="card" :style="{ '--dot': stations[day.station].grad[0] }">
      <h3>🗺️ Karte</h3>
      <MapView :map-key="day.id" :legs="legs[day.id]" />
      <div class="maplinks" v-if="day.map">
        <a class="btn-map external" :href="mapsUrl(day.map)" target="_blank" rel="noopener">Apple Karten</a>
      </div>
    </div>

    <div class="card" :style="{ '--dot': stations[day.station].grad[0] }">
      <h3>✨ Highlights</h3>
      <ul><li v-for="h in day.highlights" :key="h">{{ h }}</li></ul>
    </div>

    <div class="card tips" v-if="day.tips.length">
      <h3>💡 Tipps vom Reiseleiter</h3>
      <ul><li v-for="t in day.tips" :key="t">{{ t }}</li></ul>
    </div>

    <div class="card" v-if="city">
      <h3>🏙️ Mehr zur Stadt</h3>
      <a class="btn-map" :href="`/city/${city.id}/`">{{ stations[city.station].kanji }} {{ stations[city.station].name }} ansehen</a>
    </div>

    <div class="card">
      <h3>🛏️ Übernachtung</h3>
      <div style="font-size:15px">{{ day.overnight }}</div>
      <div style="font-size:13px;opacity:.6;margin-top:4px" v-if="day.id !== 1 && day.id !== 12">Hotelname: siehe privates Reise-PDF / Reiseunterlagen</div>
    </div>

    <div class="daynav">
      <a v-if="prev" :href="`/day/${prev.id}/`">← Tag {{ prev.id }}</a>
      <a v-if="next" :href="`/day/${next.id}/`">Tag {{ next.id }} →</a>
    </div>
  </f7-page>
</template>

<script setup>
import { days, stations } from '../data/trip.js';
import { legs, slots, budget } from '../data/schedule.js';
import { cities } from '../data/cities.js';
import { gradient, longDate, mapsUrl, MEAL } from '../utils.js';
import LegList from '../components/LegList.vue';
import MapView from '../components/MapView.vue';

const props = defineProps({ f7route: Object });
const day = days.find(d => String(d.id) === props.f7route.params.id) || days[0];
const prev = days.find(d => d.id === day.id - 1);
const next = days.find(d => d.id === day.id + 1);
const city = cities.find(c => c.station === day.station) || null;
const KIND = { travel: '🚆', tour: '📍', free: '☕', meal: '🍽️', rest: '😴' };
</script>
