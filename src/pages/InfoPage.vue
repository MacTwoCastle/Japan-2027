<template>
  <f7-page>
    <f7-navbar title="Infos" large />
    <div class="hint">Praktisches von A bis Z – tippen zum Aufklappen.</div>
    <div v-for="s in infoSections" :key="s.id" class="info-card" :class="{ open: open === s.id }">
      <div class="info-head" @click="open = open === s.id ? null : s.id">
        <div class="ic" :style="{ background: s.color }">{{ s.emoji }}</div>
        <div>{{ s.title }}</div>
        <div class="chev">›</div>
      </div>
      <div class="info-body" :style="{ '--c': s.color }">
        <ul><li v-for="it in s.items" :key="it">{{ it }}</li></ul>
      </div>
    </div>
    <div class="pad-bottom"></div>
  </f7-page>
</template>

<script setup>
import { ref } from 'vue';
import { infoSections } from '../data/trip.js';
const open = ref('einreise');
</script>
