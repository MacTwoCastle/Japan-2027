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

ta.tokyo = {
  title: 'Tokio', date: D,
  list: base + 'Attractions-g298184-Activities-Tokyo_Tokyo_Prefecture_Kanto.html',
  note: 'Es wurde nur die Übersichtsseite ausgewertet, daher fehlen oft Dauer, Eintritt und Öffnungszeiten.',
  items: [
    { rank: 1, name: 'Senso-ji (Asakusa)', prog: true, rating: '4,4', count: '9.906', fee: 'kostenlos', url: 'Attraction_Review-g14134311-d320447-Reviews-Senso_ji_Temple-Asakusa_Taito_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Früh am Morgen kommen, mittags sehr voll und heiß.', 'Die Nakamise-Straße ist ein Engpass; Wasser und etwas Bargeld mitnehmen.'] },
    { rank: 2, name: 'Shinjuku Gyoen (Garten)', rating: '4,6', count: '6.393', url: 'Attraction_Review-g1066457-d479258-Reviews-Shinjuku_Gyoen_National_Garden-Shinjuku_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Ruhige Gärten und ein Teehaus; auf der Seite stehen keine Erfahrungstipps.'] },
    { rank: 3, name: 'teamLab Planets TOKYO', rating: '4,3', count: '5.928', dur: 'ca. 3 Std. (aus einer Bewertung)', url: 'Attraction_Review-g14134359-d14951238-Reviews-TeamLab_Planets_TOKYO-Toyosu_Koto_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Wasserbereich und „Athletics Forest“ werden besonders gelobt.', 'Abends etwas leerer; an den Schließfächern am Eingang wird es eng.'] },
    { rank: 4, name: 'Meiji-Schrein', prog: true, rating: '4,4', count: '8.518', fee: 'kostenlos', url: 'Attraction_Review-g1066456-d1373780-Reviews-Meiji_Jingu_Shrine-Shibuya_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Waldweg und Anlage sind voll, auch an den Fotospots gibt es Schlangen.', 'Beste Anreise über den Bahnhof Harajuku.'] },
    { rank: 5, name: 'Tokyo Tower', rating: '4,2', count: '8.574', url: 'Attraction_Review-g14129730-d320047-Reviews-Tokyo_Tower-Shibakoen_Minato_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Auf der Seite nur eine Beschwerde (Personal, Souvenirfoto) – wenig aussagekräftig.'] },
    { rank: 6, name: 'Akihabara', rating: '4,2', count: '4.583', fee: 'kostenlos', url: 'Attraction_Review-g1066443-d321038-Reviews-Akihabara-Chiyoda_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Anime, Elektronik, Spielhallen, Themencafés (nur Kurzbeschreibung, keine Erfahrungstipps).'] },
    { rank: 7, name: 'Shibuya Crossing', prog: true, rating: '4,2', count: '7.938', fee: 'kostenlos', url: 'Attraction_Review-g1066456-d4403399-Reviews-Shibuya_Crossing-Shibuya_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Gegen 9 Uhr ruhiger, am frühen Abend leuchten die Werbetafeln, dann ist am meisten los.', 'Blick von oben: Starbucks im QFRONT. Eine günstigere Alternative zu Shibuya Sky soll das Café im 3. Stock sein.'] },
    { rank: 8, name: 'Ueno-Park (mit Nationalmuseum)', prog: true, rating: '4,3', count: '5.416', fee: 'kostenlos', url: 'Attraction_Review-g14134278-d320441-Reviews-Ueno_Park-Uenokoen_Taito_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Tempel, Museen, Spazierwege. Das Nationalmuseum im Park steht selbst auf Rang 12 (4,3 / 2.622).'] },
    { rank: 9, name: 'Asakusa', prog: true, rating: '4,4', count: '6.220', fee: 'kostenlos', url: 'Attraction_Review-g14134311-d321129-Reviews-Asakusa-Asakusa_Taito_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Vom Hop-on-Hop-off-Bus raten Bewertungen ab (teils über eine Stunde Wartezeit).', 'Ein Mehrtagesticket für die U-Bahn kann sich lohnen, weil jede Linie einzeln kostet.'] },
    { rank: 10, name: 'Tokyo Skytree', rating: '4,2', count: '8.642', url: 'Attraction_Review-g14134337-d1872416-Reviews-Tokyo_Skytree-Oshiage_Sumida_Tokyo_Tokyo_Prefecture_Kanto.html',
      tips: ['Nur an klaren Tagen hingehen, bei Dunst sieht man wenig. Zeitfenster vorab buchen.'] }
  ],
  critic: [
    'Bei den großen Zielen (Senso-ji, Meiji, Nationalmuseum) überall Menschenmengen und Schlangen.',
    'Hitze bei Besuchen zur Mittagszeit.',
    'Kaiserpalast: Gebäude nicht zugänglich, nur die Gärten.',
    'Shibuya Sky: laut einer Bewertung teuer, oft ausgebucht und schlecht organisiert.',
    'Takeshita-dori ist nicht unter den Top 12 – das Programm besucht es trotzdem.'
  ]
};

