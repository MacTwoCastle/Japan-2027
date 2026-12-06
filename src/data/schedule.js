// Orte (für Karten und Luftlinien-Entfernungen)
export const places = {
  fra:        { name: 'Frankfurt', lat: 50.0379, lon: 8.5622 },
  tyo:        { name: 'Tokio Haneda (HND)', lat: 35.5494, lon: 139.7798 },
  hiroairport: { name: 'Flughafen Hiroshima', lat: 34.4361, lon: 132.9194 },
  hiroshima:  { name: 'Hiroshima', lat: 34.3979, lon: 132.4753 },
  peace:      { name: 'Friedenspark', lat: 34.3955, lon: 132.4536 },
  miyajimaguchi: { name: 'Miyajimaguchi', lat: 34.3150, lon: 132.3050 },
  miyajima:   { name: 'Miyajima', lat: 34.2960, lon: 132.3198 },
  okayama:    { name: 'Okayama', lat: 34.6666, lon: 133.9179 },
  uno:        { name: 'Uno (Hafen)', lat: 34.4945, lon: 133.9534 },
  naoshima:   { name: 'Naoshima', lat: 34.4605, lon: 133.9946 },
  himeji:     { name: 'Himeji', lat: 34.8265, lon: 134.6905 },
  osaka:      { name: 'Osaka', lat: 34.7025, lon: 135.4959 },
  namba:      { name: 'Osaka Namba', lat: 34.6659, lon: 135.5013 },
  gokurakubashi: { name: 'Gokurakubashi', lat: 34.2147, lon: 135.5830 },
  koya:       { name: 'Koya-san', lat: 34.2132, lon: 135.5855 },
  okunoin:    { name: 'Okunoin', lat: 34.2185, lon: 135.6064 },
  garan:      { name: 'Garan', lat: 34.2128, lon: 135.5846 },
  kyoto:      { name: 'Kyoto', lat: 35.0116, lon: 135.7681 },
  kinkakuji:  { name: 'Kinkaku-ji', lat: 35.0394, lon: 135.7292 },
  nishiki:    { name: 'Nishiki-Markt', lat: 35.0050, lon: 135.7649 },
  fushimi:    { name: 'Fushimi Inari', lat: 34.9671, lon: 135.7727 },
  kamakura:   { name: 'Kamakura', lat: 35.3192, lon: 139.5467 },
  tokyo:      { name: 'Tokio', lat: 35.6812, lon: 139.7671 },
  meiji:      { name: 'Meiji-Schrein', lat: 35.6764, lon: 139.6993 },
  takeshita:  { name: 'Takeshita-dori', lat: 35.6702, lon: 139.7027 },
  shibuya:    { name: 'Shibuya', lat: 35.6595, lon: 139.7005 },
  asakusa:    { name: 'Asakusa', lat: 35.7148, lon: 139.7967 },
  ueno:       { name: 'Ueno', lat: 35.7189, lon: 139.7765 }
};

export const MODES = {
  flight: { icon: '✈️', label: 'Flug' },
  shinkansen: { icon: '🚄', label: 'Shinkansen' },
  train: { icon: '🚃', label: 'Zug' },
  ferry: { icon: '⛴️', label: 'Fähre' },
  cable: { icon: '🚡', label: 'Seilbahn' },
  metro: { icon: '🚇', label: 'U-Bahn' },
  walk: { icon: '🚶', label: 'zu Fuß' }
};

