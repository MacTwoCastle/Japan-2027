<template>
  <f7-app v-bind="f7params">
    <f7-views tabs class="safe-areas">
      <f7-toolbar tabbar icons bottom>
        <f7-link tab-link="#tab-plan" tab-link-active icon-f7="calendar" text="Plan" />
        <f7-link tab-link="#tab-route" icon-f7="map_fill" text="Route" />
        <f7-link tab-link="#tab-cities" icon-f7="building_2_fill" text="Städte" />
        <f7-link tab-link="#tab-info" icon-f7="info_circle_fill" text="Infos" />
        <f7-link tab-link="#tab-notes" icon-f7="checkmark_square_fill" text="Listen" />
      </f7-toolbar>
      <f7-view id="tab-plan" main tab tab-active url="/" />
      <f7-view id="tab-route" tab url="/route/" />
      <f7-view id="tab-cities" tab url="/cities/" />
      <f7-view id="tab-info" tab url="/info/" />
      <f7-view id="tab-notes" tab url="/notes/" />
    </f7-views>
  </f7-app>
</template>

<script setup>
import HomePage from './pages/HomePage.vue';
import DayPage from './pages/DayPage.vue';
import RoutePage from './pages/RoutePage.vue';
import CitiesPage from './pages/CitiesPage.vue';
import CityPage from './pages/CityPage.vue';
import ProgramPage from './pages/ProgramPage.vue';
import InfoPage from './pages/InfoPage.vue';
import NotesPage from './pages/NotesPage.vue';

const f7params = {
  name: 'Japan 2027',
  theme: 'ios',
  darkMode: 'auto',
  routes: [
    { path: '/', component: HomePage },
    { path: '/day/:id/', component: DayPage },
    { path: '/route/', component: RoutePage },
    { path: '/cities/', component: CitiesPage },
    { path: '/city/:id/', component: CityPage },
    { path: '/program/', component: ProgramPage },
    { path: '/info/', component: InfoPage },
    { path: '/notes/', component: NotesPage }
  ]
};
</script>