ta.kamakura = {
  title: 'Kamakura', date: D,
  list: base + 'Attractions-g303156-Activities-Kamakura_Kanagawa_Prefecture_Kanto.html',
  note: 'Viele Bewertungen sind von 2017–2020, also älter. Nur die Übersichtsseite wurde ausgewertet.',
  items: [
    { rank: 1, name: 'Kotoku-in – Großer Buddha', prog: true, rating: '4,3', count: '3.153', url: 'Attraction_Review-g303156-d319975-Reviews-Kotoku_in_Great_Buddha_of_Kamakura-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Sehr voll; das Innere der Statue kostet extra.', 'Einer der Wanderwege beginnt oder endet hier.'] },
    { rank: 2, name: 'Hasedera', rating: '4,5', count: '1.789', url: 'Attraction_Review-g303156-d319981-Reviews-Hasedera_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Meerblick, Gärten und Höhlen (Kurzbeschreibung). Nur wenige Minuten vom Großen Buddha.'] },
    { rank: 3, name: 'Tsurugaoka Hachimangu', rating: '4,2', count: '1.650', fee: 'kostenlos', url: 'Attraction_Review-g303156-d1311146-Reviews-Tsurugaoka_Hachimangu_Shrine-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Am Sonntag voll; dafür oft Zeremonien von Einheimischen zu sehen.'] },
    { rank: 4, name: 'Hōkoku-ji (Bambustempel)', rating: '4,4', count: '726', url: 'Attraction_Review-g303156-d1311119-Reviews-Hokoku_ji_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Der Bambuswald ist das Highlight. Matcha im Teehaus gleich mit dem Eintritt kaufen.'] },
    { rank: 5, name: 'Komachi-dori', rating: '3,9', count: '998', fee: 'kostenlos', hours: 'Läden ab ca. 10 Uhr', url: 'Attraction_Review-g303156-d1755776-Reviews-Kamakura_Komachidori-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Erst den Schrein besuchen, dann die Straße hinuntergehen; gut für Streetfood zu Mittag.'] },
    { rank: 6, name: 'Kencho-ji', rating: '4,4', count: '550', url: 'Attraction_Review-g303156-d319984-Reviews-Kencho_ji_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Ruhiger als die Ziele in Bahnhofsnähe; zum oberen Teil bergauf, bequeme Schuhe.'] },
    { rank: 7, name: 'Wanderwege (Hiking Trails)', rating: '4,4', count: '297', fee: 'kostenlos', url: 'Attraction_Review-g303156-d320001-Reviews-Kamakura_Hiking_Trails-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Ruhige Waldwege mit Aussicht, einer verbindet sich mit der Gegend am Großen Buddha.'] },
    { rank: 8, name: 'Shichirigahama Beach', rating: '4,1', count: '189', fee: 'kostenlos', url: 'Attraction_Review-g303156-d3751619-Reviews-Shichirigahama_Beach-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Eher Surferstrand als Badestrand; Küstenspaziergang lohnt.'] },
    { rank: 9, name: 'Engaku-ji', rating: '4,3', count: '511', url: 'Attraction_Review-g303156-d1311082-Reviews-Engaku_ji-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Direkt am Bahnhof Kita-Kamakura, eine Station vor Kamakura; einige Treppen, deutsche Broschüren am Eingang.'] },
    { rank: 10, name: 'Meigetsuin (Hortensientempel)', rating: '4,2', count: '439', url: 'Attraction_Review-g303156-d1311078-Reviews-Meigetsuin_Hydrangea_Temple-Kamakura_Kanagawa_Prefecture_Kanto.html',
      tips: ['Zur Hortensienblüte sehr voll.'] }
  ],
  critic: [
    'Großer Andrang am Großen Buddha und am Wochenende. Der 27. Mai 2027 ist ein Donnerstag.',
    'Komachi-dori wirkt auf manche wie eine austauschbare Einkaufsstraße.',
    'Steile, rutschige Wege (z. B. Sasuke-Inari-Schrein) – nichts für Regentage.',
    'Die Enoden-Bahn ist meist überfüllt; Reisebusgruppen nehmen ruhigen Tempeln den Reiz – früh oder werktags hingehen.'
  ]
};