// Strecken pro Tag. fix=true: Zeiten stehen in den Reiseunterlagen (Bestätigung).
// Alle anderen Zeiten sind Richtwerte (Fahrplan/Scout entscheidet) und mit "ca." gekennzeichnet.
export const legs = {
  1: [
    { mode: 'flight', from: 'fra', to: 'tyo', dep: '12:10', arr: '08:10 (+1 Tag)', dur: '13 Std.', fix: true,
      note: 'Premium Economy, Flugzeit gerechnet inkl. 7 Std. Zeitverschiebung' }
  ],
  2: [
    { mode: 'flight', from: 'tyo', to: 'hiroairport', dep: '13:45', arr: '15:05', dur: '1 Std. 20 Min.', fix: true, note: 'Economy, Inlandsflug (ANA). Abflug vermutlich ebenfalls Haneda, Terminalwechsel nötig (siehe Infos: Flughäfen)' },
    { mode: 'train', from: 'hiroairport', to: 'hiroshima', dur: 'ca. 45–60 Min.', note: 'Transfer Flughafen → Hiroshima (Limousinenbus, Flughafen liegt ca. 50 km außerhalb; Scout begleitet)' }
  ],
  3: [
    { mode: 'train', from: 'hiroshima', to: 'miyajimaguchi', dur: 'ca. 25–30 Min.', note: 'Pendelzug JR Sanyo-Linie, alle ca. 10–15 Min. (Rail Pass gilt)' },
    { mode: 'ferry', from: 'miyajimaguchi', to: 'miyajima', dur: 'ca. 10 Min.', note: 'JR-Fähre, alle ca. 15 Min. (Rail Pass gilt)' },
    { mode: 'ferry', from: 'miyajima', to: 'miyajimaguchi', dur: 'ca. 10 Min.', note: 'Rückfahrt am Nachmittag' },
    { mode: 'train', from: 'miyajimaguchi', to: 'peace', dur: 'ca. 30–40 Min.', note: 'zurück nach Hiroshima, dann Friedenspark' }
  ],
  4: [
    { mode: 'shinkansen', from: 'hiroshima', to: 'okayama', dur: 'ca. 35–60 Min.', note: 'Shinkansen: Nozomi/Mizuho ca. 35 Min. (nicht im Rail Pass), Sakura/Hikari etwas länger' },
    { mode: 'train', from: 'okayama', to: 'uno', dur: 'ca. 50–60 Min.', note: 'JR Uno-Linie (Rail Pass gilt), teils Umstieg in Chayamachi' },
    { mode: 'ferry', from: 'uno', to: 'naoshima', dur: 'ca. 20 Min.', note: 'Fähre Uno → Miyanoura (ca. ¥300; Quellen teils 20–40 Min.)' },
    { mode: 'ferry', from: 'naoshima', to: 'uno', dur: 'ca. 20 Min.', note: 'Rückweg am Abend' },
    { mode: 'train', from: 'uno', to: 'okayama', dur: 'ca. 50–60 Min.', note: 'Bahn zurück' }
  ],
  5: [
    { mode: 'shinkansen', from: 'okayama', to: 'himeji', dur: 'ca. 20–30 Min.', note: 'Früher Start, Burg Himeji besichtigen (ca. 2–3 Std.)' },
    { mode: 'shinkansen', from: 'himeji', to: 'osaka', dur: 'ca. 30–60 Min.', note: 'Weiter Richtung Osaka' },
    { mode: 'metro', from: 'osaka', to: 'namba', dur: 'ca. 15–25 Min.', note: 'Umstieg zum Nankai-Bahnhof Namba' },
    { mode: 'train', from: 'namba', to: 'gokurakubashi', dur: 'ca. 1 Std. 20–30 Min.', note: 'Nankai Limited Express „Koya“ direkt (Regionalzüge bis ca. 2 Std.)' },
    { mode: 'cable', from: 'gokurakubashi', to: 'koya', dur: 'ca. 5 Min.', note: 'Standseilbahn, steil und kurz' }
  ],
  6: [
    { mode: 'walk', from: 'garan', to: 'okunoin', dur: 'ca. 30–40 Min.', note: 'Okunoin-Friedhof: Hauptweg rund 2 km, Besuch ca. 2–3 Std.' }
  ],
  7: [
    { mode: 'cable', from: 'koya', to: 'gokurakubashi', dur: 'ca. 5 Min.', note: 'Standseilbahn talwärts' },
    { mode: 'train', from: 'gokurakubashi', to: 'namba', dur: 'ca. 1 Std. 20–30 Min.', note: 'Nankai Limited Express „Koya“ (Regionalzüge bis ca. 2 Std.)' },
    { mode: 'train', from: 'namba', to: 'kyoto', dur: 'ca. 1 Std.', note: 'Umsteigen, Weiterfahrt nach Kyoto' }
  ],
  8: [
    { mode: 'train', from: 'kyoto', to: 'kinkakuji', dur: 'ca. 30–40 Min.', note: 'Bus oder Bahn zum Goldenen Pavillon' },
    { mode: 'train', from: 'kinkakuji', to: 'nishiki', dur: 'ca. 30–40 Min.', note: 'zum Nishiki-Markt' },
    { mode: 'train', from: 'nishiki', to: 'fushimi', dur: 'ca. 20–30 Min.', note: 'Bahn zum Fushimi-Inari-Schrein (Gipfelweg ca. 2–3 Std. hin und zurück)' }
  ],
  9: [
    { mode: 'shinkansen', from: 'kyoto', to: 'kamakura', dur: 'ca. 3–3,5 Std.', note: 'Hikari Kyoto → Odawara ca. 2 Std. 5–15 Min. (Rail Pass gilt; Nozomi nicht), dann Regionalzug nach Kamakura; Scout legt die Zugfolge fest' },
    { mode: 'train', from: 'kamakura', to: 'tokyo', dur: 'ca. 1 Std.', note: 'JR Yokosuka-Linie nach Tokio, dann Hotel' }
  ],
  10: [
    { mode: 'metro', from: 'tokyo', to: 'meiji', dur: 'ca. 20–30 Min.', note: 'erste U-Bahn-Fahrt' },
    { mode: 'walk', from: 'meiji', to: 'takeshita', dur: 'ca. 10 Min.', note: 'Harajuku' },
    { mode: 'walk', from: 'takeshita', to: 'shibuya', dur: 'ca. 15 Min.', note: 'zur Shibuya Crossing' }
  ],
  11: [
    { mode: 'metro', from: 'tokyo', to: 'asakusa', dur: 'ca. 20–30 Min.', note: 'zum Senso-ji' },
    { mode: 'metro', from: 'asakusa', to: 'ueno', dur: 'ca. 10–15 Min.', note: 'weiter zum Nationalmuseum' }
  ],
  12: [
    { mode: 'metro', from: 'tokyo', to: 'tyo', dur: 'ca. 30–50 Min.', note: 'Metro/Bahn nach Haneda, sehr früh am Morgen (Abflug 09:40)' },
    { mode: 'flight', from: 'tyo', to: 'fra', dep: '09:40', arr: '17:25', dur: '14 Std. 45 Min.', fix: true, note: 'Premium Economy, Ankunft am Abend' }
  ]
};

