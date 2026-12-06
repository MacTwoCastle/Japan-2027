<template>
  <f7-page>
    <f7-navbar title="Städte" large />
    <div class="hint">Alle Stationen mit Reiseunterlagen, Grundinformationen und Empfehlungen.</div>
    <a v-for="c in cities" :key="c.id" class="city-card" :href="`/city/${c.id}/`"
       :style="{ background: gradient(c.station) }">
      <div class="cc-img" v-if="img(c)" :style="{ backgroundImage: `url(${base}${img(c)})` }"></div>
      <div class="cc-shade"></div>
      <div class="cc-body">
        <div class="cc-k">{{ stations[c.station].kanji }}</div>
        <div class="cc-n">{{ stations[c.station].name }}</div>
        <div class="cc-t">{{ c.tagline }}</div>
        <div class="cc-m">{{ c.nights }}</div>
      </div>
    </a>
    <div class="pad-bottom"></div>
  </f7-page>
</template>

<script setup>
import { cities } from '../data/cities.js';
import { stations } from '../data/trip.js';
import wiki from '../data/wiki.json';
import { gradient } from '../utils.js';
const base = import.meta.env.BASE_URL;
const img = c => wiki[c.wiki]?.img?.src;
</script>
