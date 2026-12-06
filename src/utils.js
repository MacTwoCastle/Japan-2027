import { stations } from './data/trip.js';

const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const MON = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

export function parts(iso) {
  const d = new Date(iso + 'T12:00:00');
  return { wd: WD[d.getDay()], day: d.getDate(), mon: MON[d.getMonth()] };
}
export function longDate(iso) {
  const p = parts(iso);
  return `${p.wd}, ${p.day}. ${p.mon} 2027`;
}
export function gradient(key, angle = 135) {
  const g = stations[key].grad;
  return `linear-gradient(${angle}deg, ${g[0]}, ${g[1]})`;
}
export function daysUntil(iso) {
  const t = new Date(iso + 'T00:00:00');
  const n = new Date();
  n.setHours(0, 0, 0, 0);
  return Math.round((t - n) / 86400000);
}
export function mapsUrl(q) {
  return 'https://maps.apple.com/?q=' + encodeURIComponent(q);
}
export const MEAL = { F: 'Frühstück', M: 'Mittag', A: 'Abendessen' };
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e2) { /* ignore */ }
    document.body.removeChild(ta);
    return ok;
  }
}

import { places } from './data/schedule.js';
export function dirUrl(fromId, toId, mode = 'transit') {
  const a = places[fromId], b = places[toId];
  const dirflg = mode === 'walk' ? 'w' : 'r';
  return `https://maps.apple.com/?saddr=${a.lat},${a.lon}&daddr=${b.lat},${b.lon}&dirflg=${dirflg}`;
}
export function googleDirUrl(fromId, toId, mode = 'transit') {
  const a = places[fromId], b = places[toId];
  return `https://www.google.com/maps/dir/?api=1&origin=${a.lat},${a.lon}&destination=${b.lat},${b.lon}&travelmode=${mode === 'walk' ? 'walking' : 'transit'}`;
}
export function pinUrl(id) {
  const p = places[id];
  return `https://maps.apple.com/?ll=${p.lat},${p.lon}&q=${encodeURIComponent(p.name)}`;
}
