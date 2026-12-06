// Reisedaten Japan 2027 – NUR öffentliche, nicht personenbezogene Informationen.
// Buchungsnummern, Namen, Flugdaten, Sitzplätze, Versicherung etc. stehen im lokalen privaten PDF (nicht im Repo).

export const trip = {
  title: 'Japan 2027',
  subtitle: 'In kleiner Gruppe das Land der aufgehenden Sonne entdecken',
  start: '2027-05-19',
  end: '2027-05-30',
  nights: 11,
  days: 12
};

// Farbverläufe je Station (Japan-Palette)
export const stations = {
  flug:      { name: 'Unterwegs',  kanji: '空', grad: ['#2b5876', '#4e8fc0'], emoji: '✈️' },
  hiroshima: { name: 'Hiroshima',  kanji: '広島', grad: ['#c62828', '#ef6c3b'], emoji: '🕊️', lat: 34.3853, lon: 132.4553 },
  miyajima:  { name: 'Miyajima',   kanji: '宮島', grad: ['#d84315', '#ff8a50'], emoji: '⛩️', lat: 34.2960, lon: 132.3198 },
  okayama:   { name: 'Okayama',    kanji: '岡山', grad: ['#1f3a5f', '#2a8c8c'], emoji: '🎨', lat: 34.6551, lon: 133.9195 },
  koya:      { name: 'Koya-san',   kanji: '高野山', grad: ['#1b4332', '#74a56b'], emoji: '🏔️', lat: 34.2132, lon: 135.5855 },
  kyoto:     { name: 'Kyoto',      kanji: '京都', grad: ['#b83b78', '#f4a7b9'], emoji: '🌸', lat: 35.0116, lon: 135.7681 },
  tokyo:     { name: 'Tokio',      kanji: '東京', grad: ['#1a1a4e', '#c2185b'], emoji: '🗼', lat: 35.6762, lon: 139.6503 }
};

