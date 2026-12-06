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
