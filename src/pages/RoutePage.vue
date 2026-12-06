<template>
  <f7-page>
    <f7-navbar title="Route" large />
    <div class="hint">Alle Strecken Tag für Tag mit Zeiten und Entfernungen. Flugzeiten sind aus der Reisebestätigung, alle anderen Zeiten Richtwerte („ca.“).</div>

    <div class="card">
      <h3>🗾 Gesamtroute</h3>
      <MapView map-key="overview" :legs="overviewLegs" />
      <div class="small-note">Luftlinien. Bahn- und Flugstrecken sind länger bzw. folgen anderen Wegen.</div>
    </div>

    <div class="legend">
      <span v-for="(m, k) in MODES" :key="k">{{ m.icon }} {{ m.label }}</span>
    </div>

    <div v-for="d in days" :key="d.id" class="card route-day">
      <h3>
        <span class="rd-badge" :style="{ background: gradient(d.station) }">{{ d.id }}</span>
        <span class="rd-title">{{ parts(d.date).wd }} {{ parts(d.date).day }}. {{ parts(d.date).mon }} · {{ d.title }}</span>
      </h3>
      <div class="budget">
        <div><span>Reisezeit</span><b>{{ budget[d.id].travel }}</b></div>
        <div><span>Sightseeing</span><b>{{ budget[d.id].sight }}</b></div>
      </div>
      <LegList :legs="legs[d.id]" />
      <MapView :map-key="d.id" :legs="legs[d.id]" />
      <a class="btn-map" :href="`/day/${d.id}/`" style="margin-top:12px">Tag {{ d.id }} ansehen</a>
    </div>
    <div class="pad-bottom"></div>
  </f7-page>
</template>

<script setup>
import { days } from '../data/trip.js';
import { legs, budget, MODES } from '../data/schedule.js';
import { gradient, parts } from '../utils.js';
import LegList from '../components/LegList.vue';
import MapView from '../components/MapView.vue';

const overviewLegs = [
  { mode: 'flight', from: 'hiroshima', to: 'hiroshima' },
  { mode: 'shinkansen', from: 'hiroshima', to: 'okayama' },
  { mode: 'shinkansen', from: 'okayama', to: 'koya' },
  { mode: 'train', from: 'koya', to: 'kyoto' },
  { mode: 'shinkansen', from: 'kyoto', to: 'tokyo' }
];
</script>