// Mahlzeiten: F = Frühstück, M = Mittagessen, A = Abendessen (laut Reiseverlauf inklusive)
export const days = [
  {
    id: 1, date: '2027-05-19', station: 'flug', title: 'Flug nach Tokio',
    place: 'Frankfurt → Tokio', meals: [],
    summary: 'Los geht’s: Der Langstreckenflug bringt Sie über Nacht nach Japan. Die genauen Flugzeiten stehen im privaten Reise-PDF.',
    highlights: [
      'Flug nach Tokio – Ankunft am Folgetag',
      'Zeitumstellung: Japan ist Deutschland 7 Stunden voraus'
    ],
    tips: [
      'Uhr schon im Flugzeug auf Japan-Zeit stellen und früh schlafen',
      'Reisepass, Bordkarte und Kopfhörer griffbereit im Handgepäck',
      'Ladekabel und Powerbank ins Handgepäck (Powerbanks nie ins aufgegebene Gepäck)'
    ],
    overnight: 'Im Flugzeug', map: null
  },
  {
    id: 2, date: '2027-05-20', station: 'hiroshima', title: 'Ankunft in Hiroshima',
    place: 'Tokio → Hiroshima', meals: [],
    summary: 'Landung in Tokio und kurzer Anschlussflug nach Hiroshima. Ihr Marco Polo Scout wartet bereits und begleitet Sie zum Hotel.',
    highlights: [
      'Landung in Tokio (Vormittag), Weiterflug nach Hiroshima',
      'Treffen mit dem deutschsprachigen Scout',
      'Optional am Abend: Izakaya – japanische Kneipe – mit Sake zum Reisestart'
    ],
    tips: [
      'Nach dem Nachtflug: Kurz ausruhen, dann bewusst wach bleiben – das hilft gegen Jetlag',
      'Erste Bargeld-Abhebung am Automaten in Yen (nicht in Euro umrechnen lassen)'
    ],
    overnight: 'Hiroshima (Nacht 1 von 2)', map: 'Hiroshima Station'
  },
  {
    id: 3, date: '2027-05-21', station: 'miyajima', title: 'Hiroshima & Miyajima',
    place: 'Hiroshima · Insel Miyajima', meals: ['F', 'A'],
    summary: 'Pendelzug wie die Einheimischen, dann per Fähre zur Insel Miyajima mit dem berühmten „schwimmenden“ Tor. Am Nachmittag das Friedensmuseum und der Park in Hiroshima.',
    highlights: [
      'Fähre nach Miyajima – zahme Rehe laufen frei herum',
      'Itsukushima-Schrein (UNESCO) mit dem Tor im Wasser – bei Flut besonders eindrucksvoll',
      'Optional: Seilbahn auf den Mt. Misen',
      'Geheimtipp: Daishoin-Tempel – Gong schlagen, Gebetsrollen drehen',
      'Atombombenkuppel und Friedensmuseum im Friedenspark (UNESCO)',
      'Willkommensdinner mit Okonomiyaki (herzhafter Pfannkuchen)'
    ],
    tips: [
      'Bequeme Schuhe – viel Fußweg und Treppen',
      'Rehe nicht füttern, Papier und Tickets sichern (sie fressen alles)',
      'Das Friedensmuseum ist emotional – Zeit und Ruhe einplanen; oft voll (Schulklassen), Taschentücher mitnehmen',
      'Miyajima: Gezeiten beachten – bei Ebbe läuft man zum Torii, bei Flut „schwebt“ es. Bei der Reiseleitung nach den Zeiten fragen',
      'Seilbahn auf den Mt. Misen: letzte Talfahrt früh, nur machen, wenn genug Zeit bleibt (Gipfel ab Bergstation noch 30–60 Min. Fußweg)',
      'Besuchersteuer auf Miyajima (ca. ¥100) möglich – Kleingeld bereithalten (ungeprüft)',
      'Burg Hiroshima war laut einer Bewertung 2026 geschlossen – nur einplanen, wenn wieder offen'
    ],
    overnight: 'Hiroshima (Nacht 2 von 2)', map: 'Itsukushima Shrine'
  },
  {
    id: 4, date: '2027-05-22', station: 'okayama', title: 'Okayama & Kunstinsel Naoshima',
    place: 'Hiroshima → Okayama · Naoshima', meals: ['F'],
    summary: 'Mit dem Shinkansen nach Okayama, dann mit Bummelzug und Fähre zur Museumsinsel Naoshima – moderne Kunst mitten in der Natur.',
    highlights: [
      'Shinkansen Hiroshima → Okayama',
      'Koffer im Hotel abgeben, weiter mit Zug und Fähre',
      'Naoshima: Spaziergang über die Kunstinsel, Museen oder Sandstrand',
      'Abends zurück in Okayama'
    ],
    tips: [
      'Kleingepäck/Tagesrucksack: Koffer bleibt im Hotel',
      'Auf Naoshima ist Zeit zur freien Wahl – Museen haben teils eigene Eintritte',
      'Wasser und Sonnenschutz einpacken'
    ],
    overnight: 'Okayama', map: 'Naoshima'
  },
  {
    id: 5, date: '2027-05-23', station: 'koya', title: 'Himeji & Aufstieg nach Koya-san',
    place: 'Okayama → Himeji → Koya-san', meals: ['F', 'A'],
    summary: 'Früher Start mit dem Shinkansen nach Himeji zur strahlend weißen Burg, dann über Osaka in die Kii-Berge und mit der Standseilbahn hinauf zum heiligen Berg.',
    highlights: [
      'Burg Himeji – die „Burg des Weißen Reihers“ (UNESCO)',
      'Zugfahrt über Osaka in die Kii-Berge, letzte Etappe per Standseilbahn',
      'Ankunft auf dem heiligen Berg Koya-san (UNESCO)',
      'Übernachtung in der Tempelherberge (Shukubo): Futon auf Tatami',
      'Abends: Meditation mit den Mönchen, Gemeinschaftsbad, vegetarisches Essen'
    ],
    tips: [
      'Auf Koya-san ist es kühl – Fleece oder warme Jacke einpacken',
      'Gemeinschaftsbad nach Geschlechtern getrennt: erst waschen, dann ins Becken',
      'Kleinere Tattoos für das Bad abkleben – Scout fragt nach den Regeln',
      'Im Kloster gibt es keinen Föhn; Yukata (Baumwollkimono) liegt bereit',
      'Koffer müssen teilweise selbst aufs Zimmer getragen werden'
    ],
    overnight: 'Koya-san, Tempelherberge (Nacht 1 von 2)', map: 'Koyasan'
  },
  {
    id: 6, date: '2027-05-24', station: 'koya', title: 'Klosterstadt Koya-san',
    place: 'Koya-san', meals: ['F', 'A'],
    summary: 'Ein Tag im Rhythmus der Mönche: Morgengebet, traditionelles Frühstück, der mystische Okunoin-Friedhof und der Garan-Tempelkomplex. Der Nachmittag gehört Ihnen.',
    highlights: [
      'Morgengebet – der Gong weckt zum Beten (rund 6 Uhr)',
      'Traditionelles vegetarisches Frühstück, kniend am niedrigen Tisch, mit Tee',
      'Gang mit dem Scout über den Okunoin-Friedhof',
      'Garan-Tempelkomplex mit der drehbaren Pagode',
      'Freier Nachmittag: Gärten, Tempel, Schriftzeichen üben oder Meditation'
    ],
    tips: [
      'Am Okunoin leise und respektvoll sein, nicht auf Gräber treten',
      'Fotografieren in Tempelhallen oft verboten – auf Schilder achten',
      'Bargeld mitnehmen: kleine Läden und Tempelstände nehmen oft keine Karten'
    ],
    overnight: 'Koya-san, Tempelherberge (Nacht 2 von 2)', map: 'Okunoin Koyasan'
  },
  {
    id: 7, date: '2027-05-25', station: 'kyoto', title: 'Nach Kyoto & Kochkurs',
    place: 'Koya-san → Kyoto', meals: ['F', 'M'],
    summary: 'Abschied vom spirituellen Herzen Japans, mit dem Zug nach Kyoto. Am Nachmittag Kochkurs im Gästehaus von Frau Kaori – mit Harmonie, Symmetrie und viel Geschmack.',
    highlights: [
      'Zugfahrt nach Kyoto, ehemalige Kaiserstadt',
      'Gepäck im Hotel abstellen',
      'Kochkurs bei Frau Kaori im familiären Gästehaus',
      'Abends optional: Spaziergang durch das Geisha-Viertel Gion'
    ],
    tips: [
      'Beim Kochkurs gern Fragen zur japanischen Kultur stellen',
      'In Gion: respektvoll Abstand zu Geikos und Maikos halten, nicht hinterherlaufen',
      'Abendspaziergang: Kamera bereit, Laternenlicht ist besonders schön'
    ],
    overnight: 'Kyoto (Nacht 1 von 2)', map: 'Gion Kyoto'
  },
  {
    id: 8, date: '2027-05-26', station: 'kyoto', title: 'Tempel-Hopping in Kyoto',
    place: 'Kyoto', meals: ['F'],
    summary: 'Goldener Pavillon, Nishiki-Markt und die tausend roten Tore des Fushimi-Inari-Schreins – Kyoto von seiner schönsten Seite.',
    highlights: [
      'Kinkaku-ji, der Goldene Pavillon (UNESCO)',
      'Nishiki-Markt: durch lokale Leckereien probieren',
      'Fushimi-Inari-Schrein: tausende rote Torii den Berg hinauf',
      'Danach frei: Gipfelwanderung oder Nudelsuppe am Stufenweg'
    ],
    tips: [
      'Je weiter oben am Fushimi Inari, desto ruhiger wird es',
      'Auf dem Nishiki-Markt beim Essen stehen bleiben, nicht im Gehen essen',
      'Etwas Kleingeld für Spendenboxen und Glücksbringer (Omamori)'
    ],
    overnight: 'Kyoto (Nacht 2 von 2)', map: 'Fushimi Inari Taisha'
  },
  {
    id: 9, date: '2027-05-27', station: 'tokyo', title: 'Kyoto → Tokio über Kamakura',
    place: 'Kyoto → Kamakura → Tokio', meals: ['F'],
    summary: 'Mit dem Shinkansen nach Tokio, mit Zwischenstopp in Kamakura (große Buddhastatue, entspannte Surferstadt). Am Abend gehört die Hauptstadt Ihnen.',
    highlights: [
      'Shinkansen Richtung Tokio, Halt in Kamakura',
      'Großer Buddha (Daibutsu) und Meeresluft',
      'Nachmittags Hotelankunft in Tokio',
      'Abendtipp: Twenty Eight Bar im Conrad Hotel mit Blick auf das Lichtermeer'
    ],
    tips: [
      'Für die Bar den Dresscode vorab beim Scout erfragen',
      'Tokio hat riesige Bahnhöfe – Ausgangsnummer zum Hotel notieren',
      'Kamakura am Donnerstag: weniger los als am Wochenende. Großer Buddha und Hasedera liegen nur wenige Minuten auseinander',
      'Vorschlag freier Abend: teamLab Planets (Zeitfenster-Ticket vorab buchen) oder die Bar mit Aussicht'
    ],
    overnight: 'Tokio (Nacht 1 von 3)', map: 'Kotoku-in Kamakura'
  },
  {
    id: 10, date: '2027-05-28', station: 'tokyo', title: 'Tour de Tokio',
    place: 'Tokio: Harajuku · Shibuya', meals: ['F'],
    summary: 'Erstes Abenteuer: die U-Bahn. Dann Meiji-Schrein, Popkultur in Harajuku und die Shibuya-Kreuzung – am Nachmittag mit Scout-Tipps nach Lust und Laune.',
    highlights: [
      'U-Bahn-Fahrt durch Tokio',
      'Meiji-Schrein in Harajuku',
      'Takeshita-dori: Anime-Shops und verrückte Mode',
      'Shibuya Crossing – Logenplatz im Café an der Ecke',
      'Die Designer-Toiletten aus „Perfect Days“',
      'Nachmittag zur freien Gestaltung'
    ],
    tips: [
      'Zur Stoßzeit ist die U-Bahn extrem voll – Rucksack vorn tragen',
      'In Bahnen nicht telefonieren, Handy auf lautlos',
      'Öffentliche Mülleimer sind selten – Abfall oft mitnehmen',
      'Sicht auf die Kreuzung: Starbucks im QFRONT, Café im 3. Stock soll günstiger als Shibuya Sky sein',
      'Vorschlag freier Nachmittag: Shinjuku Gyoen und kostenlose Aussichtsplattform im Rathaus; Abend: Skytree (nur bei klarer Sicht) oder Akihabara'
    ],
    overnight: 'Tokio (Nacht 2 von 3)', map: 'Shibuya Crossing'
  },
  {
    id: 11, date: '2027-05-29', station: 'tokyo', title: 'Asakusa, Ueno & Abschied',
    place: 'Tokio: Asakusa · Ueno', meals: ['F'],
    summary: 'Letzter Tag in Tokio: Senso-ji in Asakusa mit der Souvenirmeile, danach das Nationalmuseum in Ueno. Am Abend Abschiedsdrink im Hotel.',
    highlights: [
      'Senso-ji in Asakusa – ältester Tempel Tokios',
      'Nakamise-dori: Souvenirs, Fächer, Snacks (Vieles ist „Made in China“)',
      'Nationalmuseum Tokio in Ueno – jeder bleibt so lange er mag',
      'Abschiedsdrink im Hotel'
    ],
    tips: [
      'Souvenirs und Mitbringsel heute einkaufen – morgen geht es früh zum Flughafen',
      'Koffer am Abend schon packen'
    ],
    overnight: 'Tokio (Nacht 3 von 3)', map: 'Senso-ji Asakusa'
  },
  {
    id: 12, date: '2027-05-30', station: 'flug', title: 'Rückflug von Tokio',
    place: 'Tokio → Frankfurt', meals: [],
    summary: 'Mit der Metro zum Flughafen und Rückflug nach Deutschland. Ankunft am Abend.',
    highlights: [
      'Transfer per Metro zum Flughafen',
      'Rückflug nach Frankfurt – Ankunft am Abend'
    ],
    tips: [
      'Genug Zeit für Check-in und Sicherheitskontrolle einplanen',
      'Pocket-WiFi und andere Leihgeräte rechtzeitig zurückgeben',
      'Rail&Fly-Gutschein für die Heimfahrt bereithalten'
    ],
    overnight: '–', map: null
  }
];

