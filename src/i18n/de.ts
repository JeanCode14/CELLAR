import type { Messages } from "./fr";

const de: Messages = {
  meta: {
    "/": "CYTOVEX — Science, engineered digitally.",
    "/solutions": "Unsere Lösungen — CYTOVEX",
    "/cellar": "CELLAR — Kryokonservierung und Zelllinien | CYTOVEX",
    "/reactalis": "RÉACTALIS — Reagenzien und Verbrauchsmaterial | CYTOVEX",
    "/anovalis": "ANOVALIS — Statistik für die Biologie | CYTOVEX",
    "/vision": "Unsere Vision — CYTOVEX",
    "/support": "Support — CYTOVEX",
    "/contact": "Kontakt — CYTOVEX",
    "/mentions-legales": "Impressum — CYTOVEX",
    "/confidentialite": "Datenschutzerklärung — CYTOVEX",
    description: "CYTOVEX entwickelt Software für die Lebenswissenschaften. Produkte: CELLAR, RÉACTALIS, ANOVALIS und PROTOCALIS.",
    "/protocalis": "PROTOCALIS — Versuchsschemata und Protokolle | CYTOVEX",
  },
  nav: {
    home: "Startseite",
    solutions: "Unsere Lösungen",
    vision: "Unsere Vision",
    support: "Support",
    contact: "Kontakt",
    contactCta: "Kontakt aufnehmen",
    homeLabel: "CYTOVEX, Startseite",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    mainNav: "Hauptnavigation",
    mobileNav: "Mobile Navigation",
    language: "Sprache der Website",
    themeDark: "Dunklen Modus aktivieren",
    themeLight: "Hellen Modus aktivieren",
  },
  status: {
    test: "In der Testphase",
    disponible: "Verfügbar",
    preparation: "In Vorbereitung",
    prototype: "Funktionierender Prototyp",
    conception: "In Konzeption",
  },
  apps: {
    cellar: {
      domain: "Kryokonservierung und Zelllinien",
      description:
        "Das Register für Flüssigstickstofftanks und Gefrierschränke: jede Zelle, jede Probe und jedes Reagenz auf die Position genau lokalisiert, mit vollständiger Historie.",
      points: ["Stickstofftanks und Gefriergeräte bis auf die Position abgebildet", "Vollständige Historie jeder Probe", "Eine einzige Datei, die Daten auf dem Laborserver"],
      now: "Wird unter realen Bedingungen in einem Forschungslabor getestet.",
      next: "Eine erste Version für weitere Labore.",
    },
    reactalis: {
      domain: "Reagenzien und Verbrauchsmaterial",
      description: "Die Reagenzien und Verbrauchsmaterialien des Labors: Chargen, Verfallsdaten, Zonen, Bestellungen und Inventuren, mit Warnung, bevor etwas ausgeht.",
      points: [
      "Chargen, Verfallsdaten und Zonen L0, L1, L2…",
      "Barcodes, QR-Etiketten und geführte Inventur",
      "Bestellungen und Nachschub nach tatsächlichem Verbrauch"
    ],
      now: "Ein vollständiger Prototyp läuft auf Französisch und Englisch, von der Bestellung bis zur Statistik.",
      next: "Tests im Labor.",
    },
    anovalis: {
      domain: "Statistik für die Biologie",
      description: "Den richtigen Test wählen, seine Voraussetzungen prüfen und Abbildung, Legende, Methodenteil und Bericht vorbereiten.",
      points: [
      "Der passende Test für Ihre Daten, erklärt",
      "ANOVA, Regressionen, Überleben, Dosis-Wirkung, ROC-Kurven",
      "Abbildungstafeln, Word-Bericht und Excel-Ergebnisse"
    ],
      now: "Ein vollständiger Prototyp läuft auf Französisch und Englisch. Seine Berechnungen werden mit SciPy und statsmodels abgeglichen.",
      next: "Tests im Labor.",
    },
    equip: {
      domain: "Geräte und Wartung",
      description: "Die Laborgeräte erfassen, Wartungen planen und ihre Historie aufbewahren.",
      points: ["Seriennummer, Marke und Modell jedes Geräts", "Geplante Wartungen und Qualitätskontrollen", "Historie und Einhaltung von Normen"],
      now: "Der Bedarf ist erfasst.",
      next: "Das Lastenheft schreiben.",
    },
    data: {
      domain: "Wissenschaftliche Daten",
      description: "Die im Labor erzeugten Daten zusammenführen, verfolgen und nutzbar machen.",
      points: ["Daten über einen einfachen Code mit den Proben verknüpft", "Geschützter Zugang und Rechte pro Person", "Rechtlicher Rahmen von Anfang an geprüft"],
      now: "Der Bedarf ist erkannt, der rechtliche Rahmen wird geprüft.",
      next: "Die Vorschriften vor jeder Konzeption klären.",
    },
    protocalis: {
      "domain": "Schemata und Protokolle",
      "description": "Ein Experiment Schritt für Schritt beschreiben: Das Schema zeichnet sich, das Protokoll schreibt sich und der Labortisch wird vorbereitet.",
      "points": [
        "Schema und Protokoll aus denselben Schritten",
        "Zellkultur, Tierversuch, Molekularbiologie und mehr",
        "Mehr als 1.200 freie wissenschaftliche Zeichnungen"
      ],
      "now": "Ein vollständiger Prototyp läuft auf Französisch und Englisch, von der Versuchsidee bis zum Word-Export.",
      "next": "Tests im Labor."
    },
  },
  progress: {
    "title": "Wo unsere Software steht.",
    "lead": "Jedes Programm entwickelt sich in seinem eigenen Tempo, von der Idee bis zur Veröffentlichung. Hier der aktuelle Stand der Suite.",
    "stages": [
      "Idee",
      "Konzeption",
      "Prototyp",
      "Tests im Labor",
      "Verfügbar"
    ],
    "caption": "Fortschritt jeder CYTOVEX-Software, von der Idee bis zur Veröffentlichung",
    "stage": "Phase",
    "now": "Heute",
    "next": "Nächster Schritt",
    "notify": "Auf dem Laufenden bleiben",
    "seeAll": "Alle Programme ansehen"
  },
  network: {
    title: "CYTOVEX im Zentrum, verbunden mit seiner Software: CELLAR, RÉACTALIS, ANOVALIS und PROTOCALIS, dann EQUIP und DATA in Vorbereitung.",
    discover: "Entdecken",
  },
  marquee: [
    "Zelllinien",
    "Flüssigstickstoff −196 °C",
    "Gefrierschränke −80 °C",
    "Biologische Proben",
    "Reagenzien",
    "Bestände und Verbrauchsmaterial",
    "Geräte",
    "Wissenschaftliche Daten",
    "Rückverfolgbarkeit",
    "Statistik",
    "Protokolle",
  ],
  footer: {
    tagline: "Softwarehersteller für die Life Sciences.",
    solutions: "Lösungen",
    company: "Unternehmen",
    help: "Hilfe",
    faq: "Häufige Fragen",
    rights: "Alle Rechte vorbehalten.",
    legal: "Impressum",
    privacy: "Datenschutz",
  },
  notFound: {
    kicker: "Fehler 404",
    title: "Diese Seite existiert nicht.",
    text: "Sie wurde möglicherweise verschoben. Kehren Sie zur Startseite zurück, um fortzufahren.",
    back: "Zur Startseite",
  },
  home: {
    title1: "Digitale Lösungen, entwickelt für ",
    titleAccent: "Labore",
    title2: ".",
    lead: "CYTOVEX entwickelt Software für die Lebenswissenschaften: moderne, zuverlässige Werkzeuge, um Proben und Bestände zu verwalten, Versuche vorzubereiten und Ergebnisse auszuwerten.",
    ctaRange: "Die CYTOVEX-Produktreihe entdecken",
    ctaContact: "Kontakt aufnehmen",
    aboutTitle: "Technologie im Dienst der Forschung.",
    about1:
      "In vielen Laboren werden Proben, Bestände und Geräte noch mit Laborbüchern und Tabellen verwaltet. Informationen gehen verloren, die Rückverfolgbarkeit hängt vom Gedächtnis des Teams ab.",
    about2:
      "CYTOVEX entwickelt Werkzeuge, die diese Aufgaben vereinfachen, die Rückverfolgbarkeit stärken und Forschenden, Technikern und Laborleitungen die Arbeit erleichtern.",
    rangeTitle: "Eine Produktreihe, die Software für Software wächst.",
    rangeAll: "Alle Lösungen ansehen",
    seeCellar: "CELLAR ansehen",
    valuesTitle: "Was unsere Software leitet.",
    values: [
      { name: "Wissenschaftliche Sorgfalt", text: "Werkzeuge, die auf der tatsächlichen Arbeit am Labortisch beruhen." },
      { name: "Zuverlässigkeit", text: "Jede erfasste Angabe bleibt korrekt, datiert und auffindbar." },
      { name: "Einfachheit", text: "Eine Oberfläche, die man ohne tagelange Schulung versteht." },
      { name: "Innovation", text: "Digital dort, wo es Zeit spart, und nirgendwo sonst." },
      { name: "Sicherheit", text: "Rechte pro Benutzer und eine Historie jeder Aktion." },
    ],
    ctaTitle: "CELLAR wird unter realen Bedingungen getestet.",
    ctaText: "Möchten Sie es in Ihrem Labor ausprobieren? Sprechen wir darüber.",
  },
  solutions: {
    kicker: "Unsere Lösungen",
    title: "Unsere gesamte Software und ihr aktueller Stand.",
    lead: "CYTOVEX ist die Dachmarke. Jedes Programm erfüllt einen Bedarf des Labors, teilt dieselbe Bedienung und entwickelt sich in seinem eigenen Tempo.",
    discover: "Entdecken",
    workingNames: "EQUIP und DATA sind Arbeitstitel und können sich noch ändern.",
    commonTitle: "Eine gemeinsame Basis für jede Software.",
    common: [
      { title: "Gemeinsame Navigation", text: "Wer CELLAR bedienen kann, findet sich auch in den nächsten Produkten zurecht." },
      { title: "Einheitliche Rechte", text: "Gemeinsame Anmeldung und Rechteverwaltung, wenn die Anwendungen zusammenarbeiten." },
      { title: "Eine Farbe pro Software", text: "Jede Software hat ihr eigenes Symbol und ihre eigene Farbe, in derselben Bildsprache." },
      { title: "Heller und dunkler Modus", text: "Jede Oberfläche gibt es im hellen und im dunklen Modus." },
    ],
  },
  cellar: {
    kicker: "Die erste Software von CYTOVEX",
    title1: "Jede eingefrorene Probe, ",
    titleAccent: "gefunden",
    title2: " in Sekunden.",
    lead: "CELLAR (Cell Entry, Location, Archive Register) ist das digitale Register Ihrer Flüssigstickstofftanks und Gefrierschränke: Zellen, Proben und Reagenzien auf die Position genau lokalisiert.",
    seeApp: "Die Anwendung ansehen",
    logoAlt: "CELLAR-Logo: ein rundes C, wie ein Tank von oben, um eine Schneeflocke mit einer Zelle in der Mitte",
    liquidNitrogen: "Flüssigstickstoff",
    freezer: "Gefrierschrank",
    actionTitle: "CELLAR in Aktion.",
    actionLead: "Sechs Momente aus dem Laboralltag, gefilmt in der Anwendung.",
    problemTitle: "Kryokonservierung verdient mehr als ein Laborbuch.",
    problemLead: "In vielen Laboren hängt das Wiederfinden einer eingefrorenen Probe noch vom Gedächtnis des Teams ab.",
    problems: [
      { title: "Laborbücher, die verloren gehen", text: "Papierinventare, von der Kälte verwischte Etiketten, nie aktuelle Tabellen." },
      { title: "Röhrchen, die unauffindbar sind", text: "Mehrere Boxen durchsuchen für ein einziges Kryoröhrchen, manchmal vergeblich." },
      { title: "Kälte, die entweicht", text: "Jede Minute bei offenem Deckel gefährdet die Proben und den Anwender." },
    ],
    levelsTitle: "Vom Lagergerät bis zum Röhrchen, in fünf Ebenen.",
    levelsLead: "CELLAR bildet die physische Organisation Ihrer Geräte originalgetreu ab.",
    levels: [
      { title: "Lagerung", text: "Stickstofftank, Gefrierschrank −80 °C oder −20 °C" },
      { title: "Rack", text: "Die Ebenen und Canister jedes Geräts" },
      { title: "Box", text: "Nummerierte Boxen 5×5, 9×9 oder 10×10" },
      { title: "Position", text: "Der genaue Platz des Röhrchens" },
      { title: "Probe", text: "Inhalt, Passage, Datum, Verantwortliche Person" },
    ],
    demoTitle: "Schluss mit der Suche nach Röhrchen bei −196 °C.",
    demoLead:
      "Weniger Zeit bei offenem Deckel, weniger Risiko für Ihre Proben. So sieht eine Box eines Stickstofftanks in CELLAR im dunklen Modus aus: Klicken Sie auf eine Ampulle.",
    featuresTitle: "Von Laboren für Labore entwickelt.",
    features: [
      { title: "Lokalisierung auf die Position genau", text: "Lagergerät, Rack, Box und Platz: der genaue Standort jedes Röhrchens." },
      { title: "Alle Kühlgeräte vereint", text: "Stickstofftanks und Gefrierschränke in einem Register, organisiert wie in der Realität." },
      { title: "Lückenlose Rückverfolgbarkeit", text: "Einlagerungen, Entnahmen und Auftauvorgänge bleiben archiviert." },
      { title: "Sofortige Suche", text: "Eine Zelllinie, ein Reagenz, ein Datum: Das Ergebnis erscheint mit seinem Standort." },
      { title: "Besser geschützte Proben", text: "Wer weiß, wo er suchen muss, bevor er öffnet, setzt die Proben weniger der Erwärmung aus." },
      { title: "Für den Labortisch gemacht", text: "Der Name jeder Ampulle steht in ihrem Feld, freie Plätze werden vorgeschlagen und bei der Eingabe ist nur der Name Pflicht." },
    ],
    compareCaption: "Vergleich zwischen Laborbuch oder Tabelle und CELLAR",
    compareNeed: "Was das Labor braucht",
    comparePaper: "Laborbuch oder Tabelle",
    compareRows: [
      "Genauer Standort jedes Röhrchens",
      "Suche in Sekunden",
      "Historie der Einlagerungen und Entnahmen",
      "Visuelle Ansicht der Boxen",
      "Vom Team gemeinsam genutztes Register",
    ],
    yes: "Ja",
    no: "Nein",
    loaderTitle: "Der Startbildschirm von CELLAR.",
    loaderLead: "Während die Anwendung Ihre Tanks liest und Ihre Racks lädt, zeichnet sich der Tank, die Schneeflocke wächst aus ihrem Kern, dann erscheint der Name.",
    loaderHint: "Mit „Erneut abspielen“ sehen Sie die Animation noch einmal.",
    loaderFrame: "Animierter Startbildschirm von CELLAR",
    roadmapTitle: "Wo CELLAR heute steht.",
    roadmapLead: "Die Anwendung wird vor der Markteinführung unter realen Bedingungen getestet.",
    roadmapCta: "An den Tests teilnehmen",
    roadmap: ["Konzeption", "Entwicklung", "Testphase im Labor", "Markteinführung"],
    roadmapState: { done: "Abgeschlossen", current: "Laufend", next: "Geplant" },
  },
  reactalis: {
    "kicker": "Die CYTOVEX-Software für Laborbestände",
    "title1": "Jedes Reagenz ",
    "titleAccent": "nachverfolgt",
    "title2": " – vom Wareneingang bis zum letzten Tropfen.",
    "lead": "RÉACTALIS verwaltet die Reagenzien und Verbrauchsmaterialien des Labors: Produkte, Chargen, Verfallsdaten, Lagerzonen und Bewegungen, mit einer Warnung, bevor etwas ausgeht.",
    "seeDemo": "Zur Demonstration",
    "symbolAlt": "RÉACTALIS-Symbol: ein Erlenmeyerkolben, umgeben von einer Umlaufbahn",
    "chipExpiry": "Verfall bald",
    "chipZone": "Laborzone",
    "problemTitle": "Ein leeres Regal sollte nie eine Überraschung sein.",
    "problemLead": "Zu spät bestellt, abgelaufene Chargen hinten im Kühlschrank: Bestände werden oft in einer Tabelle geführt, die niemand aktuell hält.",
    "problems": [
      {
        "title": "Unerwartete Engpässe",
        "text": "Die letzte Flasche Medium geht am Freitagabend weg, und der Versuch am Montag fällt aus."
      },
      {
        "title": "Vergessene Chargen",
        "text": "Ein abgelaufenes Reagenz liegt hinten im Kühlschrank, während schon eine neue Charge geöffnet ist."
      },
      {
        "title": "Unauffindbare Bestände",
        "text": "Niemand weiß, in welcher Zone und auf welchem Regal der Karton steht."
      }
    ],
    "flowTitle": "Vom Wareneingang bis zur Entnahme, in fünf Schritten.",
    "flowLead": "RÉACTALIS folgt dem tatsächlichen Weg eines Produkts durch das Labor.",
    "flow": [
      {
        "title": "Produkt",
        "text": "Interne Referenz, Lieferant, Einheit und Warnschwelle"
      },
      {
        "title": "Charge",
        "text": "Chargennummer, gelieferte Menge und Verfallsdatum"
      },
      {
        "title": "Zone",
        "text": "Zonen L0, L1, L2… und genauer Lagerort"
      },
      {
        "title": "Bewegung",
        "text": "Eingang, Entnahme, Inventur oder Umlagerung, unter Ihrem Namen"
      },
      {
        "title": "Warnung",
        "text": "Niedriger Bestand und nahe Verfallsdaten im Dashboard"
      }
    ],
    "demoTitle": "Was zuerst verfällt, geht zuerst raus.",
    "demoLead": "Hier ein Ausschnitt aus dem Dashboard, mit Beispieldaten. Buchen Sie eine Entnahme: RÉACTALIS nimmt immer die Charge, die zuerst verfällt, und warnt, sobald der Bestand unter die Schwelle fällt.",
    "demo": {
      "caption": "RÉACTALIS-Demonstration mit Beispieldaten",
      "kpis": [
        "Produkte",
        "Chargen auf Lager",
        "zu bestellen",
        "Verfall in 30 Tagen"
      ],
      "product": "Produkt",
      "lot": "Zuerst verwendete Charge",
      "expiry": "Verfall",
      "stock": "Bestand",
      "zone": "Zone",
      "out": "Entnahme",
      "reset": "Zurücksetzen",
      "inStock": "Auf Lager",
      "toOrder": "Bestellen",
      "outOfStock": "Ausverkauft",
      "inDays": "in {n} T.",
      "noExpiry": "Kein Verfall",
      "threshold": "Schwelle {n}",
      "hint": "Klicken Sie auf „Entnahme“, um eine Einheit zu verbrauchen.",
      "logged": "Entnahme gebucht: 1 {unit} {product}, Charge {lot}.",
      "units": [
        "Flasche",
        "Flasche",
        "Flasche",
        "Packung"
      ],
      "products": [
        "Trypsin-EDTA 0,25 %",
        "DMEM-Medium 4,5 g/L",
        "Fötales Kälberserum",
        "200-µL-Filterspitzen"
      ]
    },
    "featuresTitle": "Für die Laborbank gemacht, nicht für die Buchhaltung.",
    "features": [
      {
        "title": "First expired, first out",
        "text": "Bei jeder Entnahme wird die Charge mit dem frühesten Verfallsdatum zuerst vorgeschlagen."
      },
      {
        "title": "Warnung bei niedrigem Bestand",
        "text": "Eine Schwelle pro Produkt: RÉACTALIS zeigt, was bestellt werden muss."
      },
      {
        "title": "Verfallsdaten im Blick",
        "text": "Chargen kurz vor dem Verfall erscheinen, bevor es zu spät ist."
      },
      {
        "title": "Gemeinsame Zonen",
        "text": "Die Zonencodes L0, L1, L2… gelten für alle CYTOVEX-Programme."
      },
      {
        "title": "Vollständige Historie",
        "text": "Jeder Eingang, jede Entnahme und jede Inventurkorrektur ist datiert und namentlich erfasst."
      },
      {
        "title": "Nichts zu installieren",
        "text": "Eine einzige Datei, die Daten in einem gemeinsamen Laborordner und eine Sicherung pro Tag."
      },
    {
      "title": "Barcodes und QR-Etiketten",
      "text": "Ein Scan erkennt Produkt, Charge und Verfallsdatum, beim Eingang wie bei der Entnahme."
    },
    {
      "title": "Bestellungen und Nachschub",
      "text": "Die Bestellmenge wird aus Ihrem Verbrauch berechnet, danach wird die Anfrage freigegeben und verfolgt."
    },
    {
      "title": "Chemikaliensicherheit",
      "text": "Piktogramme, Sicherheitsdatenblätter, CMR-Stoffe und unverträgliche Lagerung werden angezeigt."
    }
    ],
    "compareCaption": "Vergleich zwischen einer Tabelle und RÉACTALIS",
    "compareNeed": "Was das Labor braucht",
    "compareOld": "Tabelle",
    "compareRows": [
      "Warnung vor dem Engpass",
      "Chargen und Verfallsdaten im Blick",
      "Welche Charge zuerst",
      "Datierte Historie der Bewegungen",
      "Bestand für das ganze Team"
    ],
    "loaderTitle": "Der Startbildschirm von RÉACTALIS.",
    "loaderLead": "Während die Anwendung den Katalog liest und die Warnungen berechnet, füllt sich der Kolben und seine Umlaufbahn schließt sich.",
    "loaderHint": "Mit „Erneut abspielen“ sehen Sie die Animation noch einmal.",
    "loaderFrame": "Animierter Startbildschirm von RÉACTALIS",
    "roadmapTitle": "Wo RÉACTALIS steht.",
    "roadmapLead": "Der Prototyp deckt bereits den gesamten Ablauf ab: Wareneingang, Bestand, Bestellungen, Inventur, selbst angesetzte Lösungen und Statistik. Vor der Markteinführung wird er im Labor getestet.",
    "roadmapCta": "An den Tests teilnehmen",
    "roadmap": [
      "Konzeption",
      "Prototyp",
      "Testphase im Labor",
      "Markteinführung"
    ]
  },
  anovalis: {
    "kicker": "Die CYTOVEX-Software für Statistik",
    "title1": "Der richtige statistische Test, ",
    "titleAccent": "erklärt",
    "title2": " und bereit zur Veröffentlichung.",
    "lead": "ANOVALIS ist ein Statistik-Assistent für Biologinnen und Biologen: Er hilft bei der Wahl des passenden Tests, prüft dessen Voraussetzungen und bereitet Grafik, Legende, Methodenteil und Bericht vor.",
    "seeDemo": "Testauswahl ausprobieren",
    "symbolAlt": "ANOVALIS-Symbol: ein A in Lambda-Form, drei Balken und eine Umlaufbahn",
    "chipP": "p = 0,003",
    "chipPLabel": "p-Wert",
    "chipTest": "ANOVA",
    "chipTestLabel": "Vorgeschlagener Test",
    "problemTitle": "Die Auswertung sollte nicht der gefürchtete Schritt sein.",
    "problemLead": "Nach Wochen voller Experimente kommt die Statistik oft ganz am Ende, unter Zeitdruck und mit einem Test, der aus Gewohnheit gewählt wird.",
    "problems": [
      {
        "title": "Ein Test aus Gewohnheit",
        "text": "t-Test oder ANOVA, parametrisch oder nicht: Die Wahl fällt oft nach Gefühl."
      },
      {
        "title": "Nie geprüfte Voraussetzungen",
        "text": "Normalverteilung, Varianzgleichheit, Paarung: selten vor der Berechnung geprüft."
      },
      {
        "title": "Schreibarbeit, die sich zieht",
        "text": "Abbildung, Legende und Methodenteil entstehen für jeden Artikel neu von Hand."
      }
    ],
    "flowTitle": "Von den Daten zum Methodenteil, in fünf Schritten.",
    "flowLead": "ANOVALIS folgt dem Vorgehen einer Statistikerin und erklärt jeden Schritt.",
    "flow": [
      {
        "title": "Daten",
        "text": "Eine eingegebene, aus Excel eingefügte oder importierte Tabelle oder eine 96- oder 384-Well-Platte"
      },
      {
        "title": "Frage",
        "text": "Gruppen vergleichen, einen Verlauf verfolgen, einen Zusammenhang suchen"
      },
      {
        "title": "Voraussetzungen",
        "text": "Normalverteilung, Varianzen und Paarung werden geprüft"
      },
      {
        "title": "Test",
        "text": "Der passende Test, mit Begründung"
      },
      {
        "title": "Veröffentlichung",
        "text": "Grafik, Legende und Methodenteil zum Gegenlesen"
      }
    ],
    "demoTitle": "Vier Fragen, ein Test.",
    "demoLead": "Eine vereinfachte Version der Logik von ANOVALIS. Beschreiben Sie Ihre Daten: Der passende Test erscheint, mit einer Zeile für den Methodenteil.",
    "demo": {
      "caption": "Vereinfachte Demonstration der Testauswahl",
      "q1": "Was messen Sie?",
      "q1a": [
        "Einen Zahlenwert (Konzentration, Größe…)",
        "Eine Kategorie (positiv oder negativ…)"
      ],
      "q2": "Wie viele Gruppen vergleichen Sie?",
      "q2a": [
        "2 Gruppen",
        "3 Gruppen oder mehr"
      ],
      "q3": "Werden dieselben Proben mehrfach gemessen?",
      "q3a": [
        "Nein, unabhängige Gruppen",
        "Ja, gepaarte Messungen"
      ],
      "q4": "Sind die Daten normalverteilt?",
      "q4a": [
        "Ja",
        "Nein, oder unsicher"
      ],
      "q4hint": "ANOVALIS prüft das für Sie, zum Beispiel mit dem Shapiro-Wilk-Test.",
      "result": "Vorgeschlagener Test",
      "posthoc": "Paarweise Vergleiche",
      "methods": "Für den Methodenteil",
      "methodsTpl": "Statistische Auswertung: {test} (α = 0,05).",
      "methodsPosthocTpl": "Statistische Auswertung: {test} (α = 0,05), gefolgt von paarweisen Vergleichen ({posthoc}).",
      "note": "Richtwert-Demonstration: Die Anwendung berücksichtigt auch Stichprobengröße und Varianzgleichheit.",
      "tests": {
        "welch": "Welch-t-Test",
        "pairedT": "gepaarter t-Test",
        "mannWhitney": "Mann-Whitney-Test",
        "wilcoxon": "Wilcoxon-Vorzeichen-Rang-Test",
        "anova": "einfaktorielle ANOVA",
        "rmAnova": "ANOVA mit Messwiederholung",
        "kruskal": "Kruskal-Wallis-Test",
        "friedman": "Friedman-Test",
        "chi2": "χ²-Unabhängigkeitstest",
        "fisher": "exakter Test nach Fisher bei kleinen Fallzahlen",
        "mcnemar": "McNemar-Test",
        "cochran": "Cochrans Q-Test"
      },
      "posthocs": {
        "anova": "Tukey-Test",
        "rmAnova": "gepaarte t-Tests, Holm-Korrektur",
        "kruskal": "Dunn-Test",
        "friedman": "Wilcoxon-Tests, Holm-Korrektur",
        "chi2": "paarweise χ²-Tests, Holm-Korrektur",
        "cochran": "McNemar-Tests, Holm-Korrektur"
      }
    },
    "featuresTitle": "Eine geduldige Statistikerin, direkt neben der Laborbank.",
    "features": [
      {
        "title": "Eine nachvollziehbare Testwahl",
        "text": "Jeder Vorschlag wird begründet, damit Sie verstehen statt nur anwenden."
      },
      {
        "title": "Geprüfte Voraussetzungen",
        "text": "Normalverteilung, Varianzen und Paarung werden vor jeder Berechnung geprüft."
      },
      {
      "title": "Grafiken für Publikationen",
      "text": "Violinen, Überlebenskurven, Heatmaps, Volcano- und Forest-Plots sowie Abbildungstafeln, als Bild oder Vektorgrafik exportiert."
    },
      {
        "title": "Methodenteil und Legende",
        "text": "Ein Methodenabsatz und eine Abbildungslegende zum Gegenlesen."
      },
      {
      "title": "Verbunden mit PROTOCALIS",
      "text": "Der Versuchsplan aus PROTOCALIS lässt sich als Tabelle exportieren, eine Spalte pro Gruppe, bereit für ANOVALIS."
    },
      {
      "title": "Geprüfte Berechnungen",
      "text": "Die Ergebnisse werden mit SciPy und statsmodels abgeglichen, den wissenschaftlichen Referenzbibliotheken."
    },
    {
      "title": "Alle gängigen Analysen",
      "text": "Ein-, zwei- oder dreifaktorielle ANOVA, Überleben, Kontingenz, Regressionen, Dosis-Wirkung und gemischte Modelle."
    },
    {
      "title": "Planen vor dem Experiment",
      "text": "Berechnung der Tierzahl, statistische Power und Randomisierung der Gruppen."
    },
    {
      "title": "Ein vollständiger Bericht",
      "text": "Word- und Excel-Export, Literaturangaben zu den Methoden und eine Checkliste vor der Veröffentlichung."
    }
    ],
    "compareCaption": "Vergleich zwischen dem üblichen Vorgehen und ANOVALIS",
    "compareNeed": "Was Forschende brauchen",
    "compareOld": "Tabelle und Gewohnheit",
    "compareRows": [
      "Ein durch die Daten begründeter Test",
      "Geprüfte Voraussetzungen",
      "Fertiger Methodenteil",
      "Stimmige Abbildung und Legende",
      "Word-Bericht und Excel-Ergebnisse"
    ],
    "loaderTitle": "Der Startbildschirm von ANOVALIS.",
    "loaderLead": "Während die Statistik-Engine lädt, zeichnet sich das A, die Balken wachsen, dann schließt sich die Umlaufbahn.",
    "loaderHint": "Mit „Erneut abspielen“ sehen Sie die Animation noch einmal.",
    "loaderFrame": "Animierter Startbildschirm von ANOVALIS",
    "roadmapTitle": "Wo ANOVALIS steht.",
    "roadmapLead": "Der Prototyp funktioniert: Tests, Regressionen, Überlebensanalysen, Abbildungen und Bericht. Vor der Markteinführung wird er im Labor getestet.",
    "roadmapCta": "Ihre Meinung sagen",
    "roadmap": [
      "Lastenheft",
      "Prototyp",
      "Testphase im Labor",
      "Markteinführung"
    ]
  },
  clips: {
    label: "Ausschnitte aus CELLAR",
    note: "Ausschnitte aus dem CELLAR-Präsentationsvideo, 1,5-fach beschleunigt.",
    items: [
      { title: "Tanks im Blick", text: "Dashboard, Belegung jedes Tanks, Racks und Boxen auf einen Blick." },
      { title: "Eine Ampulle erfassen", text: "Zelllinie, Passage, Datum und verantwortliche Person: Das Röhrchen findet seinen Platz in der Box." },
      { title: "Entnehmen und nachverfolgen", text: "Jede Entnahme wird datiert, begründet, von der verantwortlichen Person freigegeben und in der Historie gespeichert." },
      { title: "Suchen und exportieren", text: "Ein Röhrchen mit wenigen Buchstaben finden, nach Excel exportieren und Boxpläne drucken." },
      { title: "Das Labor steuern", text: "Personen, Teams und Rechte pro Tank, Einstellungen und Verwaltungsprotokoll." },
      { title: "Dunkelmodus und Englisch", text: "Eine helle oder dunkle Oberfläche, auf Französisch oder Englisch, je nach Person." },
    ],
  },
  box: {
    search: "Suchen (Name, Projekt, Medium, Notizen…)",
    synced: "synchronisiert",
    path: "Tanks › Stickstofftank 1 › Rack 1 › Box 1",
    box: "Box 1",
    toolbar: ["Hinzufügen", "Entnehmen", "Verschieben", "Bearbeiten", "Kopieren"],
    occupied: "belegt",
    free: "frei",
    cells: "Zellen",
    auto: "Automatische Demo. ",
    hint: "Klicken Sie auf eine Ampulle, um die Details anzuzeigen.",
    details: "Details der Ampulle",
    position: "Position",
    free1: "frei",
    fields: ["Elementtyp", "Name / Zelllinie", "Passage", "Einfrierdatum", "Verantwortlich", "Einfriermedium", "Projekt"],
    projects: ["Transfektion", "Arbeitszellbank", "Masterzellbank", "Screening", "Differenzierung"],
    fbs: "FKS",
    primaryFibro: "Primäre Fibroblasten",
  },
  vision: {
    kicker: "Unsere Vision",
    title1: "Die richtigen digitalen Werkzeuge, um ",
    titleAccent: "Wissenschaft besser zu beherrschen",
    title2: ".",
    lead: "CYTOVEX ist ein Softwarehersteller für die Life Sciences. Wir entwickeln moderne, intuitive und zuverlässige Werkzeuge, die Labore im Alltag unterstützen.",
    missionLabel: "Unsere Mission",
    mission: "Wissenschaftliche Arbeit durch digitale Werkzeuge einfacher, zuverlässiger und besser beherrschbar machen.",
    ambitionLabel: "Unser Anspruch",
    ambition: "Ein führender Anbieter digitaler Werkzeuge für Labore werden.",
    journeyTitle: "Vom Laborbuch zur kompletten Produktreihe.",
    journey: [
      { when: "Gestern", title: "Laborbücher und Tabellen", text: "Informationen verstreuen sich, Etiketten verblassen, die Rückverfolgbarkeit hängt vom Gedächtnis des Teams ab." },
      { when: "Heute", title: "CELLAR und drei Prototypen", text: "CELLAR wird im Labor getestet. RÉACTALIS für die Bestände, ANOVALIS für die Statistik und PROTOCALIS für die Protokolle funktionieren bereits als Prototypen." },
      { when: "Morgen", title: "Die CYTOVEX-Produktreihe", text: "Geräte und Daten kommen zur Suite hinzu: Software mit derselben Bedienung und denselben Rechten." },
    ],
    valuesTitle: "Fünf Verpflichtungen, in jeder Software.",
    valuesLabel: "Unsere Verpflichtungen",
    prevValue: "Vorherige Verpflichtung",
    nextValue: "Nächste Verpflichtung",
    of: "von",
    values: [
      {
        name: "Wissenschaftliche Sorgfalt",
        short: "Vom Labortisch ausgehen.",
        text: "Unsere Software geht von der tatsächlichen Arbeit der Labore aus: ihrem Vokabular, ihren Geräten, ihren Vorgaben. Ein Stickstofftank ist in Racks, Boxen und Positionen organisiert, nicht in Tabellenzeilen.",
      },
      {
        name: "Zuverlässigkeit",
        short: "Korrekte Daten, auch Jahre später.",
        text: "Erfasste Informationen müssen korrekt, datiert und auffindbar bleiben. Jede Einlagerung, Entnahme und Änderung wird in der Historie aufbewahrt.",
      },
      {
        name: "Einfachheit",
        short: "Ein Werkzeug, das man annimmt.",
        text: "Nützliche Software ist Software, die tatsächlich genutzt wird. Die Oberfläche soll sich von selbst erklären, ohne tagelange Schulung.",
      },
      {
        name: "Innovation",
        short: "Digital, wo es zählt.",
        text: "Wir setzen Technologie dort ein, wo sie den Teams Zeit oder Sicherheit bringt, ohne übertriebene Versprechen.",
      },
      {
        name: "Sicherheit",
        short: "Klare Rechte, geschützte Daten.",
        text: "Jeder Benutzer hat seine eigenen Rechte, festgelegt von einem Administrator, und jede Aktion wird in der Historie protokolliert.",
      },
    ],
    identityTitle: "Eine Identität, mehrere Produkte.",
    rules: [
      "Ein gemeinsamer Auftritt auf Websites, in Anwendungen, Dokumenten und Präsentationen.",
      "Ein eigenes Symbol und eine eigene Farbe für jede Software, in derselben Bildsprache.",
      "Heller und dunkler Modus für jede Oberfläche.",
      "Identische Navigation: Wer CELLAR kennt, findet sich überall zurecht.",
    ],
    toneTitle: "So sprechen wir mit Laboren.",
    tone: [
      ["Professionell", "ohne kühl zu wirken"],
      ["Wissenschaftlich", "ohne unnötig kompliziert zu sein"],
      ["Innovativ", "ohne übertriebene Versprechen"],
      ["Zugänglich", "für Forschende, Techniker und Laborleitungen"],
    ],
    ctaTitle: "Entwickeln wir gemeinsam die Werkzeuge Ihres Labors.",
    ctaContact: "Kontakt aufnehmen",
    ctaSolutions: "Unsere Lösungen ansehen",
  },
  support: {
    kicker: "Support",
    title: "Wir unterstützen Sie.",
    lead: "Dokumentation, Hilfe und Antworten auf die häufigsten Fragen.",
    docTitle: "Dokumentation",
    docText: "Das Benutzerhandbuch von CELLAR wird hier zum Ende der Testphase veröffentlicht.",
    docStatus: "In Vorbereitung",
    helpTitle: "Hilfe",
    helpText: "Ein Problem oder eine Frage zu Ihrer Installation? Beschreiben Sie es, wir melden uns bei Ihnen.",
    helpCta: "Den Support kontaktieren",
    ideaTitle: "Vorschläge",
    ideaText: "Eine Idee zur Verbesserung von CELLAR oder ein Bedarf für eine künftige Software? Sie interessiert uns.",
    ideaCta: "Eine Idee vorschlagen",
    faqTitle: "Häufige Fragen.",
    faq: [
      {
        q: "Ist CELLAR bereits verfügbar?",
        a: "CELLAR wird derzeit unter realen Bedingungen getestet. Interessierte Labore können uns kontaktieren, um an den Tests teilzunehmen.",
      },
      {
        q: "Welche Geräte unterstützt CELLAR?",
        a: "Flüssigstickstofftanks (Flüssig- oder Gasphase) sowie Gefrierschränke bei −80 °C und −20 °C, mit ihren Racks, Canistern und Boxen 5×5, 9×9 oder 10×10.",
      },
      {
        q: "Können mehrere Personen CELLAR nutzen?",
        a: "Ja. Jeder Benutzer hat ein eigenes Konto und eigene Rechte, festgelegt von einem Administrator, und jede Aktion wird in der Historie protokolliert.",
      },
      { q: "Kann man das Inventar exportieren?", a: "Ja, das Inventar und die Ampullenentnahmen lassen sich als Excel-Datei exportieren." },
      {
        q: "Gibt es einen dunklen Modus?",
        a: "Ja. Wie alle Oberflächen von CYTOVEX bietet CELLAR einen hellen und einen dunklen Modus.",
      },
    ],
  },
  contact: {
    kicker: "Kontakt",
    title: "Sprechen wir über Ihr Labor.",
    lead: "Eine Vorführung von CELLAR, die Teilnahme an den Tests oder eine Frage: Schreiben Sie uns.",
    intro:
      "Sagen Sie uns, wer Sie sind und was Sie lagern: Tanks, Gefrierschränke, Anzahl der Benutzer. Wir antworten Ihnen mit einem passenden Vorschlag.",
    byEmail: "Per E-Mail:",
    name: "Vor- und Nachname",
    org: "Labor oder Einrichtung",
    email: "Geschäftliche E-Mail",
    subject: "Betreff",
    message: "Nachricht",
    subjects: ["CELLAR entdecken", "An den Tests teilnehmen", "Support", "Partnerschaft", "Sonstige Anfrage"],
    send: "Nachricht senden",
    opened: "Ihr E-Mail-Programm öffnet sich mit der fertigen Nachricht.",
    inactive: "Das Formular ist noch nicht mit einer Empfangsadresse verbunden.",
    mailName: "Name",
    mailOrg: "Labor / Einrichtung",
    mailEmail: "E-Mail",
    notice: "Ihre Angaben werden ausschließlich zur Beantwortung Ihrer Anfrage verwendet. Sie werden von dieser Website weder gespeichert noch an Dritte weitergegeben.",
    noticeLink: "Datenschutzerklärung",
  },
  legal: {
    "kicker": "Rechtliche Hinweise",
    "title": "Impressum",
    "lead": "Angaben zum Herausgeber und zum Hosting-Anbieter dieser Website gemäß französischem Recht (LCEN).",
    "editorTitle": "Herausgeber",
    "name": "Firma",
    "form": "Rechtsform",
    "capital": "Stammkapital",
    "address": "Sitz",
    "registration": "Registereintrag",
    "vat": "USt-IdNr.",
    "email": "Kontakt",
    "pending": "Eintragung in Bearbeitung",
    "toCome": "Folgt in Kürze",
    "directorTitle": "Verantwortlich für den Inhalt",
    "hostTitle": "Hosting",
    "phone": "Telefon",
    "ipTitle": "Geistiges Eigentum",
    "ipText": "Die Marken CYTOVEX und CELLAR, ihre Logos sowie die Texte, Bilder, Videos und Animationen dieser Website sind Eigentum ihres Inhabers. Jede vollständige oder teilweise Vervielfältigung ohne vorherige schriftliche Genehmigung ist untersagt.",
    "updated": "Letzte Aktualisierung:"
  },
  privacy: {
    "kicker": "Personenbezogene Daten",
    "title": "Datenschutzerklärung",
    "lead": "Diese Website erhebt so wenige Daten wie möglich. Hier erfahren Sie, was verarbeitet wird, warum, und wie Sie Ihre Rechte ausüben.",
    "sections": [
      {
        "title": "Verantwortlicher",
        "paras": [
          "CYTOVEX, Herausgeber dieser Website. Die vollständigen Kontaktdaten finden Sie im Impressum."
        ]
      },
      {
        "title": "Kontaktformular",
        "paras": [
          "Das Formular bereitet eine E-Mail in Ihrem eigenen E-Mail-Programm vor: Sie entscheiden, ob Sie sie senden. Diese Website speichert die eingegebenen Angaben (Name, Labor, E-Mail-Adresse, Betreff, Nachricht) weder noch bewahrt sie sie auf.",
          "Eingehende E-Mails werden ausschließlich zur Beantwortung Ihrer Anfrage genutzt, auf Grundlage unseres berechtigten Interesses an der Bearbeitung von Anfragen. Sie werden höchstens drei Jahre nach dem letzten Austausch aufbewahrt und dann gelöscht."
        ]
      },
      {
        "title": "Anzeigeeinstellungen",
        "paras": [
          "Ihr Browser speichert die gewählte Sprache und den hellen oder dunklen Modus, damit sie beim nächsten Besuch erhalten bleiben. Diese Angaben bleiben auf Ihrem Gerät, werden nie an uns übermittelt und dienen keinem Tracking. Sie können sie jederzeit in den Einstellungen Ihres Browsers löschen."
        ]
      },
      {
        "title": "Reichweitenmessung und Cookies",
        "paras": [
          "Diese Website verwendet keine Werbe-Cookies, keine Analysewerkzeuge und keine Social-Media-Schaltflächen. Die Schriftarten werden mit der Website ausgeliefert: Bei Ihrem Besuch werden keine Daten an Drittanbieter gesendet."
        ]
      },
      {
        "title": "Hosting",
        "paras": [
          "Die Website wird von GitHub Pages (GitHub, Inc.) gehostet. Wie jeder Hosting-Anbieter kann GitHub technische Verbindungsdaten wie die IP-Adresse speichern, um die Sicherheit des Dienstes zu gewährleisten. Diese Daten werden gemäß der Datenschutzerklärung von GitHub verarbeitet."
        ]
      },
      {
        "title": "Ihre Rechte",
        "paras": [
          "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch. Um diese Rechte auszuüben, schreiben Sie uns an die unten angegebene Adresse.",
          "Wenn Sie der Ansicht sind, dass Ihre Rechte nicht gewahrt werden, können Sie Beschwerde bei der französischen Datenschutzbehörde CNIL (cnil.fr) einlegen."
        ]
      }
    ],
    "contactTitle": "Schreiben Sie uns",
    "emailPending": "Die Kontakt-E-Mail-Adresse wird hier in Kürze veröffentlicht.",
    "githubPolicy": "Datenschutzerklärung von GitHub",
    "updated": "Letzte Aktualisierung:"
  },
  protocalis: {
    "kicker": "Die CYTOVEX-Software für Protokolle",
    "title1": "Ihr Experiment, ",
    "titleAccent": "gezeichnet",
    "title2": " und zugleich niedergeschrieben.",
    "lead": "PROTOCALIS macht aus den Schritten eines Versuchs ein Schema, ein Protokoll und ein Arbeitsblatt für den Labortisch. Sie ändern einen Schritt, alles andere folgt.",
    "seeDemo": "Ein Protokoll ausprobieren",
    "symbolAlt": "PROTOCALIS-Symbol: ein Dokument mit Flussdiagramm, umgeben von einer blau-korallenroten Umlaufbahn",
    "chipDay": "Zeitplan des Versuchs",
    "chipPlate": "96 Wells",
    "chipPlateLabel": "Plattenplan",
    "problemTitle": "Ein Protokoll sollte nicht in drei Dateien stecken.",
    "problemLead": "Das Schema in einer Präsentation, die Schritte in einem Dokument, die Berechnungen am Rand des Laborbuchs: Bei der kleinsten Änderung passt nichts mehr zusammen.",
    "problems": [
      {
        "title": "Schemata, die man neu zeichnet",
        "text": "Wird eine Injektion um einen Tag verschoben, muss die ganze Abbildung neu gezeichnet werden."
      },
      {
        "title": "Versionen, die auseinanderlaufen",
        "text": "Jeder hat seine eigene Kopie des Protokolls, und niemand weiß, welche stimmt."
      },
      {
        "title": "Berechnungen in letzter Minute",
        "text": "Verdünnungen, Mixe und Dosen werden von Hand berechnet, genau dann, wenn ein Fehler am teuersten ist."
      }
    ],
    "flowTitle": "Von der Idee zum Labortisch, in fünf Schritten.",
    "flowLead": "PROTOCALIS begleitet den Versuch vom ersten Entwurf bis zu den Ergebnissen.",
    "flow": [
      {
        "title": "Vorlage",
        "text": "Eine Startvorlage, ein altes Protokoll oder eine leere Seite"
      },
      {
        "title": "Schritte",
        "text": "Tag, Dauer, Temperatur, Dosis: nur die nötigen Felder"
      },
      {
        "title": "Schema",
        "text": "Automatisch gezeichnet, per Klick bearbeitbar"
      },
      {
        "title": "Labortisch",
        "text": "Ein Schritt nach dem anderen, groß dargestellt, mit Timern"
      },
      {
        "title": "Ergebnisse",
        "text": "Fotos, Abweichungen vom Protokoll und Methodenteil"
      }
    ],
    "demoTitle": "Ändern Sie einen Schritt, das Protokoll folgt.",
    "demoLead": "Ein vereinfachter Beispielversuch. Klicken Sie im Schema auf einen Schritt und passen Sie seinen Wert an: Zeitplan und Text aktualisieren sich.",
    "demo": {
      "caption": "Vereinfachte Demonstration: siRNA-Transfektion",
      "day": "Tag {n}",
      "less": "Verringern",
      "more": "Erhöhen",
      "protocol": "Geschriebenes Protokoll",
      "steps": [
        {
          "name": "Aussäen",
          "param": "Zellen pro Well",
          "text": "{n} HeLa-Zellen pro Well in eine 24-Well-Platte aussäen."
        },
        {
          "name": "Transfizieren",
          "param": "siRNA (nM)",
          "text": "Die siRNA mit {n} nM per Lipofektion transfizieren."
        },
        {
          "name": "Inkubieren",
          "param": "Dauer (h)",
          "text": "{n} h bei 37 °C und 5 % CO₂ inkubieren."
        },
        {
          "name": "RNA extrahieren",
          "param": "Lysepuffer (µL)",
          "text": "Die Zellen in {n} µL Puffer lysieren, dann die RNA extrahieren."
        },
        {
          "name": "RT-qPCR",
          "param": "Zyklen",
          "text": "Den Gen-Knockdown per RT-qPCR messen, {n} Zyklen."
        }
      ]
    },
    "featuresTitle": "Alles, was ein Versuch braucht.",
    "features": [
      {
        "title": "Ein Schema, das aktuell bleibt",
        "text": "Die Schritte ordnen sich nach Tagen, und die Abbildung lässt sich in Publikationsqualität exportieren."
      },
      {
        "title": "Ein fertiges Protokoll",
        "text": "Material, Ablauf und Methodenteil, auf Französisch und Englisch, mit Word-Export."
      },
      {
        "title": "Plattenpläne",
        "text": "Von 6 bis 384 Wells, mit Verdünnungsreihen, qPCR-Plänen und Dateien für die Geräte."
      },
      {
        "title": "Integrierte Berechnungen",
        "text": "Verdünnungen, Lösungen, Mixe, Aussaat und Dosen, direkt in den passenden Schritt übernommen."
      },
      {
        "title": "Verlaufskontrolle bei Tieren",
        "text": "Gruppen, Randomisierung, Gewicht, Tumorvolumen und Abbruchkriterien, mit ihren Kurven."
      },
      {
        "title": "Der Labortisch-Modus",
        "text": "Auf dem Tablet, ein Schritt nach dem anderen, mit Timern, Notizen und Fotos."
      },
      {
        "title": "Eine Zeichnungsbibliothek",
        "text": "Mehr als 1.200 freie Zeichnungen von Zellen, Geräten und Tieren, mit automatischer Quellenangabe."
      },
      {
        "title": "Arbeiten im Team",
        "text": "Kommentare, Prüfung, Freigabe und Vergleich von Protokollversionen."
      },
      {
        "title": "Mit der Suite verbunden",
        "text": "Liest die Chargen aus RÉACTALIS und die Proben aus CELLAR, ohne sie je zu verändern."
      }
    ],
    "compareCaption": "Vergleich zwischen einzelnen Dateien und PROTOCALIS",
    "compareNeed": "Was Forschende brauchen",
    "compareOld": "Einzelne Dateien",
    "compareRows": [
      "Schema und Text stimmen immer überein",
      "Berechnungen mit den Schritten verknüpft",
      "Abweichungen vom Protokoll dokumentiert",
      "Versionen verglichen und freigegeben",
      "Methodenteil geschrieben"
    ],
    "loaderTitle": "Der Startbildschirm von PROTOCALIS.",
    "loaderLead": "Während die Anwendung Ihre Versuche liest, zeichnet sich das Dokument, das Flussdiagramm baut sich auf und die Umlaufbahn schließt sich.",
    "loaderHint": "Mit „Erneut abspielen“ sehen Sie die Animation noch einmal.",
    "loaderFrame": "Animierter Startbildschirm von PROTOCALIS",
    "roadmapTitle": "Wo PROTOCALIS steht.",
    "roadmapLead": "Der Prototyp deckt bereits den gesamten Ablauf eines Versuchs ab. Vor der Markteinführung wird er im Labor getestet.",
    "roadmapCta": "An den Tests teilnehmen",
    "roadmap": [
      "Lastenheft",
      "Prototyp",
      "Testphase im Labor",
      "Markteinführung"
    ]
  },
};

export default de;
