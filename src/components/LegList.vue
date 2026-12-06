<template>
  <div class="legs">
    <div v-for="(l, i) in legs" :key="i" class="leg">
      <div class="leg-ic">{{ MODES[l.mode].icon }}</div>
      <div class="leg-main">
        <div class="leg-route">{{ pname(l.from) }}<span v-if="l.from !== l.to"> → {{ pname(l.to) }}</span></div>
        <div class="leg-time">
          <b v-if="l.dep">{{ l.dep }} → {{ l.arr }}</b>
          <b v-else>{{ l.dur }}</b>
          <span v-if="l.dep"> · {{ l.dur }}</span>
          <span v-if="kmLabel(l)"> · {{ kmLabel(l) }}</span>
        </div>
        <div class="leg-note">{{ l.note }}</div>
        <div class="leg-src" v-if="l.fix">✔ laut Reisebestätigung (vorläufige Zeit)</div>
        <div class="leg-links" v-if="l.from !== l.to && l.mode !== 'flight'">
          <a class="external" :href="dirUrl(l.from, l.to, l.mode)" target="_blank" rel="noopener">Apple Karten</a>
          <a class="external" :href="googleDirUrl(l.from, l.to, l.mode)" target="_blank" rel="noopener">Google Maps</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { places, MODES, kmLabel } from '../data/schedule.js';
import { dirUrl, googleDirUrl } from '../utils.js';
defineProps({ legs: { type: Array, required: true } });
const pname = id => places[id].name;
</script>