// Praktische Infos (aus den Reiseinformationen, in eigene Worte gefasst)
export const infoSections = [
  {
    id: 'einreise', emoji: '🛂', color: '#2b5876', title: 'Einreise & Dokumente',
    items: [
      'Gültiger Reisepass erforderlich; Visum für Deutsche bis 90 Tage nicht nötig.',
      'Bei der Einreise werden Gesichtsfoto und Fingerabdrücke erfasst (ab 16 Jahren).',
      'Passzwang: Den Reisepass immer bei sich tragen.',
      'Name im Flugticket muss exakt mit der maschinenlesbaren Zeile im Pass übereinstimmen.',
      'Aktuelle Hinweise: Auswärtiges Amt → Japan → Einreise und Zoll.'
    ]
  },
  {
    id: 'geld', emoji: '💴', color: '#c62828', title: 'Geld & Preise',
    items: [
      'Kurs (EZB-Referenzkurs 04.12.2026): 1 € ≈ 174 ¥, also 100 ¥ ≈ 0,57 €. Faustregel: 1.000 ¥ ≈ 5,75 €; 5.000 ¥ ≈ 28,70 €; 10.000 ¥ ≈ 57,50 €.',
      'Der Kurs schwankt: 2026 lag er laut Datenportalen zwischen ca. 173 und 188 ¥ je €, also rund 8 %. Der Euro ist gegenüber dem Yen zuletzt gefallen, Ausgaben in Japan werden dadurch eher teurer. Zur Reiseplanung 5–10 % Puffer einrechnen; den aktuellen Kurs kurz vor Abreise prüfen.',
      'Währung: Yen (JPY). Beim Abheben am Automaten NICHT in Euro umrechnen lassen (schlechter Kurs).',
      'Karte vor der Reise für Länder außerhalb Europas freischalten lassen.',
      'Richtwerte: Hauptmahlzeit 8–20 €, Nudelsuppe 3–8 €, Kaffee ca. 3 €, alkoholfreie Getränke 2–4 €.',
      'Getränke zu den inkludierten Mahlzeiten selbst zahlen.',
      'Trinkgeld ist in Japan unüblich; dem Scout kann man freiwillig etwas geben.',
      'Bargeld bleibt wichtig: Tempel, kleine Läden und Märkte nehmen oft nur Bargeld.'
    ]
  },
  {
    id: 'verkehr', emoji: '🚄', color: '#1f3a5f', title: 'Unterwegs & Gepäck',
    items: [
      'Es geht ausschließlich mit öffentlichen Verkehrsmitteln: Shinkansen, Bummelzug, Fähre, U-Bahn, Seilbahn.',
      'Es gibt keinen Kofferservice: Gepäck selbst vom Bahnhof zum Hotel ziehen.',
      'Koffergröße: Summe der drei Seiten max. 160 cm (z. B. 70 × 50 × 40 cm). Dazu ein kleiner Rucksack.',
      'Größere Koffer brauchen eine Reservierung (ca. 1000 JPY pro Fahrt und Koffer; der Scout organisiert das).',
      'Die Zugfahrten basieren auf dem Japan Rail Pass – den gibt es vor Ort vom Scout. Bei Verlust kein Ersatz!',
      'Waschen: Waschmaschine ca. 200–300 Yen, Waschmittel 100 Yen, Trockner 100–200 Yen.'
    ]
  },
  {
    id: 'einreise', emoji: '🛂', color: '#7a1f3d', title: 'Einreise, Zoll & Sicherheit',
    items: [
      'Quelle: Auswärtiges Amt, Reise- und Sicherheitshinweise Japan (Stand 06.12.2026). Bestimmungen können sich kurzfristig ändern, rechtsverbindlich sind nur die japanischen Stellen.',
      'Einreise: Deutsche brauchen für Kurzaufenthalte bis 90 Tage kein Visum, ein Reisepass genügt.',
      'Visit Japan Web ist nicht mehr nötig, kann aber die Einreise beschleunigen.',
      'Keinen als verloren oder gestohlen gemeldeten und wiedergefundenen Pass benutzen: Das kann zu stundenlangen Verfahren oder Einreiseverweigerung führen.',
      'Bei der Einreise werden Gesichtsfoto und Fingerabdrücke erfasst.',
      'Passzwang: Den Reisepass in Japan immer mitführen (Kopie reicht nicht). Ohne Ausweis drohen Festhalten und Geldstrafe.',
      'Zoll: Bargeld und Wertpapiere über 1 Mio. JPY bei Ein- und Ausfuhr melden. Verboten sind Waffen, Drogen und Aufputschmittel, Falschgeld, Pornografie und Plagiate.',
      'Keine Wurst- und Fleischwaren mitbringen, sie werden streng kontrolliert. Freigrenzen für Alkohol und Tabak vorab beim japanischen Zoll erfragen.',
      'Medikamente (Quelle: japanisches Gesundheitsministerium über die Botschaft, nicht AA): Verschreibungspflichtiges nur für etwa einen Monat Eigenbedarf, in Originalverpackung, mit kurzem englischem Arztschreiben. Mittel mit Amphetaminen sind verboten. Größere Mengen, Insulin oder Injektoren vorab genehmigen lassen (mind. 14 Tage vor Einreise).',
      'Rückreise: Keine Souvenirs aus Tieren oder Pflanzen kaufen (Artenschutz, Beschlagnahme).',
      'Gesundheit: Keine Pflichtimpfungen. Standardimpfungen (STIKO), besonders Masern, prüfen. Gegen Japanische Enzephalitis rät das AA zu Mückenschutz und Impfung; bei Interesse reisemedizinisch beraten lassen.',
      'Das AA empfiehlt eine Auslandskranken- und Rückholversicherung.',
      'Erdbeben sind häufig. Bei Warnung den Anweisungen von Hotel, Reiseleitung und Behörden folgen. Kostenlose App „Safety tips“ der Tourismusagentur.',
      'Taschendiebstahl in Großstädten möglich. In Ausgehvierteln wie Roppongi, Kabuki-cho, Shibuya und Ikebukuro Betrug und K.-o.-Tropfen: Getränke nie unbeaufsichtigt lassen, keine Kundenfänger, Preise vorab klären.',
      'Krisenvorsorgeliste „Elefand“ des Auswärtigen Amts und die App „Sicher Reisen“ nutzen.'
    ]
  },
  {
    id: 'flughaefen', emoji: '🛫', color: '#2b5876', title: 'Flughäfen in Tokio',
    items: [
      'Tokio hat zwei große Flughäfen: Haneda (HND, ca. 15 km vom Zentrum, viele Inlandsflüge) und Narita (NRT, ca. 60 km entfernt, 60–90 Min. ins Zentrum).',
      'Die Reiseunterlagen nennen den Flughafen nicht. Nach den Flugnummern (durchgeführt von ANA, 787-9, Frankfurt ab 12:10) ist Haneda sehr wahrscheinlich; ANA fliegt Frankfurt–Haneda.',
      'Auch der Inlandsflug nach Hiroshima (ANA) startet normalerweise in Haneda. Dann bleibt das Umsteigen am selben Flughafen, aber meist mit Wechsel vom Terminal 3 (International) zum Inlandsterminal.',
      'Offen: Wird das Gepäck bis Hiroshima durchgecheckt? Bei Marco Polo oder ANA nachfragen. Bei Selbst-Check-in ca. 5 Std. Aufenthalt einplanen.',
      'Rückflug: ANA/Lufthansa ab Haneda, Abflug 09:40 – sehr früher Aufbruch aus dem Hotel.'
    ]
  },
  {
    id: 'unterkunft', emoji: '🛏️', color: '#1b4332', title: 'Unterkünfte',
    items: [
      'Städte: japanische Mittelklassehotels, Zimmer sind meist klein.',
      'Koya-san (2 Nächte): buddhistische Tempelherberge mit Futon auf Tatami, Gemeinschaftsduschen und -toiletten.',
      'Im Kloster kein Föhn; Seife, Zahnbürste und Yukata sind vorhanden. Es kann kühl sein.',
      'Rauchmelder, Sprinkler, Geländerhöhen und Notfallpläne sind teils anders als in Deutschland.',
      'Fast überall ist WLAN kostenlos; auch Pocket-WiFi oder eSIM sind möglich.'
    ]
  },
  {
    id: 'kultur', emoji: '🙏', color: '#b83b78', title: 'Etikette & Kultur',
    items: [
      'Schuhe aus in Wohnräumen, Tempelherbergen und vielen Restaurants – Socken ohne Löcher mitnehmen.',
      'Onsen und öffentliche Bäder: erst gründlich waschen, dann ins Becken. Handtuch nicht ins Wasser.',
      'Tattoos: Kleine abkleben; große führen oft zum Ausschluss aus dem Badebereich.',
      'Leise sein in Bahnen, nicht telefonieren, nicht im Gehen essen.',
      'Allergien, vegetarisch/vegan: spätestens 5 Wochen vor Reisebeginn melden. „Kein Fisch“ oder „glutenfrei“ ist in Japan kaum umsetzbar (Dashi, Sojasoße).'
    ]
  },
  {
    id: 'klima', emoji: '🌦️', color: '#d4a24c', title: 'Klima & Kleidung (Mai)',
    items: [
      'Richtwerte Mai: mild bis warm, meist 15–25 °C. Wetter wechselhaft.',
      'Koya-san liegt in den Bergen und ist spürbar kühler → Fleece mitnehmen.',
      'Regenjacke oder kleiner Schirm einpacken; die Regenzeit beginnt meist erst im Juni.',
      'Zwiebelprinzip: Schichten statt dicker Jacke. Bequeme, eingelaufene Schuhe.'
    ]
  },
  {
    id: 'technik', emoji: '🔌', color: '#7b4397', title: 'Strom, Handy & Zeit',
    items: [
      'Steckdosen: Typ A/B (zwei flache Stifte), 100 V. Reiseadapter mitnehmen; Ladegeräte sind meist 100–240 V tauglich (Typenschild prüfen).',
      'Zeitunterschied: Japan ist im Sommer 7 Stunden vor Deutschland (12 Uhr Frankfurt = 19 Uhr Tokio).',
      'Telefon: Vorwahl nach Deutschland 0049. Roaming ist oft teuer – eSIM oder Pocket-WiFi prüfen.'
    ]
  },
  {
    id: 'notfall', emoji: '🚑', color: '#c62828', title: 'Notfall & Gesundheit',
    items: [
      'Polizei: 110 · Feuerwehr/Rettungsdienst: 119 (Japan).',
      'Marco Polo Servicetelefon (Mo–Fr 9–18 Uhr, Sa 9–14 Uhr): 00800-62 72 67 65.',
      'Die 24-Stunden-Notfallnummer und Versicherungsdaten stehen im privaten Reise-PDF.',
      'Das Gesundheitswesen in Japan ist sehr gut. Reise-Krankenversicherung und Krankenrücktransport separat prüfen.'
    ]
  }
];

