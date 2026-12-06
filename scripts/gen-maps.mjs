// Erzeugt Kartenbilder (OpenStreetMap-Frankreich-Kacheln mit lateinischer Beschriftung, einmalig geladen) + Overlay-Daten für die PWA.
// Aufruf: node scripts/gen-maps.mjs   (Kacheln werden lokal zwischengespeichert)
import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { places, mapSpec } from '../src/data/schedule.js';

const OUT = 'public/maps';
const CACHE = process.env.TILE_CACHE || '/tmp/osmfr-tiles';
const W = 900, H = 600;               // Ausgabegröße
const UA = 'JapanTripPWA/1.0 (private, one-time static map generation)';
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(CACHE, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const world = z => 256 * 2 ** z;
const px = (lon, z) => (lon + 180) / 360 * world(z);
const py = (lat, z) => {
  const s = Math.sin(lat * Math.PI / 180);
  return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * world(z);
};

async function tile(z, x, y) {
  const n = 2 ** z;
  x = ((x % n) + n) % n;
  const f = path.join(CACHE, `${z}-${x}-${y}.png`);
  if (fs.existsSync(f)) return fs.readFileSync(f);
  await sleep(700);
  const r = await fetch(`https://a.tile.openstreetmap.fr/osmfr/${z}/${x}/${y}.png`, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`tile ${z}/${x}/${y}: ${r.status}`);
  const b = Buffer.from(await r.arrayBuffer());
  fs.writeFileSync(f, b);
  return b;
}

const meta = {};
for (const [key, ids] of Object.entries(mapSpec)) {
  const pts = ids.map(id => places[id]);
  // größtes Zoomlevel, bei dem alle Punkte (mit Rand) ins Bild passen
  let z = 3;
  for (let t = 14; t >= 2; t--) {
    const xs = pts.map(p => px(p.lon, t)), ys = pts.map(p => py(p.lat, t));
    const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
    if (w <= W * 0.72 && h <= H * 0.62) { z = t; break; }
  }
  const xs = pts.map(p => px(p.lon, z)), ys = pts.map(p => py(p.lat, z));
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const x0 = Math.round(cx - W / 2), y0 = Math.round(cy - H / 2);
  const tx0 = Math.floor(x0 / 256), tx1 = Math.floor((x0 + W - 1) / 256);
  const ty0 = Math.floor(y0 / 256), ty1 = Math.floor((y0 + H - 1) / 256);
  const comps = [];
  for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) {
    comps.push({ input: await tile(z, tx, ty), left: tx * 256 - tx0 * 256, top: ty * 256 - ty0 * 256 });
  }
  const sheetW = (tx1 - tx0 + 1) * 256, sheetH = (ty1 - ty0 + 1) * 256;
  await sharp({ create: { width: sheetW, height: sheetH, channels: 3, background: '#e8e4dc' } })
    .composite(comps)
    .extract({ left: x0 - tx0 * 256, top: y0 - ty0 * 256, width: W, height: H })
    .modulate({ saturation: 0.85 })
    .jpeg({ quality: 72, mozjpeg: true })
    .toFile(path.join(OUT, `${key}.jpg`));
  meta[key] = { z, w: W, h: H, pts: ids.map((id, i) => ({ id, name: places[id].name, x: Math.round(xs[i] - x0), y: Math.round(ys[i] - y0) })) };
  console.log(key, 'z' + z, `${(tx1 - tx0 + 1) * (ty1 - ty0 + 1)} Kacheln`);
}
fs.writeFileSync('src/data/maps.json', JSON.stringify(meta));
console.log('fertig');
