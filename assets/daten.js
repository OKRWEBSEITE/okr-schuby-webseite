/* ============================================================
   OrtsKulturRing Schuby e.V. – Termin- und Kursdaten
   ------------------------------------------------------------
   PHASE 2: Noch STATISCHE Beispieldaten (aus der echten Kursliste
   2. Halbjahr 2025). Ab Phase 4 ersetzt/ergänzt durch Google Sheets.

   Struktur:
   - typ: "kurs" | "veranstaltung"
   - Kurse haben zusätzlich: rubrik (sport/gesundheit/allgemein/koch/sprache/kinder)
   - Veranstaltungen haben zusätzlich: veranstaltungsart (buerger/allgemein)

   Kurs-ID-Schema (Vorschlag): OKR-<Jahr>-<Halbjahr>-<lfd. Nr.>
   ============================================================ */

const RUBRIK_META = {
  sport:      { label: "Sportkurse",       farbe: "#2B7DA0" },  /* abgedunkelt für WCAG AA (4,6:1 statt 4,1:1) */
  gesundheit: { label: "Gesundheitskurse", farbe: "#27837D" },  /* abgedunkelt für WCAG AA (4,5:1 statt 3,3:1) */
  allgemein:  { label: "Allgemeine Kurse", farbe: "#6B7280" },
  koch:       { label: "Kochkurs",         farbe: "#AD6220" },  /* abgedunkelt für WCAG AA (4,6:1 statt 3,1:1) */
  sprache:    { label: "Sprachkurse",      farbe: "#7C5CBF" },
  kinder:     { label: "Kinderkurse",      farbe: "#986E1F", icon: "assets/kinderkurse-icon.png" }  /* abgedunkelt für WCAG AA (4,6:1 statt 2,2:1) */
};

const VERANSTALTUNG_META = {
  buerger:   { label: "Bürger im Gespräch",  farbe: "#A43020" },
  allgemein: { label: "Allgemeine Termine",  farbe: "#1D5A8C" }
};