// Checklisten – zum Kopieren in Apple Notizen
export const checklists = [
  {
    id: 'vorher', title: 'Vor der Reise', emoji: '📋', color: '#2b5876',
    items: [
      { t: 'Reisepässe prüfen (gültig, Name = Ticket)', done: true },
      'Allergien/Kostwünsche melden (bis ca. 14.04.2027)',
      'Restzahlung überweisen (spätestens bis 05.05.2027)',
      'Auslandskranken- und Rückholversicherung abschließen (keine gebucht, vom AA empfohlen)',
      'In Krisenvorsorgeliste „Elefand“ des Auswärtigen Amts eintragen',
      'Optional: Visit Japan Web ausfüllen (beschleunigt Einreise)',
      'Medikamente prüfen: Originalverpackung, englisches Arztschreiben, nichts mit Amphetaminen',
      'Kreditkarte/Girokarte für Ausland freischalten',
      'Yen-Bargeld oder Abhebung planen',
      'eSIM oder Pocket-WiFi organisieren',
      'Reiseadapter Typ A besorgen',
      'Rail&Fly-Gutschein einlösen',
      'Online-Check-in Flug',
      'Reiseunterlagen (PDF) offline aufs iPhone laden',
      'PWA auf Home-Bildschirm installieren und offline testen',
      'Naoshima: beim Scout/Marco Polo klären, ob Chichu-Tickets reserviert sind (Online-Ticket mit fester Uhrzeit)',
      'Fährzeiten Uno–Miyanoura kurz vor der Reise prüfen (Shikoku Kisen)',
      'Koffer messen (max. 160 cm Summe)',
      'Wohnung/Post organisieren'
    ]
  },
  {
    id: 'packen', title: 'Packliste', emoji: '🧳', color: '#b83b78',
    items: [
      'Reisepass + Foto/Kopie',
      'Bordkarten, Versicherungsnachweis',
      'Smartphone, Ladekabel, Powerbank',
      'Reiseadapter Typ A',
      'Kopfhörer',
      'Bequeme, eingelaufene Schuhe (leicht an-/auszuziehen)',
      'Socken ohne Löcher (mehrere Paare)',
      'Fleece/warme Schicht (Koya-san)',
      'Regenjacke oder kleiner Schirm',
      'Leichte Kleidung im Zwiebelprinzip',
      'Kleines Handtuch/Taschentuch (öffentliche WCs oft ohne Handtücher)',
      'Sonnencreme, Sonnenbrille, Kappe',
      'Persönliche Medikamente + Reiseapotheke',
      'Kleiner Rucksack für Tagesausflüge',
      'Kleine Plastiktüten (Müll, nasse Sachen)',
      'Gastgeschenke (optional)'
    ]
  },
  {
    id: 'ausgaben', title: 'Ausgaben-Vorlage', emoji: '💳', color: '#c62828',
    items: [
      'Datum | Ort | Betrag (JPY) | Zweck',
      '20.05. | Hiroshima | ¥ | ',
      '21.05. | Miyajima | ¥ | ',
      '22.05. | Naoshima | ¥ | ',
      '… (jede Zeile = ein Posten)'
    ]
  }
];

// Offene Punkte für spätere Recherche
export const todos = [
  'Hotelnamen und Adressen (kommen mit den Reiseunterlagen ca. 14 Tage vor Reise)',
  'Treffpunkt/Zeit am Flughafen Hiroshima',
  'Fotos der Stationen (mit Quellenangabe/Lizenz)',
  'Offline-Karten je Station'
];
