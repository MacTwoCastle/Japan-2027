<template>
  <f7-page>
    <f7-navbar title="Listen" large />
    <div class="hint">„Kopieren“ tippen, dann in Apple Notizen einfügen. In Notizen die Zeilen markieren und „Checkliste“ wählen.</div>
    <div v-for="c in checklists" :key="c.id" class="card">
      <h3>
        <span>{{ c.emoji }} {{ c.title }}</span>
        <button class="copy-btn" :style="{ background: c.color }" @click="copy(c)">{{ done === c.id ? '✓ Kopiert' : 'Kopieren' }}</button>
      </h3>
      <div v-for="it in c.items" :key="txt(it)" class="note-line" :class="{ done: isDone(it) }">
        <span class="box" :class="{ checked: isDone(it) }" v-if="c.id !== 'ausgaben'">{{ isDone(it) ? '✓' : '' }}</span><span>{{ txt(it) }}</span>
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
const txt = i => (typeof i === 'string' ? i : i.t);
const isDone = i => typeof i !== 'string' && !!i.done;
async function copy(c) {
  const text = c.title + '\n' + c.items.filter(i => !isDone(i)).map(txt).join('\n');
  if (await copyText(text)) {
    done.value = c.id;
    setTimeout(() => { if (done.value === c.id) done.value = null; }, 2500);
  }
}
</script>
