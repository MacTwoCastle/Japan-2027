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

    <div class="card" :style="{ '--dot': stations[day.station].grad[0] }">
      <h3>✨ Highlights</h3>
      <ul><li v-for="h in day.highlights" :key="h">{{ h }}</li></ul>
    </div>

    <div class="card tips" v-if="day.tips.length">
      <h3>💡 Tipps vom Reiseleiter</h3>
      <ul><li v-for="t in day.tips" :key="t">{{ t }}</li></ul>
    </div>

    <div class="card">
      <h3>🛏️ Übernachtung</h3>
      <div style="font-size:15px">{{ day.overnight }}</div>
      <div style="font-size:13px;opacity:.6;margin-top:4px" v-if="day.id !== 1 && day.id !== 12">Hotelname: siehe privates Reise-PDF / Reiseunterlagen</div>
      <a v-if="day.map" class="btn-map external" :href="mapsUrl(day.map)" target="_blank" rel="noopener">🗺️ In Karten öffnen</a>
    </div>

    <div class="daynav">
      <a v-if="prev" :href="`/day/${prev.id}/`">← Tag {{ prev.id }}</a>
      <a v-if="next" :href="`/day/${next.id}/`">Tag {{ next.id }} →</a>
    </div>
  </f7-page>
</template>

<script setup>
import { days, stations } from '../data/trip.js';
import { gradient, longDate, mapsUrl, MEAL } from '../utils.js';

const props = defineProps({ f7route: Object });
const day = days.find(d => String(d.id) === props.f7route.params.id) || days[0];
const prev = days.find(d => d.id === day.id - 1);
const next = days.find(d => d.id === day.id + 1);
</script>
