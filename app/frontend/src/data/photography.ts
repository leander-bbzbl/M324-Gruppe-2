import type { Question } from './questions.ts';

export const photographyQuestions: Question[] = [
  {
    id: 'photography-1',
    topicId: 'photography',
    text: 'Was passiert beim Wechsel von f/8 auf f/2.8, wenn Belichtungszeit und ISO fest bleiben?',
    answers: [
      { id: 'p1-a', text: 'Die Belichtungszeit wird automatisch kürzer' },
      {
        id: 'p1-b',
        text: 'Die Blendenöffnung wird grösser und lässt mehr Licht durch',
      },
      { id: 'p1-c', text: 'Die Brennweite des Objektivs wird grösser' },
      { id: 'p1-d', text: 'Die Blendenöffnung wird kleiner' },
    ],
    correctAnswerId: 'p1-b',
  },
  {
    id: 'photography-2',
    topicId: 'photography',
    text: 'Welche dieser Belichtungszeiten eignet sich am besten, um schnelle Bewegungen einzufrieren?',
    answers: [
      { id: 'p2-a', text: '1/30 Sekunde' },
      { id: 'p2-b', text: '1/4 Sekunde' },
      { id: 'p2-c', text: '1/1000 Sekunde' },
      { id: 'p2-d', text: '2 Sekunden' },
    ],
    correctAnswerId: 'p2-c',
  },
  {
    id: 'photography-3',
    topicId: 'photography',
    text: 'Wie viel Licht erreicht den Sensor bei 1/250 statt 1/125 Sekunde, wenn Blende und Beleuchtung gleich bleiben?',
    answers: [
      { id: 'p3-a', text: 'Halb so viel Licht' },
      { id: 'p3-b', text: 'Doppelt so viel Licht' },
      { id: 'p3-c', text: 'Gleich viel Licht' },
      { id: 'p3-d', text: 'Viermal so viel Licht' },
    ],
    correctAnswerId: 'p3-a',
  },
  {
    id: 'photography-4',
    topicId: 'photography',
    text: 'Was kann bei Aufnahmen mit sehr hohem ISO-Wert stärker sichtbar werden?',
    answers: [
      { id: 'p4-a', text: 'Eine längere Brennweite' },
      { id: 'p4-b', text: 'Eine grössere Schärfentiefe' },
      { id: 'p4-c', text: 'Eine höhere Bildauflösung' },
      { id: 'p4-d', text: 'Bildrauschen' },
    ],
    correctAnswerId: 'p4-d',
  },
  {
    id: 'photography-5',
    topicId: 'photography',
    text: 'Wozu dient der Weissabgleich?',
    answers: [
      { id: 'p5-a', text: 'Um die Schärfe auf das Hauptmotiv zu legen' },
      {
        id: 'p5-b',
        text: 'Um die Farbwiedergabe an die Lichtquelle anzupassen und Farbstiche zu vermeiden',
      },
      { id: 'p5-c', text: 'Um die Anzahl der Megapixel festzulegen' },
      { id: 'p5-d', text: 'Um Bewegungsunschärfe zu verhindern' },
    ],
    correctAnswerId: 'p5-b',
  },
  {
    id: 'photography-6',
    topicId: 'photography',
    text: 'Welchen typischen Vorteil hat RAW gegenüber JPEG?',
    answers: [
      {
        id: 'p6-a',
        text: 'Mehr Spielraum bei der Nachbearbeitung, etwa beim Weissabgleich',
      },
      { id: 'p6-b', text: 'RAW-Dateien sind immer kleiner als JPEG-Dateien' },
      { id: 'p6-c', text: 'RAW verhindert unscharfe Aufnahmen' },
      { id: 'p6-d', text: 'RAW erhöht die Megapixelzahl des Sensors' },
    ],
    correctAnswerId: 'p6-a',
  },
  {
    id: 'photography-7',
    topicId: 'photography',
    text: 'Wie verändert sich der Bildwinkel, wenn du an derselben Kamera 200 mm statt 24 mm Brennweite verwendest?',
    answers: [
      { id: 'p7-a', text: 'Der Bildwinkel wird weiter' },
      { id: 'p7-b', text: 'Der Bildwinkel bleibt gleich' },
      { id: 'p7-c', text: 'Der Bildwinkel wird enger' },
      { id: 'p7-d', text: 'Der Bildwinkel hängt nur vom ISO-Wert ab' },
    ],
    correctAnswerId: 'p7-c',
  },
  {
    id: 'photography-8',
    topicId: 'photography',
    text: 'Welche Blende erzeugt bei gleicher Brennweite, Kamera und Entfernung zum Motiv die geringste Schärfentiefe?',
    answers: [
      { id: 'p8-a', text: 'f/16' },
      { id: 'p8-b', text: 'f/8' },
      { id: 'p8-c', text: 'f/4' },
      { id: 'p8-d', text: 'f/1.8' },
    ],
    correctAnswerId: 'p8-d',
  },
  {
    id: 'photography-9',
    topicId: 'photography',
    text: 'Ein 50-mm-Objektiv wird an einer Kamera mit Crop-Faktor 1.5 verwendet. Welcher Brennweite an Vollformat entspricht der Bildwinkel?',
    answers: [
      { id: 'p9-a', text: 'Etwa 33 mm' },
      { id: 'p9-b', text: '75 mm' },
      { id: 'p9-c', text: '50 mm' },
      { id: 'p9-d', text: '100 mm' },
    ],
    correctAnswerId: 'p9-b',
  },
  {
    id: 'photography-10',
    topicId: 'photography',
    text: 'Wie sind die Tonwerte auf der horizontalen Achse eines Helligkeitshistogramms angeordnet?',
    answers: [
      { id: 'p10-a', text: 'Helle Tonwerte links, dunkle Tonwerte rechts' },
      { id: 'p10-b', text: 'Scharfe Bildbereiche links, unscharfe rechts' },
      { id: 'p10-c', text: 'Dunkle Tonwerte links, helle Tonwerte rechts' },
      { id: 'p10-d', text: 'Warme Farben links, kalte Farben rechts' },
    ],
    correctAnswerId: 'p10-c',
  },
];
