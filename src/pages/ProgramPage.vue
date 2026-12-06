<template>
  <f7-page>
    <f7-navbar title="Reiseprogramm" back-link="Zurück" />
    <div class="day-hero" style="background: linear-gradient(160deg,#1f3a5f,#bc002d)">
      <div class="eyebrow">Marco Polo · ST 5445-12</div>
      <h1>Japan in kleiner Gruppe</h1>
      <div class="place">Land der aufgehenden Sonne entdecken · 12 Tage · 4–12 Gäste</div>
    </div>

    <div class="card">
      <h3>🗓️ Tagesübersicht</h3>
      <a v-for="d in days" :key="d.id" class="mini-day" :href="`/day/${d.id}/`">
        <span class="md-d" :style="{ background: gradient(d.station) }">Tag {{ d.id }}</span>
        <span class="md-t">{{ d.title }}<small> · {{ d.meals.length ? d.meals.join('/') : 'keine Mahlzeit' }}</small></span>
        <span class="md-c">›</span>
      </a>
      <div class="small-note">F = Frühstück, M = Mittagessen, A = Abendessen. Texte im Detail unter „Plan“ → Tag.</div>
    </div>

    <div class="card">
      <h3>✅ Im Reisepreis enthalten</h3>
      <ul><li v-for="x in included" :key="x">{{ x }}</li></ul>
    </div>
    <div class="card">
      <h3>➕ Nicht enthalten</h3>
      <ul><li v-for="x in notIncluded" :key="x">{{ x }}</li></ul>
    </div>
    <div class="card tips">
      <h3>⚠️ Hinweise des Veranstalters</h3>
      <ul><li v-for="x in notes" :key="x">{{ x }}</li></ul>
    </div>
    <div class="small-note" style="margin:0 20px 20px">Leistungs- und Programmänderungen vorbehalten. Maßgeblich sind die Reisebestätigung und die Unterlagen von Marco Polo.</div>
  </f7-page>
</template>

<script setup>
import { days } from '../data/trip.js';
import { gradient } from '../utils.js';

const included = [
  'Bahnreise zum/vom Abflughafen in der 2. Klasse (Rail&Fly)',
  'Linienflüge Deutschland–Tokio–Deutschland und Inlandsflug Tokio–Hiroshima (Economy; hier gebucht: Premium Economy auf der Langstrecke)',
  'Flug- und Sicherheitsgebühren (ca. 245 €)',
  'Transfers, Ausflüge und Fahrten mit Zügen und öffentlichen Verkehrsmitteln',
  'Fährfahrten nach Miyajima und Naoshima',
  'Übernachtung im Doppelzimmer; 2 Nächte in einer Tempelherberge mit Gemeinschaftseinrichtungen',
  'Mahlzeiten laut Tagesprogramm (F/M/A)',
  'Eintritte (ca. 40 €)',
  'Meditation im Tempel am 5. und 6. Tag, Kochkurs in Kyoto',
  'Reiseliteratur (ca. 18 €, Gutschein)',
  'Deutsch sprechende Marco-Polo-Reiseleitung (Scout)'
];
const notIncluded = [
  'Zusätzliche Ausflüge/Veranstaltungen, die als „Gelegenheit“ oder „Möglichkeit“ beschrieben sind',
  'Gebühren für Gepäckschließfächer',
  'Getränke zu den Mahlzeiten, Trinkgelder'
];
const notes = [
  'Reise nur mit öffentlichen Verkehrsmitteln; gute Grundkondition und Flexibilität nötig, viel zu Fuß unterwegs.',
  'Kein Kofferservice: Gepäck selbst tragen; Koffer max. 160 cm (Summe der drei Seiten).',
  'Städte: japanische Mittelklassehotels mit kleinen Zimmern. Koya-san: Tempelherberge auf Futon.',
  'Durchführungsgarantie ab 4 Teilnehmern (max. 12). Marco Polo kann bis 21 Tage vor Abreise zurücktreten, wenn die Mindestzahl nicht erreicht wird.',
  'Rail Pass nur für Touristen, wird vor Ort ausgegeben; bei Verlust kein Ersatz.'
];
</script>
