<template>
  <f7-page>
    <f7-navbar title="Reiseplan" large />
    <f7-list media-list inset strong>
      <f7-list-item v-for="d in days" :key="d.id" :link="`/day/${d.id}/`"
        :title="d.title" :subtitle="d.place" :after="d.date" />
    </f7-list>
  </f7-page>
</template>
<script setup>
import { days } from '../data/trip.js';
</script>