Object.assign(ta, {
  kyoto: {
    date: D, title: 'Kyoto',
    list: base + 'Attractions-g298564-Activities-Kyoto_Kyoto_Prefecture_Kinki.html',
    note: 'Vier Programmpunkte sind in den Top 10. Knapp dahinter: Eikan-dō (Rang 11) und Sannenzaka (Rang 12). Die Detailseiten ordnen anders als die Übersicht (z. B. Arashiyama nur Nr. 39). Öffnungszeiten von den Detailseiten gelten nur für den Tag des Abrufs, einen Ruhetag nennt keine Seite.',
    items: [
      { rank: 1, name: 'Fushimi Inari-Taisha', prog: true, rating: '4,6', count: '25.262', dur: '1–2 Std.', fee: 'kostenlos', hours: 'rund um die Uhr', url: 'Attraction_Review-g298564-d321456-Reviews-Fushimi_Inari_taisha_Shrine-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Sehr früh (ab ca. 6:30 Uhr) oder abends hingehen, mit Laternen ist es deutlich leerer. Erst weit oben wird es ruhig.', 'Der volle Rundweg dauert laut einer Bewertung ca. 90 Min.; leichte Kleidung, keine Jeans.'] },
      { rank: 2, name: 'Kinkaku-ji (Goldener Pavillon)', prog: true, rating: '4,5', count: '17.591', dur: '1–2 Std. (Tripadvisor); 45–60 Min. (Einschätzung)', fee: '¥500 (laut Bewertungen)', hours: '9–17 Uhr', url: 'Attraction_Review-g298564-d321400-Reviews-Kinkakuji_Temple-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Der Weg führt nur in eine Richtung: Fotos sofort machen. Den Pavillon kann man nicht betreten.', 'Früh kommen, sonst sehr voll. 45–60 Min. reichen meist.'] },
      { rank: 3, name: 'Kiyomizu-dera', rating: '4,4', count: '11.873', dur: '1–2 Std.', fee: 'Gelände frei, Veranda ¥500 (laut Bewertungen)', hours: '6–18 Uhr', url: 'Attraction_Review-g298564-d321401-Reviews-Kiyomizu_dera_Temple-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Gegen 7 Uhr ist es noch erträglich, danach wird es schnell voll.', 'Steiler Anstieg, bei Regen mühsam: gute Schuhe tragen.'] },
      { rank: 4, name: 'Samurai Ninja Museum', rating: '4,7', count: '2.405', dur: '1–2 Std.', hours: '9:30–19:30', url: 'Attraction_Review-g298564-d13551788-Reviews-Samurai_Ninja_Museum_With_Experience-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Liegt zwischen Nishiki-Markt und Gion.', 'Die 4,7 Sterne bewerten eher gebuchte Erlebnisse als das Museum (Einschätzung); nur bei gezieltem Interesse.'] },
      { rank: 5, name: 'Arashiyama', rating: '4,4', count: '6.894', dur: 'halber Tag', fee: 'kostenlos', url: 'Attraction_Review-g298564-d545940-Reviews-Arashiyama-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Ab ca. 10 Uhr kommen die Massen; ein Bewerter startete um 6:30 Uhr im Bambuswald.', 'Der Bambusweg ist 800–900 m lang; der hintere Teil ist schöner als die ersten 500 m.', 'Bewährte Runde: Bambuswald, Tenryū-ji, Togetsukyō-Brücke, Affenpark.'] },
      { rank: 6, name: 'Burg Nijō', rating: '4,3', count: '7.231', fee: '¥1.300, Honmaru-Palast +¥1.000 (laut Bewertungen)', hours: '8:45–17 Uhr', url: 'Attraction_Review-g298564-d321408-Reviews-Nijo_Castle-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Anlage und Gärten werden gelobt; sonst keine Praxistipps.'] },
      { rank: 7, name: 'Gion', prog: true, rating: '4,3', count: '7.395', fee: 'kostenlos', url: 'Attraction_Review-g298564-d321451-Reviews-Gion-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Am frühen Abend sieht man mit etwas Glück Geishas und Maikos auf dem Weg zur Arbeit.'] },
      { rank: 8, name: 'Nishiki-Markt', prog: true, rating: '4,2', count: '5.764', fee: 'kostenlos', url: 'Attraction_Review-g298564-d554672-Reviews-Nishiki_Market-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Teuer und touristisch, aber viele Spezialitäten an einem Ort.', 'Der Food Court mit den bunten Fenstern liegt gegenüber dem Tenmangu-Schrein am Ende des Markts.'] },
      { rank: 9, name: 'Sanjūsangen-dō', rating: '4,6', count: '4.042', url: 'Attraction_Review-g298564-d321411-Reviews-Sanjusangendo_Temple-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Keine Bewertung auf der Seite; laut KI-Beschreibung 1.001 Kannon-Statuen in einer Halle.'] },
      { rank: 10, name: 'Monkey Park Iwatayama', rating: '4,4', count: '2.780', fee: '¥800 (laut Bewertungen)', hours: '9–16 Uhr', url: 'Attraction_Review-g298564-d665440-Reviews-Monkey_Park_Iwatayama-Kyoto_Kyoto_Prefecture_Kinki.html',
        tips: ['Ca. 20 Min. steiler Aufstieg (ca. 1 km, rund 150 Höhenmeter); feste Schuhe.', 'Die Futterhütte (¥100) ist überfüllt und verzichtbar.'] }
    ],
    critic: ['Menschenmassen bei Kinkaku-ji, Kiyomizu-dera, Fushimi Inari tagsüber und in Arashiyama nach 10 Uhr.', 'Nishiki ist teuer und wenig authentisch.', 'Monkey Park: steiler Weg, Treppen teils kaputt.', 'Touristenfallen: Sagano Romantic Train (nur Felswand, zu schnell, voll), Bananen-Hütte im Affenpark, Arashiyama zur Mittagszeit und die abendliche Lichtinstallation dort.']
  },
  koya: {
    date: D, title: 'Koya-san',
    list: base + 'Attractions-g1121341-Activities-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
    note: 'Okunoin und Danjō Garan stehen im Programm. Die meisten Bewertungen sind von 2015 bis 2019.',
    items: [
      { rank: 1, name: 'Okunoin (Friedhof)', prog: true, rating: '4,7', count: '1.319', fee: 'kostenlos', hours: 'rund um die Uhr', url: 'Attraction_Review-g1121341-d324938-Reviews-Koyasan_Okunoin-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Mit Übernachtung ist der Friedhof morgens oder am späten Nachmittag oft fast leer (2018).', 'Nachts laut einer Bewertung von 2026 überbewertet und sehr kalt. Ende Mai sind die Abende auf ca. 800 m Höhe kühl (Einschätzung).'] },
      { rank: 2, name: 'Mt. Koya (gesamter Ort)', rating: '4,6', count: '837', url: 'Attractions-g1121341-Activities-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Sammeleintrag für den ganzen Ort.'] },
      { rank: 3, name: 'Kongōbu-ji (Ergänzung)', rating: '4,5', count: '523', fee: '¥1.000 (Tourismusportal)', hours: '8:30–17:00, letzter Einlass 16:30', url: 'Attraction_Review-g1121341-d324935-Reviews-Kongobu_ji_Temple-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Gelobt wird der große Steingarten; nach Kyoto wirkt er für manche wie „einer von vielen“ (2025).', 'Liegt direkt neben dem Garan.'] },
      { rank: 4, name: 'Danjō Garan', prog: true, rating: '4,6', count: '395', url: 'Attraction_Review-g1121341-d324937-Reviews-Koyasan_Danjo_Garan-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Gilt als Pflicht, auch nach vielen Tempeln (2025).'] },
      { rank: 5, name: 'Daimon (Großes Tor)', rating: '4,1', count: '253', url: 'Attraction_Review-g1121341-d2434779-Reviews-Koyasan_Daimon-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Liegt am anderen Ortsende, der Bus spart Kraft; gegenüber schöner Weitblick (2017).', 'Ein Weg von ca. 1 Std. führt vom roten Torii über den Gipfel nach Nyonindō (2018).'] },
      { rank: 6, name: 'Reihōkan-Museum', rating: '4,3', count: '166', fee: '¥1.300 (offiziell)', hours: '9–17 Uhr, Einlass bis 30 Min. vor Schluss', url: 'Attraction_Review-g1121341-d1425418-Reviews-Koyasan_Reihokan_Museum-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Interessante Sammlung, aber teuer und kein Hauptgrund für den Besuch; Fotos sehr eingeschränkt (2017).'] },
      { rank: 7, name: 'Bahnhof Koyasan (Seilbahn)', rating: '4,1', count: '187', url: 'Attraction_Review-g1121341-d8643027-Reviews-Koyasan_Station-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Bergstation der Standseilbahn, Anschluss an die Busse im Ort.'] },
      { rank: 8, name: 'Choishimichi (Pilgerweg)', rating: '4,4', count: '61', url: 'Attraction_Review-g1121341-d1385235-Reviews-Koyasan_Choishimichi-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Echte Tageswanderung mit steilem Anfang und Ende, unterwegs keine Verpflegung (2017); für das Programm nicht passend.'] },
      { rank: 9, name: 'Tōrō-dō (Laternenhalle im Okunoin)', prog: true, rating: '4,6', count: '44', hours: 'saisonal', url: 'Attraction_Review-g1121341-d8796963-Reviews-Torodo_Temple-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Halle mit tausenden Laternen im Okunoin, Teil des Programmbesuchs.'] },
      { rank: 10, name: 'Ekō-in (Tempelherberge)', rating: '4,6', count: '51', url: 'Attraction_Review-g1121341-d8797330-Reviews-Eko_in_Temple-Koya_cho_Ito_gun_Wakayama_Prefecture_Kinki.html',
        tips: ['Eine der bekannten Tempelherbergen; Ihr Tempel wird vom Veranstalter bestimmt.'] }
    ],
    critic: ['Kälte am Abend und in der Nacht.', 'Teure Unterkünfte.', 'Kongōbu-ji und Reihōkan wirken nach Kyoto weniger spektakulär.', 'Fotoverbote.']
  },
  okayama: {
    date: D, title: 'Okayama',
    list: base + 'Attractions-g298134-Activities-Okayama_Okayama_Prefecture_Chugoku.html',
    note: 'Kōrakuen und Burg liegen nebeneinander, sie sind die einzigen Top-Ziele in der Stadt. Die meisten Bewertungen sind von 2014 bis 2018.',
    items: [
      { rank: 1, name: 'Kōrakuen-Garten', rating: '4,4', count: '1.763', fee: '¥500 (laut Bewertung)', url: 'Attraction_Review-g298134-d321203-Reviews-Okayama_Korakuen_Garden-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Ca. 20 Min. zu Fuß vom Bahnhof; großer, ruhiger Garten mit Blick auf die Burg.', 'Im Oktober 2026 laut Bewertung nicht überlaufen.'] },
      { rank: 2, name: 'Burg Okayama', rating: '3,8', count: '1.195', fee: 'Museum ca. 3 € (laut Bewertung)', url: 'Attraction_Review-g298134-d323963-Reviews-Okayama_Castle-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Ca. 15 Min. vom Bahnhof mit Straßenbahn und kurzem Fußweg; oben Rundblick über die Stadt.', 'Beschriftungen meist nur japanisch.'] },
      { rank: 3, name: 'Kibitsu-Schrein', rating: '4,3', count: '384', fee: 'kostenlos', url: 'Attraction_Review-g298134-d1384496-Reviews-Kibitsu_Shrine-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Langer Holzkorridor, daneben üben oft Bogenschützen (Bewertung von 2017).'] },
      { rank: 4, name: 'Inujima Seirensho Museum', rating: '4,5', count: '100', url: 'Attraction_Review-g298134-d1849634-Reviews-Inujima_Seirensho_Museum-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Liegt auf einer Insel; für das Programm eher nicht realistisch.'] },
      { rank: 5, name: 'Inujima (Insel)', rating: '4,6', count: '49', url: 'Attraction_Review-g298134-d6963521-Reviews-Inujima-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Laut Bewertung ruhiger als Naoshima.'] },
      { rank: 6, name: 'AEON Mall Okayama', rating: '4,1', count: '431', fee: 'kostenlos', url: 'Attraction_Review-g298134-d7356263-Reviews-AEON_MALL_Mall_Okayama-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Großes Einkaufszentrum am Bahnhof, bei Regen eine Alternative.'] },
      { rank: 7, name: 'Straßenbahn Okayama', rating: '4,0', count: '319', url: 'Attraction_Review-g298134-d8359096-Reviews-Okayama_Electric_Tramway_Tram_System-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Kurzer Takt; passende Münzen bereithalten (Bewertung von 2018).'] },
      { rank: 8, name: 'Kibitsuhiko-Schrein', rating: '4,1', count: '164', fee: 'kostenlos', url: 'Attraction_Review-g298134-d1384494-Reviews-Kibitsuhiko_Shrine-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Ruhiger Schrein, wird oft mit dem Kibitsu-Schrein kombiniert.'] },
      { rank: 9, name: 'Momotarō-Statue', rating: '3,6', count: '304', fee: 'kostenlos', url: 'Attraction_Review-g298134-d8542987-Reviews-Momotaro_Statue-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Eher unspektakulär, liegt aber direkt am Bahnhof.'] },
      { rank: 10, name: 'Yumeji-Kunstmuseum', rating: '4,2', count: '66', url: 'Attraction_Review-g298134-d323964-Reviews-Yumeji_Art_Museum_Yumeji_Kyodo_Bijutsukan-Okayama_Okayama_Prefecture_Chugoku.html',
        tips: ['Kleines Museum zum Künstler Yumeji Takehisa.'] }
    ],
    critic: ['Fast nur japanische Beschriftung in der Burg.', 'Die Momotarō-Statue ist eher unspektakulär.', 'Der Nishigawa-Kanal ist klein (Bewertungen von 2016/2017).']
  },
  naoshima: {
    date: D, title: 'Naoshima',
    list: base + 'Attractions-g1121428-Activities-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
    note: 'Naoshima ist im Programm als freie Zeit eingeplant. Die meisten Bewertungen sind von 2016 bis 2019. Preise von Chichu und Fähre stammen von den offiziellen Betreibern.',
    items: [
      { rank: 1, name: 'Chichu Art Museum', rating: '4,2', count: '880', dur: 'ca. 1,5–2 Std. (laut Bewertung)', fee: '¥2.500 werktags / ¥2.700 Wochenende, online', hours: '10–17 Uhr, letzter Einlass 16 Uhr; montags zu', url: 'Attraction_Review-g1121428-d598766-Reviews-Chichu_Art_Museum-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Nur Monet, Turrell und De Maria plus die Architektur von Tadao Ando; fester Rundweg, bei manchen Werken Schuhe ausziehen.', 'Online-Ticket mit fester Uhrzeit nötig, pünktlich zum Einlass da sein. Foto- und Skizzenverbot.'] },
      { rank: 2, name: 'Benesse House Museum', rating: '4,2', count: '451', fee: '¥1.300 (laut Bewertung)', url: 'Attraction_Review-g1121428-d1867097-Reviews-Benesse_House_Museum-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Online vorab buchen (Bewertung von November 2026).', 'Die Galerien im Hotelgebäude sind anfangs schwer zu finden; der gelbe Kürbis steht am Pier.'] },
      { rank: 3, name: 'Art House Project', rating: '4,2', count: '382', url: 'Attraction_Review-g1121428-d1867094-Reviews-Art_House_Project-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Umgebaute Häuser im Dorf Honmura; nur das Werk „Kinza“ braucht eine Buchung.'] },
      { rank: 4, name: 'Naoshima Bath', rating: '4,2', count: '211', url: 'Attraction_Review-g1121428-d1822318-Reviews-Naoshima_Bath-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Öffentliches Bad als Kunstwerk.'] },
      { rank: 5, name: 'Lee Ufan Museum', rating: '3,8', count: '229', url: 'Attraction_Review-g1121428-d3579484-Reviews-Lee_Ufan_Art_Museun-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Das Fahrrad etwa 300 m vor dem Museum abstellen; es gibt steile Hügel.'] },
      { rank: 6, name: 'Roter Kürbis', rating: '4,2', count: '150', fee: 'kostenlos', url: 'Attraction_Review-g1121428-d10281898-Reviews-Akakabocha-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Laut Bewertung voll und kleiner als erwartet (Touristenfalle).'] },
      { rank: 7, name: 'Gelber Kürbis', rating: '4,2', count: '10', url: 'Attraction_Review-g1121428-d20153905-Reviews-Yellow_Pumpkin-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Steht am Pier, das klassische Naoshima-Foto.'] },
      { rank: 8, name: 'Ando Museum', rating: '3,5', count: '182', dur: '20–30 Min.', fee: '¥500 (Stand 2016)', url: 'Attraction_Review-g1121428-d4561321-Reviews-Ando_Museum-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Laut einer Bewertung (2016) lohnt der Eintritt nicht.'] },
      { rank: 9, name: 'Naoshima Pavilion', rating: '3,8', count: '75', fee: 'kostenlos', url: 'Attraction_Review-g1121428-d10281911-Reviews-Naoshima_Pavillion-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Kleine Installation am Hafen.'] },
      { rank: 10, name: 'Fähre Uno–Miyanoura (Shikoku Kisen)', rating: '4,2', count: '36', dur: 'ca. 15–20 Min. Überfahrt', fee: '¥370 (offiziell, seit 01.02.2026)', url: 'Attraction_Review-g1121428-d10253720-Reviews-Shikokukisen-Naoshima_cho_Kagawa_gun_Kagawa_Prefecture_Shikoku.html',
        tips: ['Keine Reservierung möglich, mit Puffer zum Hafen planen; bei Seegang Ausfälle möglich.'] }
    ],
    critic: ['Chichu: teuer, strenge Regeln, kontrollierter Rundgang, wenige Werke; im Café Plastikgeschirr und volle Tische.', 'Benesse House: schwer zu orientieren.', 'Touristenfallen: Ando Museum und der rote Kürbis (voll, kleiner als erwartet).']
  },
  himeji: {
    date: D, title: 'Himeji',
    list: base + 'Attractions-g298191-Activities-Himeji_Hyogo_Prefecture_Kinki.html',
    note: 'Die Burg steht im Programm. Preis und Öffnungszeiten der Burg stehen nicht in der Übersicht, siehe Empfehlungen oben.',
    items: [
      { rank: 1, name: 'Burg Himeji', prog: true, rating: '4,5', count: '5.638', url: 'Attraction_Review-g298191-d320231-Reviews-Himeji_Castle-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Steile Holztreppen im Inneren.', 'Eine Bewertung von Mai 2026 lobt die kostenlose Burgführung auf Englisch und Deutsch (knapp 2 Std.).'] },
      { rank: 2, name: 'Kōko-en', rating: '4,4', count: '1.176', url: 'Attraction_Review-g298191-d550724-Reviews-Koko_en-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Direkt neben der Burg; laut Bewertung (2023) im Burgticket enthalten, bitte prüfen.'] },
      { rank: 3, name: 'Shoshazan Engyōji', rating: '4,6', count: '470', dur: 'ca. 2 Std. vor Ort', url: 'Attraction_Review-g298191-d1758804-Reviews-Shoshazan_Engyoji-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Ca. 30 Min. mit dem Bus ab Bahnhof; Seilbahn etwa alle 15 Min.', 'Drehort von „The Last Samurai“; im Oktober 2025 sehr leer. Für das Programm eher zu groß.'] },
      { rank: 4, name: 'Wandern am Mt. Shosha', rating: '4,4', count: '115', url: 'Attraction_Review-g298191-d550722-Reviews-Mt_Shosha_hiking-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Alternative zur Seilbahn.'] },
      { rank: 5, name: 'Shoshazan-Seilbahn', rating: '4,0', count: '195', dur: 'Fahrt ca. 5 Min.', url: 'Attraction_Review-g298191-d5484639-Reviews-Shoshazan_Ropeway-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Fahrt dauert ca. 5 Min.'] },
      { rank: 6, name: 'Taiyo Park', rating: '4,0', count: '125', url: 'Attraction_Review-g298191-d2251049-Reviews-Taiyo_Park-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Touristenfalle: Das Schloss ist laut Bewertung innen enttäuschend.'] },
      { rank: 7, name: 'Japan Toy Museum', rating: '4,3', count: '38', url: 'Attraction_Review-g298191-d550723-Reviews-Japan_Toy_Museum-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Laut Bewertung (2013) mittwochs normal geschlossen.'] },
      { rank: 8, name: 'Otemae-Straße', rating: '3,9', count: '358', fee: 'kostenlos', url: 'Attraction_Review-g298191-d6652312-Reviews-Otemae_Street-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Fußweg vom Bahnhof zur Burg mit direktem Blick auf das Schloss.'] },
      { rank: 9, name: 'Hiromine-Schrein', rating: '4,0', count: '46', url: 'Attraction_Review-g298191-d944999-Reviews-Hiromine_Shrine-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Kleiner Schrein in der Nähe der Burg.'] },
      { rank: 10, name: 'Aussichtsdeck am Bahnhof', rating: '3,9', count: '159', fee: 'kostenlos', url: 'Attraction_Review-g298191-d6684584-Reviews-Viewing_Deck_Himeji_Station_Square-Himeji_Hyogo_Prefecture_Kinki.html',
        tips: ['Zugig, ohne Sitzplätze; der Blick von unten ist kaum schlechter.'] }
    ],
    critic: ['Die Burg ist bei Regen enttäuschend (eine Bewertung, 2013).', 'Das Aussichtsdeck ist zugig, ohne Sitzplätze.', 'Touristenfalle: Taiyo Park.']
  }
});

export const taUrl = it => base + it.url;
