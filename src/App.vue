<template>
  <f7-app v-bind="f7params">
    <f7-views tabs class="safe-areas">
      <f7-toolbar tabbar icons bottom>
        <f7-link tab-link="#tab-plan" tab-link-active icon-f7="calendar" text="Reiseplan" />
        <f7-link tab-link="#tab-map" icon-f7="map" text="Karte" />
        <f7-link tab-link="#tab-notes" icon-f7="doc_text" text="Notizen" />
      </f7-toolbar>
      <f7-view id="tab-plan" main tab tab-active url="/" />
      <f7-view id="tab-map" tab url="/map/" />
      <f7-view id="tab-notes" tab url="/notes/" />
    </f7-views>
  </f7-app>
</template>

<script setup>
import HomePage from './pages/HomePage.vue';
import DayPage from './pages/DayPage.vue';
import MapPage from './pages/MapPage.vue';
import NotesPage from './pages/NotesPage.vue';

const f7params = {
  name: 'Japan 2027',
  theme: 'ios',
  routes: [
    { path: '/', component: HomePage },
    { path: '/day/:id/', component: DayPage },
    { path: '/map/', component: MapPage },
    { path: '/notes/', component: NotesPage }
  ]
};
</script>
