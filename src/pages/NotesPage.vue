<template>
  <f7-page>
    <f7-navbar title="Listen" large />
    <div class="hint">„Kopieren“ tippen, dann in Apple Notizen einfügen. In Notizen die Zeilen markieren und „Checkliste“ wählen.</div>
    <div v-for="c in checklists" :key="c.id" class="card">
      <h3>
        <span>{{ c.emoji }} {{ c.title }}</span>
        <button class="copy-btn" :style="{ background: c.color }" @click="copy(c)">{{ done === c.id ? '✓ Kopiert' : 'Kopieren' }}</button>
      </h3>
      <div v-for="it in c.items" :key="it" class="note-line">
        <span class="box" v-if="c.id !== 'ausgaben'"></span><span>{{ it }}</span>
      </div>
    </div>
    <div class="pad-bottom"></div>
  </f7-page>
</template>

<script setup>
import { ref } from 'vue';
import { checklists } from '../data/trip.js';
import { copyText } from '../utils.js';

const done = ref(null);
async function copy(c) {
  const text = c.title + '\n' + c.items.join('\n');
  if (await copyText(text)) {
    done.value = c.id;
    setTimeout(() => { if (done.value === c.id) done.value = null; }, 2500);
  }
}
</script>
