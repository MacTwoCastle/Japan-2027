<template>
  <f7-page>
    <f7-navbar title="Notizen" large />
    <f7-list inset strong>
      <f7-list-item v-for="n in notes" :key="n.title" :title="n.title" :footer="n.text" />
    </f7-list>
  </f7-page>
</template>
<script setup>
import { notes } from '../data/trip.js';
</script>
