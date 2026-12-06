// Tripadvisor-Recherche (Stand 06.12.2026), vom Nutzer per Browser-Erweiterung erfasst.
// Tipps sind in eigenen Worten zusammengefasst. Preise stammen oft nur aus einzelnen Bewertungen: bitte prüfen.
// prog = bereits im Marco-Polo-Programm.
const D = '06.12.2026';
const base = 'https://www.tripadvisor.de/';

export const ta = {
  hiroshima: {
    date: D,
    list: base + 'Attractions-g298561-Activities-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
    items: [
      { rank: 1, name: 'Friedensmuseum Hiroshima', prog: true, rating: '4,6', count: '7.366', dur: '1–2 Std.', fee: '¥200 (laut Bewertungen)', hours: 'täglich 8:30–18:00', url: 'Attraction_Review-g298561-d320360-Reviews-Hiroshima_Peace_Memorial_Museum-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Oft sehr voll (Schulklassen), früh am Morgen kommen; Wartezeit teils lang.', 'Sehr belastende Bilder und Berichte – Taschentücher einpacken.'] },
      { rank: 2, name: 'Friedensdenkmal (Atombombenkuppel)', prog: true, rating: '4,7', count: '6.172', hours: 'rund um die Uhr', url: 'Attraction_Review-g298561-d320236-Reviews-Atomic_Bomb_Dome-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Am Abend deutlich ruhiger, gut zum Innehalten.', 'Straßenbahn hält direkt davor; nur Außenbesichtigung.'] },
      { rank: 3, name: 'Friedenspark', prog: true, rating: '4,6', count: '3.852', hours: 'rund um die Uhr', url: 'Attraction_Review-g298561-d1165220-Reviews-Hiroshima_Peace_Memorial_Park-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Weitläufig mit mehreren Denkmälern auf dem Weg zum Museum, gute Schuhe.', 'Tagsüber viele Schulgruppen, abends stimmungsvoll.'] },
      { rank: 4, name: 'Shukkeien (Garten)', rating: '4,5', count: '1.158', fee: '¥350 (laut Bewertungen)', hours: 'Mo–Sa 9–18, So 7–18', url: 'Attraction_Review-g298561-d320351-Reviews-Shukkeien-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Eingang etwas versteckt in einer Seitenstraße.', 'Bei Regen gibt es Leihschirme am Eingang; auch bei Regenwetter lohnend.'] },
      { rank: 5, name: 'Okonomimura (Okonomiyaki-Haus)', rating: '4,2', count: '1.061', hours: 'täglich 11–2 Uhr', url: 'Attraction_Review-g298561-d11811641-Reviews-Okonomimura-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Obere Etagen meist ruhiger; nicht alle Stände sind immer offen.', 'Kleine Gruppen finden schneller Platz; sehr sättigend, an der Platte wird es heiß.'] },
      { rank: 6, name: 'Kinder-Friedensdenkmal', prog: true, rating: '4,5', count: '1.610', hours: 'rund um die Uhr', url: 'Attraction_Review-g298561-d325229-Reviews-Children_s_Peace_Monument-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Erinnert an Sadako Sasaki und die Papierkraniche – vorher die Geschichte lesen.'] },
      { rank: 7, name: 'Burg Hiroshima', rating: '3,9', count: '2.086', fee: '¥370 (laut Bewertungen)', hours: 'täglich 9–17', url: 'Attraction_Review-g298561-d320344-Reviews-Hiroshima_Castle-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
        tips: ['⚠ Eine Bewertung vom Juni 2026 meldet: geschlossen. Aktuellen Stand vorab prüfen.', 'Oben im Turm schöne Aussicht, bei Hitze Schlangen.'] },
      { rank: 8, name: 'Nationale Gedenkhalle für die Atombombenopfer', prog: true, rating: '4,6', count: '998', fee: 'kostenlos (laut Bewertung)', hours: 'täglich 8:30–17:00', url: 'Attraction_Review-g298561-d3153657-Reviews-Hiroshima_National_Peace_Memorial_Hall_for_the_Atomic_Bomb_Victims-Hiroshima_Hiro.html',
        tips: ['Deutlich ruhiger als das Museum; Fotos der Opfer sind aus Respekt verboten.'] },
      { rank: 9, name: 'Kenotaph für die Atombombenopfer', prog: true, rating: '4,5', count: '1.028', url: 'Attraction_Review-g298561-d325220-Reviews-Hiroshima_Peace_City_Monument_Cenotaph_for_the_Atomic_Bomb_Victims-Hiroshima_Hiros.html',
        tips: ['Durch den Bogen sieht man Friedensflamme und Kuppel in einer Linie – das klassische Foto.'] },
      { rank: 10, name: 'MAZDA Zoom-Zoom Stadium (Baseball)', rating: '4,5', count: '643', url: 'Attraction_Review-g298561-d1847812-Reviews-MAZDA_Zoom_Zoom_Stadium_Hiroshima-Hiroshima_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Carp-Spiele gelten als besonderes Erlebnis; Tickets früh besorgen, Plätze nicht überdacht.'] }
    ],
    critic: [
      'Museum überfüllt, man wird von der Menge geschoben; mehrere wünschen Zeitfenster-Tickets.',
      'Ein Besucher vermisst im Museum den historischen Kontext zum Krieg.',
      'Burg laut einer Bewertung 2026 geschlossen, ohne Angabe zur Dauer.',
      'Okonomimura: laut und heiß, nicht alle Stände geöffnet; etwas touristischer als Einzellokale, aber gelobt.'
    ]
  },
  miyajima: {
    date: D,
    list: base + 'Attractions-g1022438-Activities-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
    note: 'Tripadvisor führt Miyajima unter der Gemeinde Hatsukaichi.',
    items: [
      { rank: 1, name: 'Insel Miyajima', prog: true, rating: '4,7', count: '5.049', dur: 'halber Tag', hours: '6:30–17:30', url: 'Attraction_Review-g1022438-d1161271-Reviews-Miyajima-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Früh ankommen: ab etwa Mittag wird es hektisch.', 'Gezeiten beachten, um das Torii bei Ebbe und Flut zu sehen. Überall zahme Rehe.'] },
      { rank: 2, name: 'Itsukushima-Schrein', prog: true, rating: '4,6', count: '3.602', fee: '¥500 inkl. Schatzhalle (laut Bewertung)', hours: 'täglich 6:30–17:00', url: 'Attraction_Review-g1022438-d320235-Reviews-Itsukushima_Shrine-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Morgens früh oder spätnachmittags am schönsten; mittags bis zu 200 m Schlange.', 'An den besten Fotopunkten muss man sich anstellen.'] },
      { rank: 3, name: 'Berg Misen', prog: true, rating: '4,6', count: '1.246', dur: 'hinauf 1,5–2 Std., hinunter ca. 45 Min.', url: 'Attraction_Review-g14135087-d325213-Reviews-Mt_Misen-Itsukushima_Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Viele Stufen, bei Wärme sehr anstrengend, feste Schuhe nötig.', 'Abstieg über den Daisho-Weg fast nur Treppen – nichts für Knieprobleme.'] },
      { rank: 4, name: 'Seilbahn Miyajima', prog: true, rating: '4,2', count: '817', fee: '¥1.800–2.000 hin und zurück (laut Bewertungen)', url: 'Attraction_Review-g1022438-d1424047-Reviews-Miyajima_Ropeway-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Zwei Abschnitte; von der Bergstation zum Gipfel noch 30–60 Min. zu Fuß.', 'Talstation ca. 20 Min. zu Fuß vom Anleger (durch den Momijidani-Park). Letzte Talfahrt früh (im Oktober kurz nach 16 Uhr).'] },
      { rank: 5, name: 'Daishoin-Tempel', prog: true, rating: '4,6', count: '640', fee: 'kostenlos (laut Bewertung)', hours: 'täglich 8–17', url: 'Attraction_Review-g1022438-d2640263-Reviews-Daishoin_Temple-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Deutlich weniger überlaufen als der Schrein; Laternenhalle und beleuchtete Bilder sehenswert.', 'Vom Schrein ca. 15–20 Min. zu Fuß, steil bergan.'] },
      { rank: 6, name: 'Torii im Meer', prog: true, rating: '4,5', count: '597', hours: 'rund um die Uhr', url: 'Attraction_Review-g1022438-d10822130-Reviews-Itsukushima_Shrine_Torii-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Bei Ebbe zu Fuß bis an die Säulen, bei Flut wirkt es schwebend – ideal ist beides.'] },
      { rank: 7, name: 'JR-Fähre Miyajima', rating: '4,3', count: '1.323', dur: 'ca. 10 Min.', fee: 'im JR Pass enthalten', hours: 'täglich 5:45–22:30', url: 'Attraction_Review-g1022438-d3670769-Reviews-JR_Nishinihon_Miyajima_Ferry-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Etwa alle 15 Min.; Hinfahrt rechts/außen sitzen, die Fähre fährt nah am Torii vorbei.', 'Vom Bahnhof Miyajimaguchi ca. 5 Min. zum Anleger.'] },
      { rank: 8, name: 'Momijidani-Park', rating: '4,2', count: '307', url: 'Attraction_Review-g14135087-d325233-Reviews-Momijidani_Park-Itsukushima_Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Ruhige Alternative zum Trubel am Ufer, liegt auf dem Weg zur Seilbahn.'] },
      { rank: 9, name: 'Reikado', rating: '3,9', count: '111', url: 'Attraction_Review-g1022438-d3962520-Reviews-Reikado-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Wenig Information; einziger Tipp: früh kommen.'] },
      { rank: 10, name: 'Senjokaku (Toyokuni-Schrein)', rating: '4,1', count: '499', fee: '¥100 (laut Bewertung)', url: 'Attraction_Review-g1022438-d1424043-Reviews-Senjokaku-Hatsukaichi_Hiroshima_Prefecture_Chugoku.html',
        tips: ['Schuhe ausziehen, also Socken ohne Löcher; große Holzhalle mit Aussicht und ruhigem Platz.'] }
    ],
    critic: [
      'Rund um Schrein und Torii extrem voll; Anstehen für Fotoplätze.',
      'Lange Wartezeiten an Seilbahn und Shuttlebus, die Seilbahn schließt früh.',
      'Der Aufstieg auf den Misen wird bei Wärme oft unterschätzt.',
      'Wer die Gezeiten nicht beachtet, verpasst das gewünschte Torii-Motiv; das Torii allein halten manche für überbewertet.'
    ]
  }
};
export const taUrl = it => base + it.url;
