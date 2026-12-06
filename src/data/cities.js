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
    id: 'okayama', station: 'okayama', wiki: 'okayama', days: [4, 5], nights: 'Nacht 3 (22.–23. Mai)',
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
    own: []
  },
  {
    id: 'tokyo', station: 'tokyo', wiki: 'tokyo', days: [9, 10, 11, 12], nights: 'Nacht 8–10 (27.–30. Mai)',
    tagline: 'Metropole zwischen Tradition und Neon',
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
      { title: 'Tsukiji Outer Market', text: 'Feinschmecker-Viertel mit Fokus auf Meeresfrüchte – falls Zeit am Nachmittag bleibt.', src: { name: 'Reiseführer-Recherche', url: 'https://mai-ko.com/travel/japan/travel-japan/things-to-do/must-do-tokyo-attractions' } }
    ],
    own: []
  }
];

export const cityById = Object.fromEntries(cities.map(c => [c.id, c]));
