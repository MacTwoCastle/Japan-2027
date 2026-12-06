// Städte-Seiten: Reiseunterlagen (Tage/Highlights kommen aus trip.js), Wikipedia (wiki.json), Recherche, eigene Tipps.
// "recs" = recherchierte Empfehlungen (Quelle verlinkt, in eigene Worte gefasst, Stand Dez. 2026, ungeprüft vor Ort).
// "own" = eigene Empfehlungen (hier später ergänzen): { title, text }

export const cities = [
  {
    id: 'hiroshima', station: 'hiroshima', wiki: 'hiroshima', days: [2, 3], nights: 'Nacht 1–2 (20.–22. Mai)',
    tagline: 'Stadt des Friedens',
    docs: [
      'Ankunft per Flug aus Tokio, der Scout wartet bereits',
      'Optional am Abend: Izakaya mit Sake',
      'Willkommensdinner mit Okonomiyaki am zweiten Abend',
      'Atombombenkuppel und Museum im Friedenspark (UNESCO)'
    ],
    recs: [
      { title: 'Anreise vom Flughafen', text: 'Der Flughafen Hiroshima liegt ca. 50 km außerhalb. Der Limousinenbus zum Bahnhof braucht ca. 45–60 Minuten (Staus möglich).', src: { name: 'Stadt Hiroshima – Anreise', url: 'https://www.city.hiroshima.lg.jp/english/peace/1029869/1009938.html' } },
      { title: 'Atombombenkuppel & Friedenspark', text: 'Gelten in Bewertungsportalen als die wichtigsten Sehenswürdigkeiten der Präfektur. Wochentags ist es meist ruhiger; für das Museum genug Zeit einplanen.', src: { name: 'Trip.com Top-Liste', url: 'https://www.trip.com/toplist/tripbest/hiroshima-prefecture-best-things-to-do-10070014463090' } },
      { title: 'Okonomiyaki essen', text: 'Hiroshima-Style mit Nudeln und Schichtaufbau – ein Muss. Das Willkommensdinner im Programm bietet genau das.', src: { name: 'Reiseprogramm Marco Polo', url: null } }
    ],
    own: []
  },
  {
    id: 'miyajima', station: 'miyajima', wiki: 'miyajima', days: [3], nights: 'Tagesausflug von Hiroshima (21. Mai)',
    tagline: 'Insel mit dem „schwimmenden“ Tor',
    docs: [
      'Pendelzug und Fähre von Hiroshima',
      'Itsukushima-Schrein (UNESCO), Tor steht bei Flut im Wasser',
      'Zeit für eigene Erkundung; optional Seilbahn auf den Mt. Misen',
      'Geheimtipp: Daishoin-Tempel (Gong schlagen, Gebetsrollen drehen)'
    ],
    recs: [
      { title: 'Das Tor bei Flut', text: 'Laut Reisenden wirkt das Tor bei Flut am schönsten; der beste Blick sei vom Schreineingang. Flutzeiten vorab prüfen.', src: { name: 'Tripadvisor – Itsukushima-Schrein', url: 'https://www.tripadvisor.com/320235' } },
      { title: 'Mt. Misen', text: 'Von Reisenden als Top-Attraktion der Insel gelistet. Seilbahn ca. 20 Minuten, zu Fuß etwa 90 Minuten; oben Blick auf das Seto-Binnenmeer. Früh kommen, es wird voll.', src: { name: 'Tripadvisor (Reisendenberichte)', url: 'https://www.tripadvisor.com/320235' } },
      { title: 'Zeitbedarf', text: 'Wer Gipfel, Schrein und Bummeln kombiniert, sollte 6–7 Stunden auf der Insel einplanen.', src: { name: 'Tripadvisor (Reisendenbericht)', url: 'https://www.tripadvisor.com/320235' } },
      { title: 'Weitere Ziele', text: 'Daishoin-Tempel, Momijidani-Park und das Miyajima-Aquarium werden häufig empfohlen.', src: { name: 'Expedia Miyajima', url: 'https://www.expedia.ca/Things-To-Do-In-Miyajima.d6128228.Travel-Guide-Activities' } },
      { title: 'Essen', text: 'Austern, Anago (Meeraal) und Momiji-Manju (Ahornblatt-Küchlein) sind die Klassiker.', src: { name: 'Mai-ko Miyajima', url: 'https://mai-ko.com/miyajima/best-things-to-do-in-miyajima' } }
    ],
    own: []
  },
  {
    id: 'okayama', station: 'okayama', wiki: 'okayama', days: [4, 5], taExtra: ['naoshima', 'himeji'], nights: 'Nacht 3 (22.–23. Mai)',
    tagline: 'Garten, Burg und Kunstinsel',
    extras: [
      { wiki: 'naoshima', title: 'Naoshima (Kunstinsel)', blurb: 'Programmpunkt am 22. Mai: Museumsinsel mit moderner Kunst, Spaziergang erst gemeinsam, dann frei – Museen oder Sandstrand.' },
      { wiki: 'himeji', title: 'Burg Himeji', blurb: 'Programmpunkt am 23. Mai (früher Start per Shinkansen): die „Burg des Weißen Reihers“, UNESCO-Welterbe.' }
    ],
    docs: [
      'Shinkansen von Hiroshima, Koffer im Hotel abgeben',
      'Bummelzug und Fähre nach Naoshima',
      'Am nächsten Morgen früh weiter nach Himeji'
    ],
    recs: [
      { title: 'Korakuen-Garten', text: 'Gilt als einer der drei schönsten Gärten Japans, mit Spazierwegen an Pflaumen- und Kirschhain sowie Teeplantage. Liegt nah am Zentrum – bei freier Zeit am Abend oder Morgen möglich.', src: { name: 'Tripadvisor – Korakuen', url: 'https://www.tripadvisor.com/321203' } },
      { title: 'Burg Okayama', text: 'Die „Krähenburg“ liegt direkt gegenüber dem Garten und wird zusammen mit ihm gern besucht.', src: { name: 'Tripadvisor – Okayama Castle', url: 'https://www.tripadvisor.com/323963' } },
      { title: 'Naoshima – Anreise', text: 'Von Okayama mit der JR Uno-Linie nach Uno (ca. 50–60 Min., teils Umstieg in Chayamachi), dann Fähre nach Miyanoura (¥370 seit 01.02.2026, nicht reservierbar, mit Puffer planen). Nach Miyanoura fahren die meisten Fähren, nicht nach Honmura.', src: { name: 'Okayama→Naoshima Guide 2026', url: 'https://todolist-japan.com/en/okayama-to-naoshima/' } },
      { title: 'Naoshima – Museen', text: 'Chichu Art Museum: 10–17 Uhr, letzter Einlass 16 Uhr, Ruhetag montags (Ihr Inseltag ist Samstag, 22. Mai). Eintritt nur mit Online-Ticket für feste Uhrzeit, werktags ¥2.500, am Wochenende ¥2.700. Ist es ausverkauft, gibt es vor Ort keine Tickets. Ca. 90 Minuten einplanen, Fotos verboten. Beim Scout nachfragen, ob reserviert ist; den Slot nicht direkt nach der ersten Fähre legen.', src: { name: 'Benesse Art Site – Chichu', url: 'https://benesse-artsite.jp/en/art/chichu.html' } },
      { title: 'Himeji – Burg', text: 'Geöffnet meist 9–17 Uhr (letzter Einlass 16 Uhr). Eintritt seit 1. März 2026: Burg ca. ¥2.500 für Gäste ohne Wohnsitz in Himeji, Kombiticket mit Koko-en-Garten ¥2.600. Für Burg und Garten 2,5–3 Std. einplanen; die Treppen im Inneren sind steil, es gibt keinen Aufzug.', src: { name: 'Koko-en Eintritt (offiziell)', url: 'https://www.himeji-machishin.jp/ryokka/kokoen/en/guidance/index.html' } },
      { title: 'Himeji – Tipp', text: 'Den Koko-en-Garten kann man als Rückweg zum Bahnhof nutzen. Bei Kirschblüte gibt es Wartezeiten, im Mai ist es meist ruhiger.', src: { name: 'Watabi Himeji Guide', url: 'https://watabi.org/en/articles/himeji-castle-guide' } },
      { title: 'Naoshima', text: 'Benesse House Museum (seit 1992) war das erste Museumsgebäude auf der Insel. Ein Tagesausflug reicht, ein Abend dort sei sehr ruhig, wenn die Tagesgäste weg sind.', src: { name: 'Tripadvisor – Okayama-Präfektur', url: 'https://www.tripadvisor.de/Attractions-g298132-Activities-Okayama_Prefecture_Chugoku.html' } }
    ],
    own: []
  },
  {
    id: 'koya', station: 'koya', wiki: 'koya', days: [5, 6, 7], nights: 'Nacht 4–5 (23.–25. Mai), Tempelherberge',
    tagline: 'Heiliger Berg der Mönche',
    docs: [
      'Aufstieg per Standseilbahn, UNESCO-Welterbe',
      'Tempelherberge: Futon auf Tatami, Gemeinschaftsbad, vegetarische Küche',
      'Abends Meditation mit den Mönchen, früh Morgenandacht um 6 Uhr',
      'Okunoin-Friedhof und Garan-Tempelkomplex mit dem Scout',
      'Nachmittag am 24. Mai frei'
    ],
    recs: [
      { title: 'Okunoin', text: 'Pfad durch Zedernwald mit über 200.000 Gräbern und Gedenksteinen. Ca. 2–3 Stunden einplanen, feste Schuhe.', src: { name: 'Japan National Tourism', url: 'https://www.japan.travel/en/spot/60' } },
      { title: 'Kongobuji', text: 'Hauptsitz der Shingon-Schule. Eintritt ca. 1000 Yen, größter Steingarten Japans, im Shin-Betsuden gibt es Tee und einen kleinen Snack.', src: { name: 'Japan-Guide Koyasan', url: 'https://japan-guide.com/e/e4910_koyasan_2day.html' } },
      { title: 'Danjo Garan', text: 'Zentrum der Tempelanlage, nur wenige Minuten zu Fuß von Kongobuji. Die Pagode ist das einzige Gebäude, das man betreten kann.', src: { name: 'Japan-Guide Koyasan', url: 'https://japan-guide.com/e/e4910_koyasan_2day.html' } },
      { title: 'Tempelübernachtung (Shukubo)', text: 'Ankunft möglichst bis ca. 17 Uhr, Abendessen meist vor 18 Uhr, Einlass abends teils nur bis 22 Uhr. Einfache Ausstattung, Essen vegetarisch (Shojin Ryori).', src: { name: 'Voyapon – Koyasan Temple Stay', url: 'https://voyapon.com/mount-koyasan-japanese-temple-stay/' } }
    ],
    own: []
    ,
    free: [
      { slot: 'Kongōbu-ji (direkt nach dem Garan)', what: 'Haupttempel der Shingon-Schule mit dem großen Steingarten. Eintritt ca. ¥1.000, Sammelticket für mehrere Hallen ca. ¥2.500 (Tourismusportal). Täglich 8:30–17:00, letzter Einlass 16:30.', how: 'Zu Fuß neben dem Garan', time: 'ca. 1 Std.' },
      { slot: 'Daimon und Weg nach Nyonindō', what: 'Das große Tor am Ortsrand mit Weitblick und kurzem Waldweg. Am schönsten am späten Nachmittag, vor dem Abendessen in der Herberge.', how: 'Bus ab Ortszentrum', time: '1–1,5 Std.' },
      { slot: 'Reihōkan-Museum (nur bei Interesse)', what: 'Sammlung buddhistischer Kunst. ¥1.300, 9–17 Uhr (offiziell), Fotos stark eingeschränkt.', how: 'Zu Fuß im Zentrum', time: 'ca. 1 Std.' },
      { slot: 'Okunoin morgens oder abends', what: 'Ergänzung zum Programmbesuch, wenn es fast leer ist. Manche Tempel bieten geführte Nachtrundgänge an, in der Herberge fragen. Abends kühl.', how: 'Zu Fuß', time: '1,5–2 Std.' }
    ],
    stay: [
      'Spätestens gegen 16:30 Uhr im Tempel sein: Das Abendessen gibt es meist um 17:30 Uhr, bei später Ankunft fällt es aus. Jeder Tempel hat eigene Regeln, im Zweifel beim Veranstalter nachfragen.',
      'Beispiele: Daien-in Check-in ab 15 Uhr, Abendessen 17:30 Uhr. Hōjō-in kein Abendessen nach 18 Uhr. Ekō-in kein Check-in nach 19 Uhr.',
      'Gepäck nehmen viele Tempel schon vor dem Check-in an, so bleibt Zeit für Ziele vorher.',
      'Bad: nach Geschlechtern getrennt, Toiletten werden geteilt. Vor dem Einsteigen Seifenreste abspülen, das kleine Handtuch nicht ins Wasser tauchen.',
      'Nachtruhe: Manche Tempel schließen gegen 21 Uhr. Das Futon legen Gäste abends selbst aus und räumen es morgens weg.',
      'Morgenandacht ab ca. 6:30–7:00 Uhr, Frühstück danach. Zur Andacht gedeckte Kleidung, nicht im Yukata.',
      'Essen: vegetarisches Shōjin-ryōri, oft auf Tatami am Boden. Unverträglichkeiten vorher über den Veranstalter melden (Frist ca. 14.04.2027).',
      'Kleidung (Einschätzung): leicht auszuziehende Schuhe, saubere Socken, warme Schicht (Fleece) für Abend und ungeheizte Hallen. Yukata, Handtücher und Zahnbürste stellt der Tempel meist.'
    ]
  },
  {
    id: 'kyoto', station: 'kyoto', wiki: 'kyoto', days: [7, 8, 9], nights: 'Nacht 6–7 (25.–27. Mai)',
    tagline: 'Kaiserstadt der Tempel',
    docs: [
      'Kochkurs bei Frau Kaori im Gästehaus (inkl. Mittagessen)',
      'Optional: Geisha-Viertel Gion am Abend',
      'Goldener Pavillon (UNESCO), Nishiki-Markt, Fushimi-Inari-Schrein',
      'Zugfahrt weiter nach Tokio am 27. Mai'
    ],
    recs: [
      { title: 'Fushimi Inari', text: 'Tausende orange Tore am Berg, freier Eintritt, rund um die Uhr geöffnet. Von Kyoto Station mit der JR Nara-Linie bis Inari, ca. 5 Minuten. Je weiter oben, desto ruhiger.', src: { name: 'Lonely Planet Kyoto', url: 'https://www.lonelyplanet.com/japan/kansai/kyoto/attractions' } },
      { title: 'Kinkaku-ji', text: 'Der Goldene Pavillon ist zu jeder Jahreszeit eindrucksvoll, wird aber schnell voll. Früh kommen.', src: { name: 'Lonely Planet Kyoto', url: 'https://lonelyplanet.com/articles/best-things-to-do-in-kyoto' } },
      { title: 'Nishiki-Markt', text: '„Kyotos Küche“: enge Marktgasse mit über 100 kleinen Läden und Ständen. Bargeld mitnehmen, viele Stände nehmen keine Karte.', src: { name: 'Lonely Planet / Reiseberichte', url: 'https://lonelyplanet.com/articles/best-things-to-do-in-kyoto' } },
      { title: 'Gion & Higashiyama', text: 'Die Altstadtgassen im südlichen Higashiyama gehören zu den am besten erhaltenen der Stadt.', src: { name: 'Lonely Planet Kyoto', url: 'https://www.lonelyplanet.com/japan/kansai/kyoto/attractions' } }
    ],
    own: [],
    free: [
      { slot: 'Arashiyama (wenn Zeit bleibt)', what: 'Bambuswald, Tenryū-ji, Togetsukyō-Brücke, optional Affenpark. Am ruhigsten früh am Morgen (vor 10 Uhr). Nach der Tagesordnung von Tag 8 wohl nur teilweise machbar, mit dem Scout klären.', how: 'JR Sagano-Linie ab Kyoto Station bis Saga-Arashiyama', time: '3,5–5 Std.' },
      { slot: 'Kiyomizu-dera mit Sannenzaka', what: 'Hölzerne Bühne über der Stadt, danach durch die Gassen Ninenzaka und Sannenzaka Richtung Gion. Frühmorgens oder am späten Nachmittag ruhiger. Steiler Anstieg, gute Schuhe.', how: 'Keihan-Bahn bis Kiyomizu-Gojō, dann ca. 20 Min. bergauf (oder Bus 206 bis Gojōzaka)', time: '2–2,5 Std.' },
      { slot: 'Sanjūsangen-dō', what: 'Halle mit 1.001 Kannon-Statuen, ein kurzer Stopp, gut mit Kiyomizu-dera zu kombinieren.', how: 'Keihan-Bahn bis Shichijō, ca. 7 Min. zu Fuß', time: '45–60 Min.' },
      { slot: 'Eikan-dō und Philosophenweg', what: 'Ruhige Alternative zu Arashiyama. Tripadvisor führt Eikan-dō knapp hinter den Top 10 (4,7 Sterne).', how: 'Bus 5 bis Nanzenji/Eikandō-michi oder U-Bahn bis Keage, ca. 15 Min. zu Fuß', time: '60–90 Min. plus Weg' },
      { slot: 'Burg Nijō', what: 'Falls Arashiyama zu weit ist. Anlage und Gärten werden gelobt.', how: 'U-Bahn Tōzai-Linie bis Nijōjō-mae', time: '1,5–2 Std.' }
    ]
  },
  {
    id: 'tokyo', station: 'tokyo', wiki: 'tokyo', days: [9, 10, 11, 12], taExtra: ['kamakura'], nights: 'Nacht 8–10 (27.–30. Mai)',
    tagline: 'Metropole zwischen Tradition und Neon',

    free: [
      { slot: 'Freier Nachmittag (Fr 28. Mai)', what: 'Shinjuku Gyoen, danach die kostenlose Aussichtsplattform im Rathaus (Tochō)', how: 'Gyoen: U-Bahn Shinjuku-gyoemmae oder ca. 10 Min. zu Fuß ab Shinjuku. Tochō: Station Tochōmae oder 10–15 Min. ab Shinjuku-West', time: 'ca. 4 Std. insgesamt' },
      { slot: 'Abend Do 27. Mai', what: 'teamLab Planets (Zeitfenster-Ticket vorab buchen), alternativ Twenty Eight Bar', how: 'Yurikamome bis Shin-Toyosu, wenige Minuten zu Fuß', time: '2,5–3 Std. plus Anreise' },
      { slot: 'Abend Fr 28. Mai', what: 'Skytree bei klarem Wetter, sonst Akihabara', how: 'Skytree: Station Oshiage. Akihabara: JR Yamanote oder Hibiya-Linie', time: 'Skytree 1,5–2 Std., Akihabara ca. 2 Std.' }
    ],
    extras: [
      { wiki: 'kamakura', title: 'Kamakura', blurb: 'Zwischenstopp am 27. Mai: große Buddhastatue und relaxte Surferstadt am Meer.' }
    ],
    docs: [
      'U-Bahn-Fahrt, Meiji-Schrein, Takeshita-dori, Shibuya Crossing',
      'Designer-Toiletten aus „Perfect Days“',
      'Asakusa mit Senso-ji, Nationalmuseum in Ueno',
      'Abschiedsdrink im Hotel, Rückflug am 30. Mai mit der Metro zum Flughafen',
      'Tipp: Twenty Eight Bar im Conrad Hotel (Dresscode vorab erfragen)'
    ],
    recs: [
      { title: 'Meiji-Schrein', text: 'Ruhige Waldoase neben Harajuku. Das Meiji-Jingu-Museum (seit 2019) ergänzt den Besuch.', src: { name: 'JW Web Magazine', url: 'https://jw-webmagazine.com/tips/things-to-do-in-tokyo/' } },
      { title: 'Senso-ji', text: 'Ältester großer buddhistischer Tempel Tokios. Früh am Morgen ist es deutlich leerer.', src: { name: 'Mai-ko Tokyo', url: 'https://mai-ko.com/travel/japan/travel-japan/things-to-do/must-do-tokyo-attractions' } },
      { title: 'Shibuya Sky', text: 'Aussichtsplattform auf dem Shibuya Scramble Square, 360 Grad. Zum Sonnenuntergang schön; Tickets vorab online buchen.', src: { name: 'Mai-ko Tokyo', url: 'https://mai-ko.com/travel/japan/travel-japan/things-to-do/must-do-tokyo-attractions' } },
      { title: 'Kostenloser Blick auf die Kreuzung', text: 'Im Shibuya-Hikari-Gebäude gibt es eine kostenlose, überdachte Aussichtsebene.', src: { name: 'Reiseführer-Recherche', url: 'https://jw-webmagazine.com/tips/things-to-do-in-tokyo/' } },
      { title: 'Nationalmuseum Ueno', text: 'Meist Di–So 9:30–17 Uhr, montags geschlossen (Fr/Sa teils länger, Quellen uneinig). Eintritt ca. ¥1.000. Mindestens 2–3 Stunden einplanen; ca. 10 Minuten zu Fuß vom Park-Ausgang des JR-Bahnhofs Ueno. Der Besuchstag am 29. Mai 2027 ist ein Samstag, das Museum ist also offen.', src: { name: 'GO TOKYO – Tokyo National Museum', url: 'https://www.gotokyo.org/en/spot/123' } },
      { title: 'Kamakura – Ablauf', text: 'Großer Buddha (Kotoku-in) ca. 45 Min., Hase-dera ca. 60 Min., Tsurugaoka-Hachimangu-Schrein 60–90 Min. Eintritt Buddha ca. ¥300 (+¥50 fürs Innere), Hase-dera ca. ¥400. Vom Bahnhof Hase (Enoden-Bahn) sind es ca. 5–10 Min. zu Fuß zum Buddha.', src: { name: 'Earth Trekkers – Kamakura', url: 'https://www.earthtrekkers.com/kamakura-day-trip-tokyo' } },
      { title: 'Kamakura – Anreise', text: 'Von Tokio Station ca. 1 Std. mit der JR Yokosuka-Linie. Die Hauptziele liegen rund um die Bahnhöfe Kita-Kamakura, Kamakura und Hase.', src: { name: 'Japan-Guide Kamakura', url: 'https://japan-guide.com/e/e3115.html' } },
      { title: 'Tsukiji Outer Market', text: 'Feinschmecker-Viertel mit Fokus auf Meeresfrüchte – falls Zeit am Nachmittag bleibt.', src: { name: 'Reiseführer-Recherche', url: 'https://mai-ko.com/travel/japan/travel-japan/things-to-do/must-do-tokyo-attractions' } }
    ],
    own: []
  }
];

export const cityById = Object.fromEntries(cities.map(c => [c.id, c]));
