// Fest im Marco-Polo-Programm vorgesehene Stationen, ausführlicher beschrieben (eigene Worte, Allgemeinwissen).
// "wiki" verweist optional auf einen Schlüssel in wiki.json (Bild + Quelle). Öffnungszeiten/Preise vor Ort prüfen.
export const sights = {
  hiroshima: [
    { key: 'dome', wiki: 'dome', title: 'Atombombenkuppel (Genbaku Dome)', when: 'Tag 3 · Friedenspark',
      text: 'Die Ruine der ehemaligen Industrie- und Handelskammer stand beim Atombombenabwurf am 6. August 1945 fast direkt unter dem Explosionspunkt. Das Gerippe aus Stahl und Mauerwerk blieb stehen und wurde bewusst unverändert erhalten. Heute ist es das Mahnmal der Stadt und UNESCO-Welterbe. Der Blick lohnt sich vom gegenüberliegenden Flussufer, besonders am Abend.',
      facts: ['Eintritt frei, jederzeit von außen zu sehen', 'Ca. 20–30 Minuten einplanen'] },
    { key: 'peacemuseum', wiki: 'peacemuseum', title: 'Friedensmuseum', when: 'Tag 3 · Friedenspark',
      text: 'Das Museum dokumentiert den Abwurf der Bombe und seine Folgen anhand von Alltagsgegenständen, Fotos und Berichten Überlebender. Der Besuch ist emotional fordernd. Planen Sie genug Zeit ein und gehen Sie ohne Zeitdruck durch die Ausstellung. Audioguides gibt es meist in mehreren Sprachen.',
      facts: ['Ca. 1,5–2 Stunden einplanen', 'Eintritt gering (wenige hundert Yen), Öffnungszeiten vor Ort prüfen'] },
    { key: 'peacepark', wiki: 'peacepark', title: 'Friedenspark', when: 'Tag 3 · Spaziergang',
      text: 'Der weitläufige Park liegt an der Stelle des früheren Stadtzentrums. Dazu gehören das Denkmal für die Opfer mit der ewigen Flamme, die Friedensglocke und das Kinder-Friedensdenkmal, an dem Schulklassen aus aller Welt Papierkraniche ablegen. Ein ruhiger Ort für einen Spaziergang zwischen Kuppel und Museum.',
      facts: ['Freier Zugang', 'Ca. 30–45 Minuten'] }
  ],
  miyajima: [
    { key: 'shrine', wiki: 'miyajima', title: 'Itsukushima-Schrein', when: 'Tag 3 · Hauptziel der Insel',
      text: 'Der Schrein steht auf Stelzen im Meer. Bei Flut scheint das große rote Tor im Wasser zu schweben, bei Ebbe kann man bis zum Tor laufen. Die Gebäude sind durch überdachte Stege verbunden. Der Schrein gehört zum UNESCO-Welterbe. Die Gezeiten am 21. Mai 2027 bitte vorab prüfen, damit Sie den Besuch auf die Flut legen können.',
      facts: ['Eintritt ca. ¥300 (bitte prüfen)', 'Ca. 1 Stunde einplanen'] },
    { key: 'daishoin', title: 'Daishō-in-Tempel', when: 'Tag 3 · Geheimtipp aus dem Programm',
      text: 'Ein weitläufiger Tempel am Fuß des Berges Misen, deutlich ruhiger als der Schrein. Im Programm genannt sind das Schlagen des Gongs und das Drehen der Gebetsrollen. Wegen der vielen kleinen Figuren und Treppen lohnt es sich, langsam zu gehen.',
      facts: ['Meist frei zugänglich', 'Ca. 45 Minuten'] },
    { key: 'misen', title: 'Mt. Misen (optional)', when: 'Tag 3 · Seilbahn',
      text: 'Der heilige Berg der Insel mit Blick über das Seto-Binnenmeer. Die Seilbahn fährt in zwei Etappen, vom Gipfelbahnhof sind es noch etwa 20–30 Minuten zu Fuß. Bei schlechter Sicht oder wenig Zeit lässt sich der Ausflug streichen.',
      facts: ['Seilbahn ca. 20 Minuten', 'Zu Fuß hoch ca. 90 Minuten', 'Insgesamt 2–3 Stunden'] }
  ],
  okayama: [
    { key: 'naoshima', wiki: 'naoshima', title: 'Naoshima', when: 'Tag 4 · Kunstinsel',
      text: 'Die Insel ist bekannt für moderne Kunst in ruhiger Landschaft, etwa das Benesse House, das Chichu Art Museum und die gelb gepunktete Kürbisskulptur am Wasser. Das Programm sieht einen gemeinsamen Spaziergang vor, danach frei: Museen oder Sandstrand.',
      facts: ['Fähre Uno–Miyanoura ca. 15–20 Minuten, ¥370, keine Reservierung', 'Chichu: Online-Ticket mit fester Uhrzeit nötig; montags geschlossen (Inseltag ist Samstag)'] },
    { key: 'himeji', wiki: 'himeji', title: 'Burg Himeji', when: 'Tag 5 · früh am Morgen',
      text: 'Die „Burg des Weißen Reihers“ ist Japans besterhaltene Burg und UNESCO-Welterbe. Die Anlage ist ein Labyrinth aus Wegen, Toren und steilen Holztreppen. Gute Schuhe ohne Absätze und Zeit für die Treppen sind sinnvoll.',
      facts: ['Ca. 2,5–3 Stunden mit Garten', 'Kein Aufzug, steile Treppen'] }
  ],
  koya: [
    { key: 'okunoin', title: 'Okunoin-Friedhof', when: 'Tag 6 · mit dem Scout',
      text: 'Der größte Friedhof Japans führt über etwa zwei Kilometer durch einen alten Zedernwald zum Mausoleum des Mönchs Kūkai (Kōbō Daishi), dem Gründer von Kōya-san. Tausende Steine, Moos und Laternen schaffen eine besondere Atmosphäre. Fotografieren ist am Mausoleum selbst nicht erlaubt.',
      facts: ['Ca. 1,5–2 Stunden', 'Weg ist größtenteils eben, aber uneben gepflastert'] },
    { key: 'garan', title: 'Danjō Garan', when: 'Tag 6 · mit dem Scout',
      text: 'Der Tempelkomplex ist das Zentrum der Anlage mit dem auffälligen roten Konpon Daitō (großer Turm). Er bildet mit Okunoin die zwei wichtigsten Stationen von Kōya-san.',
      facts: ['Ca. 1 Stunde', 'Einzelne Hallen kosten Eintritt'] }
  ],
  kyoto: [
    { key: 'kinkakuji', wiki: 'kinkakuji', title: 'Goldener Pavillon (Kinkaku-ji)', when: 'Tag 8 · UNESCO-Welterbe',
      text: 'Der Zen-Tempel mit dem goldbelegten Pavillon spiegelt sich in einem Teich. Man kann ihn nur von außen betrachten, der Rundweg führt durch den Garten. Wegen des Andrangs ist der Besuch am Vormittag ratsam.',
      facts: ['Ca. 45–60 Minuten', 'Eintritt ca. ¥500 (prüfen)'] },
    { key: 'nishiki', title: 'Nishiki-Markt', when: 'Tag 8 · Bummeln und Probieren',
      text: 'Eine überdachte Gasse mit über hundert Ständen für Fisch, Eingelegtes, Tofu, Süßes und Sake. Ein guter Ort für einen Imbiss. Im Gedränge bitte nicht im Gehen essen, viele Stände bitten darum, am Stand zu bleiben.',
      facts: ['Ca. 1 Stunde', 'Viele Stände schließen am frühen Abend'] },
    { key: 'fushimi', wiki: 'fushimi', title: 'Fushimi-Inari-Schrein', when: 'Tag 8 · Torii-Wege',
      text: 'Tausende rote Torii-Tore säumen den Weg den Berg hinauf. Man muss nicht ganz hinauf; auch die ersten Abschnitte sind sehr eindrucksvoll. Am ruhigsten ist es früh oder spät am Tag.',
      facts: ['Frei zugänglich', 'Ca. 1–2 Stunden, je nach Aufstieg'] },
    { key: 'gion', wiki: 'gion', title: 'Gion (optional)', when: 'Tag 7 · Abend',
      text: 'Das traditionelle Vergnügungsviertel mit Holzhäusern und Teehäusern. Mit etwas Glück sieht man Maiko oder Geiko auf dem Weg zu Terminen. Bitte nicht nachlaufen oder fotografieren in Privatgassen.',
      facts: ['Abendspaziergang ca. 1 Stunde'] }
  ],
  tokyo: [
    { key: 'meiji', wiki: 'meiji', title: 'Meiji-Schrein', when: 'Tag 9 · Stadtrundgang',
      text: 'Der Schrein liegt in einem großen Waldgebiet mitten in Tokio und ist dem Kaiser Meiji und seiner Gemahlin gewidmet. Der Weg durch die hohen Tore ist ein ruhiger Gegenpol zur Stadt. Mit etwas Glück sieht man eine Hochzeitsprozession.',
      facts: ['Eintritt frei', 'Ca. 1 Stunde'] },
    { key: 'takeshita', title: 'Takeshita-dōri (Harajuku)', when: 'Tag 9',
      text: 'Die enge Einkaufsstraße ist das Zentrum der Jugendmode, Crêpes und Süßigkeiten. Sehr voll, vor allem am Wochenende.',
      facts: ['Ca. 30–45 Minuten'] },
    { key: 'shibuya', wiki: 'shibuya', title: 'Shibuya Crossing', when: 'Tag 9',
      text: 'Bei jeder Grünphase überqueren mehrere tausend Menschen die Kreuzung in alle Richtungen. Von den Aussichtspunkten und Cafés ringsum sieht man das Treiben von oben.',
      facts: ['Ca. 30 Minuten'] },
    { key: 'sensoji', wiki: 'sensoji', title: 'Sensō-ji (Asakusa)', when: 'Tag 10',
      text: 'Tokios ältester Tempel mit dem großen roten Kaminarimon-Tor und der Einkaufsstraße Nakamise-dōri. Der Besuch am frühen Morgen oder späten Nachmittag ist deutlich ruhiger.',
      facts: ['Gelände frei zugänglich', 'Ca. 1,5 Stunden'] },
    { key: 'tnm', title: 'Tokyo-Nationalmuseum (Ueno)', when: 'Tag 10',
      text: 'Das größte Museum Japans zeigt Schwerter, Kimono, Keramik, Malerei und Buddhastatuen. Wer wenig Zeit hat, konzentriert sich auf die Haupthalle.',
      facts: ['Ca. 1,5–2 Stunden', 'Montags meist geschlossen (Tag 10 ist Freitag)'] },
    { key: 'daibutsu', wiki: 'daibutsu', title: 'Großer Buddha von Kamakura', when: 'Tag 11 · Ausflug',
      text: 'Die rund 13 Meter hohe Bronzefigur sitzt im Freien und stammt aus dem 13. Jahrhundert. Gegen kleinen Eintritt kann man ins Innere schauen.',
      facts: ['Ca. 30–45 Minuten vor Ort'] }
  ]
};