const TERMINE = [
  {
    id: "OKR-2027-01-01-01", typ: "kurs", rubrik: "allgemein",
    titel: "IPad und IPhone für Senioren",
    beschreibung: "Sie lernen den Umgang mit Ihrem eigenen Gerät",
    optionen: [
      { bezeichnung: "", kursleiter: "Matthias Alexander", start: "2027-02-17", wochentag: "Montag", uhrzeit: "", ort: "Schleswig", anzahl: 10, preis: 50, kursbegrenzung: 12 }
    ]
  },

  {
    id: "OKR-2027-1-01", typ: "kurs", rubrik: "allgemein",
    titel: "Orientalisches Trommeln für Anfänger",
    beschreibung: "Einstieg ins Trommeln – unabhängig von Alter, Kultur und musikalischer Vorerfahrung.",
    optionen: [
      { bezeichnung: "", kursleiter: "Eleonore Burzlaff", start: "2027-01-27", wochentag: "Mittwoch", uhrzeit: "", ort: "Schule Schuby", anzahl: 10, preis: 25, kursbegrenzung: 15 }
    ]
  },

  {
    id: "OKR-2027-1-02", typ: "kurs", rubrik: "gesundheit",
    titel: "Physiosport für den Rücken",
    beschreibung: "Kräftigung und Mobilisation für einen gesunden Rücken. Hinweis: Bitte Matte oder Wolldecke mitbringen.",
    optionen: [
      { bezeichnung: "", kursleiter: "Martina Henningsen", start: "2027-01-11", wochentag: "Montag", uhrzeit: "1899-12-30", ort: "Dag-Hammarskjöld-Haus, Schuby, Bahnhofstr. 3", anzahl: 10, preis: 25, kursbegrenzung: 20 }
    ]
  },

  {
    id: "OKR-2027-1-03", typ: "kurs", rubrik: "allgemein",
    titel: "Workshop Malen mit Acrylfarben",
    beschreibung: "Verschiedene Techniken mit verschiedenen Materialien. Hinweis: Vorhandenes Material bitte mitbringen.",
    optionen: [
      { bezeichnung: "", kursleiter: "Britta Behrend", start: "2027-01-19", wochentag: "Dienstag", uhrzeit: "1899-12-30", ort: "Ehemalige Sozialstation, Boyebüll 8", anzahl: 1, preis: 5, kursbegrenzung: 12 }
    ]
  },

  {
    id: "OKR-2027-01-02", typ: "kurs", rubrik: "sport",
    titel: "Bodyfit für Jedermann",
    beschreibung: "Ganzkörpertraining für alle Fitnesslevel. Hinweis: Sportbekleidung und Handtuch mitbringen.",
    optionen: [
      { bezeichnung: "", kursleiter: "Claudia Crusius", start: "2027-01-14", wochentag: "Donnerstag", uhrzeit: "1899-12-30", ort: "Schule Schuby, Turnhalle", anzahl: 10, preis: 27, kursbegrenzung: 20 }
    ]
  },

  {
    id: "OKR-2027-01-03", typ: "kurs", rubrik: "sport",
    titel: "Intervalltraining - Crossfit",
    beschreibung: "Wir bleiben fit und beweglich. Eine Mischung aus Intervalltraining und Crossfit mit Claudia.",
    optionen: [
      { bezeichnung: "", kursleiter: "Claudia Crusius", start: "2027-01-11", wochentag: "Montag", uhrzeit: "1899-12-30", ort: "Schuby Sporthalle", anzahl: 10, preis: 35, kursbegrenzung: 22 }
    ]
  },

  {
    id: "OKR-2027-01-04", typ: "kurs", rubrik: "allgemein",
    titel: "Kerzen Workshop",
    beschreibung: "Zwei individuelle Kerzenständer aus Gips und zehn Stabkerzen gestalten – ganz nach eigenem Geschmack (dippen und verzieren mit Schiebefolie). Materialien werden gestellt.",
    optionen: [
      { bezeichnung: "", kursleiter: "Hella Kleinschmidt", start: "2027-02-03", wochentag: "Mittwoch", uhrzeit: "1899-12-30", ort: "Begegnungsstätte Boyebüll 8, Schuby", anzahl: 1, preis: 35, kursbegrenzung: 12 }
    ]
  },

  {
    id: "OKR-2027-01-05", typ: "kurs", rubrik: "gesundheit",
    titel: "Wir bleiben in Bewegung mit Wassergymnastik – Freitags-Gruppe",
    beschreibung: "Gymnastik im warmen Wasser – schonend für die Gelenke, für alle Altersgruppen geeignet.",
    optionen: [
      { bezeichnung: "", kursleiter: "Tanja Schimmer", start: "2027-01-08", wochentag: "Freitag", uhrzeit: "1899-12-30", ort: "Schwimmhalle Schleswig, kleines Becken", anzahl: 16, preis: 80, kursbegrenzung: 1 }
    ]
  },

  {
    id: "OKR-2027-01-06", typ: "kurs", rubrik: "gesundheit",
    titel: "Wir bleiben in Bewegung mit Wassergymnastik – Montag-Gruppe",
    beschreibung: "Gymnastik im warmen Wasser – schonend für die Gelenke, für alle Altersgruppen geeignet.",
    optionen: [
      { bezeichnung: "", kursleiter: "Clarrisa Preusser", start: "2027-01-12", wochentag: "Montag", uhrzeit: "1899-12-30", ort: "Schwimmhalle Schleswig, kleines Becken", anzahl: 16, preis: 80, kursbegrenzung: 1 }
    ]
  },

  {
    id: "OKR-2027-01-07", typ: "kurs", rubrik: "allgemein",
    titel: "Rum Latino – Se habla español - Vorankündigung 2027",
    beschreibung: "Rum-Tasting mit Ingo Annies als Moderator. Vorgestellt werden 6 Rum aus dem spanischsprachigen Raum. Kosten sind vorab zu überweisen. Dauer ca. 2,5 Stunden.",
    optionen: [
      { bezeichnung: "", kursleiter: "Ingo Annies", start: "2027-03-12", wochentag: "Freitag", uhrzeit: "1899-12-30", ort: "Begegnungsstätte Boyebüll", anzahl: 1, preis: 25, kursbegrenzung: 20 }
    ]
  },

  {
    id: "OKR-2027-01-08", typ: "kurs", rubrik: "koch",
    titel: "Männer kochen",
    beschreibung: "Gemeinsames Kochen für Männer. Hinweis: Bitte kleine Behältnisse mitbringen. Kursgebühr zzgl. Kochumlage.",
    optionen: [
      { bezeichnung: "", kursleiter: "Gerd Kesseler", start: "2027-03-17", wochentag: "Mittwoch", uhrzeit: "1899-12-30", ort: "Schule Schuby", anzahl: 2, preis: 8, kursbegrenzung: 12 }
    ]
  },

  {
    id: "BIG-01", typ: "veranstaltung", veranstaltungsart: "buerger",
    titel: "Benötigen wir Kirche überhaupt noch?",
    beschreibung: "",
    optionen: [
      { bezeichnung: "", kursleiter: "Pastor Kai Hansen", start: "2027-01-19", wochentag: "", uhrzeit: "", ort: "Dag Hammersköld Haus", anzahl: 1, preis: 0, kursbegrenzung: null }
    ]
  },

  {
    id: "BIG-02", typ: "veranstaltung", veranstaltungsart: "buerger",
    titel: "Thema: Knicklandschaft in Schleswig-Holstein",
    beschreibung: "",
    optionen: [
      { bezeichnung: "", kursleiter: "Arne Hinrichsen Vorsitzender vom Verein Wildtierrettung", start: "2027-02-22", wochentag: "", uhrzeit: "", ort: "Dag Hammersköld Haus", anzahl: 1, preis: 0, kursbegrenzung: null }
    ]
  },

  {
    id: "BIG-03", typ: "veranstaltung", veranstaltungsart: "buerger",
    titel: "Die elektronische Patientenakte (ePA): Gläserner Patient oder gesundheitlicher Mehrwert für alle?",
    beschreibung: "",
    optionen: [
      { bezeichnung: "", kursleiter: "Katrin Reinhardt von der Verbraucherzentrale Schleswig-Holstein", start: "2027-03-09", wochentag: "", uhrzeit: "", ort: "Dag Hammersköld Haus", anzahl: 1, preis: 0, kursbegrenzung: null }
    ]
  }
];