// Tagesablauf grob nach Programm (Vormittag/Nachmittag/Abend). kind: travel | tour | free | meal | rest
export const slots = {
  1: [
    { t: 'Mittag', kind: 'travel', txt: 'Abflug Frankfurt 12:10 (vorläufig)' },
    { t: 'Nacht', kind: 'rest', txt: 'Nachtflug, Zeit zum Schlafen' }
  ],
  2: [
    { t: 'Früh', kind: 'travel', txt: 'Landung Tokio 08:10, Einreise und Gepäck' },
    { t: 'Mittag', kind: 'rest', txt: 'ca. 4–5 Std. Aufenthalt bis zum Weiterflug (13:45)' },
    { t: 'Nachmittag', kind: 'travel', txt: 'Flug nach Hiroshima (an 15:05), Scout, Hotel' },
    { t: 'Abend', kind: 'free', txt: 'Frei: optional Izakaya mit dem Scout' }
  ],
  3: [
    { t: 'Vormittag', kind: 'tour', txt: 'Pendelzug und Fähre nach Miyajima, Schrein und Insel' },
    { t: 'Mittag', kind: 'free', txt: 'Zeit auf der Insel (optional Seilbahn Mt. Misen)' },
    { t: 'Nachmittag', kind: 'tour', txt: 'Hiroshima: Atombombenkuppel, Friedensmuseum' },
    { t: 'Abend', kind: 'meal', txt: 'Willkommensdinner (Okonomiyaki)' }
  ],
  4: [
    { t: 'Vormittag', kind: 'travel', txt: 'Shinkansen nach Okayama, Koffer ins Hotel' },
    { t: 'Mittag/Nachmittag', kind: 'tour', txt: 'Zug und Fähre nach Naoshima, erst gemeinsam, dann frei' },
    { t: 'Abend', kind: 'travel', txt: 'Rückfahrt nach Okayama' }
  ],
  5: [
    { t: 'Früh', kind: 'travel', txt: 'Shinkansen nach Himeji' },
    { t: 'Vormittag', kind: 'tour', txt: 'Burg Himeji' },
    { t: 'Nachmittag', kind: 'travel', txt: 'Über Osaka in die Kii-Berge, Standseilbahn, Ankunft Koya-san' },
    { t: 'Abend', kind: 'tour', txt: 'Meditation mit den Mönchen, Abendessen' }
  ],
  6: [
    { t: '6 Uhr', kind: 'tour', txt: 'Morgenandacht mit den Mönchen' },
    { t: 'Vormittag', kind: 'tour', txt: 'Okunoin-Friedhof und Garan-Tempelkomplex mit dem Scout' },
    { t: 'Nachmittag', kind: 'free', txt: 'Frei: Gärten, Tempel, Meditation' },
    { t: 'Abend', kind: 'meal', txt: 'Abendessen in der Tempelherberge' }
  ],
  7: [
    { t: 'Vormittag', kind: 'travel', txt: 'Standseilbahn und Zug nach Kyoto, Gepäck ins Hotel' },
    { t: 'Nachmittag', kind: 'tour', txt: 'Kochkurs bei Frau Kaori (inkl. Mittagessen)' },
    { t: 'Abend', kind: 'free', txt: 'Optional: Spaziergang durch Gion' }
  ],
  8: [
    { t: 'Vormittag', kind: 'tour', txt: 'Goldener Pavillon, Nishiki-Markt' },
    { t: 'Nachmittag', kind: 'tour', txt: 'Fushimi-Inari-Schrein' },
    { t: 'Rest des Tages', kind: 'free', txt: 'Frei: Gipfelwanderung oder Nudelsuppe' }
  ],
  9: [
    { t: 'Vormittag', kind: 'travel', txt: 'Shinkansen Richtung Tokio' },
    { t: 'Zwischenstopp', kind: 'tour', txt: 'Kamakura: Buddhastatue, Meer' },
    { t: 'Nachmittag', kind: 'travel', txt: 'Ankunft im Hotel in Tokio' },
    { t: 'Abend', kind: 'free', txt: 'Frei: Tokio nach Wahl (Tipp: Twenty Eight Bar)' }
  ],
  10: [
    { t: 'Vormittag', kind: 'tour', txt: 'U-Bahn, Meiji-Schrein, Takeshita-dori' },
    { t: 'Mittag', kind: 'tour', txt: 'Shibuya Crossing (Café-Logenplatz)' },
    { t: 'Nachmittag', kind: 'free', txt: 'Frei, mit Scout-Tipps' }
  ],
  11: [
    { t: 'Vormittag', kind: 'tour', txt: 'Asakusa: Senso-ji und Souvenirmeile' },
    { t: 'Nachmittag', kind: 'tour', txt: 'Nationalmuseum in Ueno (Aufenthalt frei)' },
    { t: 'Abend', kind: 'meal', txt: 'Abschiedsdrink im Hotel' }
  ],
  12: [
    { t: 'Früh', kind: 'travel', txt: 'Metro zum Flughafen' },
    { t: 'Vormittag', kind: 'travel', txt: 'Rückflug 09:40 (vorläufig)' },
    { t: 'Abend', kind: 'rest', txt: 'Ankunft Frankfurt 17:25' }
  ]
};

