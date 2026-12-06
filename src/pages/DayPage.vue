<template>
  <f7-page>
    <f7-navbar :title="day?.title" back-link="Zurück" />
    <f7-block-title>{{ day?.place }} · {{ day?.date }}</f7-block-title>
    <f7-block strong inset>{{ day?.notes }}</f7-block>
  </f7-page>
</template>
<script setup>
import { days } from '../data/trip.js';
const props = defineProps({ f7route: Object });
const day = days.find(d => String(d.id) === props.f7route.params.id);
</script>
