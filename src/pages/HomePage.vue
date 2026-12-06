<template>
  <f7-page>
    <div class="hero">
      <div class="sun"></div>
      <div class="kanji-bg">日本</div>
      <h1>Japan 2027</h1>
      <div class="sub">{{ trip.subtitle }}</div>
      <div class="chips">
        <span class="pill">📅 19.–30. Mai 2027</span>
        <span class="pill">🗓️ {{ trip.days }} Tage</span>
        <span class="pill">👥 Kleingruppe</span>
      </div>
      <div class="countdown" v-if="left > 0"><b>{{ left }}</b><span>Tage bis zur Abreise</span></div>
      <div class="countdown" v-else-if="left <= 0 && left >= -11"><b>Tag {{ -left + 1 }}</b><span>Die Reise läuft! 🎌</span></div>
    </div>

    <div class="route-strip">
      <div v-for="s in routeStops" :key="s" class="route-pill" :style="{ background: gradient(s) }">
        <div class="k">{{ stations[s].kanji }}</div>
        <div class="n">{{ stations[s].name }}</div>
      </div>
    </div>

    <div class="section-title">Reiseverlauf</div>
    <a v-for="d in days" :key="d.id" class="day-card" :href="`/day/${d.id}/`">
      <div class="side" :style="{ background: gradient(d.station, 160) }">
        <div class="wd">{{ parts(d.date).wd }}</div>
        <div class="d">{{ parts(d.date).day }}</div>
        <div class="m">{{ parts(d.date).mon }}</div>
        <div class="kb">{{ stations[d.station].kanji }}</div>
      </div>
      <div class="body">
        <div class="daynr">Tag {{ d.id }}<span v-if="isToday(d)" class="today-badge">HEUTE</span></div>
        <div class="t">{{ d.title }}</div>
        <div class="p">{{ stations[d.station].emoji }} {{ d.place }}</div>
        <div class="meals" v-if="d.meals.length">
          <span class="meal" v-for="m in d.meals" :key="m">{{ MEAL[m] }}</span>
        </div>
      </div>
    </a>
    <div class="pad-bottom"></div>
  </f7-page>
</template>

<script setup>
import { trip, days, stations } from '../data/trip.js';
import { parts, gradient, daysUntil, MEAL } from '../utils.js';

const routeStops = ['hiroshima', 'miyajima', 'okayama', 'koya', 'kyoto', 'tokyo'];
const left = daysUntil(trip.start);
const isToday = d => daysUntil(d.date) === 0;
</script>