// Grobe Zeitbilanz pro Tag (SCHÄTZUNG aus dem Programm, keine Angabe der Unterlagen)
export const budget = {
  1: { travel: '13 Std. Flug', sight: '–' },
  2: { travel: 'ca. 8–9 Std. inkl. Wartezeit', sight: 'nur Abend, ca. 2 Std.' },
  3: { travel: 'ca. 2 Std.', sight: 'ca. 7–8 Std.' },
  4: { travel: 'ca. 4–4,5 Std.', sight: 'ca. 4 Std.' },
  5: { travel: 'ca. 4,5–5 Std.', sight: 'ca. 3 Std. (+ Abendprogramm)' },
  6: { travel: '–', sight: 'ganztägig, ca. 6–7 Std.' },
  7: { travel: 'ca. 3–3,5 Std.', sight: 'ca. 3 Std. (Kochkurs) + Abend' },
  8: { travel: 'ca. 1–1,5 Std.', sight: 'ganztägig, ca. 7–8 Std.' },
  9: { travel: 'ca. 4–4,5 Std.', sight: 'ca. 2–3 Std. Kamakura + Abend' },
  10: { travel: 'ca. 1 Std.', sight: 'ganztägig, ca. 6–7 Std.' },
  11: { travel: 'ca. 1 Std.', sight: 'ca. 5–6 Std.' },
  12: { travel: 'ca. 0,5–1 Std. + Flug 14 Std. 45 Min.', sight: '–' }
};

// Karten pro Tag: welche Orte erscheinen (in Reihenfolge), Linien aus legs
export const mapSpec = {
  overview: ['hiroshima', 'okayama', 'koya', 'kyoto', 'tokyo'],
  1: ['fra', 'tyo'],
  2: ['tyo', 'hiroairport', 'hiroshima'],
  3: ['hiroshima', 'miyajimaguchi', 'miyajima'],
  4: ['hiroshima', 'okayama', 'uno', 'naoshima'],
  5: ['okayama', 'himeji', 'osaka', 'namba', 'gokurakubashi', 'koya'],
  6: ['garan', 'okunoin'],
  7: ['koya', 'gokurakubashi', 'namba', 'kyoto'],
  8: ['kyoto', 'kinkakuji', 'nishiki', 'fushimi'],
  9: ['kyoto', 'kamakura', 'tokyo'],
  10: ['tokyo', 'meiji', 'takeshita', 'shibuya'],
  11: ['tokyo', 'asakusa', 'ueno'],
  12: ['tyo', 'fra']
};

export function km(a, b) {
  const R = 6371, rad = d => d * Math.PI / 180;
  const A = places[a], B = places[b];
  const dLat = rad(B.lat - A.lat), dLon = rad(B.lon - A.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(A.lat)) * Math.cos(rad(B.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export function kmLabel(l) {
  if (l.noDist || l.from === l.to) return '';
  const d = km(l.from, l.to);
  const r = d >= 100 ? Math.round(d / 10) * 10 : d >= 10 ? Math.round(d) : Math.round(d * 10) / 10;
  return `≈ ${String(r).replace('.', ',')} km Luftlinie`;
}
