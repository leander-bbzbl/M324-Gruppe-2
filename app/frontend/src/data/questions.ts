export interface Answer {
  id: string;
  text: string;
}

/**
 * Angaben einer Frage. Alle Themen verwenden dieses Format.
 * - id: eindeutige Kennung der Frage
 * - topicId: Thema, zu dem die Frage gehört
 * - text: Fragetext
 * - answers: Antwortmöglichkeiten
 * - correctAnswerId: id der richtigen Antwort
 *
 * Die Songliste ist die Ausnahme: dort gibt es keine Auswahlantworten.
 */
export interface Question {
  id: string;
  topicId: string;
  text: string;
  answers: Answer[];
  correctAnswerId: string;
}

export interface SongListQuestion {
  id: string;
  topicId: string;
  kind: 'song-list';
  text: string;
  requiredCount: number;
}

export type LanaQuestion = Question | SongListQuestion;

export function isSongListQuestion(
  question: LanaQuestion
): question is SongListQuestion {
  return 'kind' in question && question.kind === 'song-list';
}

export const lanaDelReyQuestions: LanaQuestion[] = [
  {
    id: 'ldr-7',
    topicId: 'lana-del-rey',
    kind: 'song-list',
    text: 'Liste 10 Lana Del Rey Songs auf. Keine Features und ohne Summertime Sadness und Ultraviolence.',
    requiredCount: 10,
  },
  {
    id: 'ldr-1',
    topicId: 'lana-del-rey',
    text: 'Mit welchem Album wurde sie bekannt?',
    answers: [
      { id: 'ldr1-a', text: 'Ultraviolence' },
      { id: 'ldr1-b', text: 'Born to Die' },
      { id: 'ldr1-c', text: 'Honeymoon' },
      { id: 'ldr1-d', text: 'Lust for Life' },
    ],
    correctAnswerId: 'ldr1-b',
  },
  {
    id: 'ldr-2',
    topicId: 'lana-del-rey',
    text: 'Mit welchem dieser Artists hatte sie keinen Collab?',
    answers: [
      { id: 'ldr2-a', text: 'A$AP Rocky' },
      { id: 'ldr2-b', text: 'The Weeknd' },
      { id: 'ldr2-c', text: 'Taylor Swift' },
      { id: 'ldr2-d', text: 'Lorde' },
    ],
    correctAnswerId: 'ldr2-d',
  },
  {
    id: 'ldr-3',
    topicId: 'lana-del-rey',
    text: 'Beende die Lyrics: „You just need to remember“',
    answers: [
      { id: 'ldr3-a', text: "Everybody knows it, it's a fact" },
      { id: 'ldr3-b', text: "I will love you 'til the end of time" },
      { id: 'ldr3-c', text: 'Oh baby we met in December' },
      { id: 'ldr3-d', text: "I'll be waiting for you no matter what" },
    ],
    correctAnswerId: 'ldr3-b',
  },
  {
    id: 'ldr-4',
    topicId: 'lana-del-rey',
    text: 'Bester Part aus Summertime Sadness?',
    answers: [
      { id: 'ldr4-a', text: '1:27' },
      { id: 'ldr4-b', text: '2:12' },
      { id: 'ldr4-c', text: '3:50' },
      { id: 'ldr4-d', text: '2:50' },
    ],
    correctAnswerId: 'ldr4-d',
  },
  {
    id: 'ldr-5',
    topicId: 'lana-del-rey',
    text: 'In welchem Jahr wurde Born to Die released?',
    answers: [
      { id: 'ldr5-a', text: '2008' },
      { id: 'ldr5-b', text: '2012' },
      { id: 'ldr5-c', text: '2015' },
      { id: 'ldr5-d', text: '2011' },
    ],
    correctAnswerId: 'ldr5-b',
  },
  {
    id: 'ldr-6',
    topicId: 'lana-del-rey',
    text: 'Welcher dieser Titel ist kein Song?',
    answers: [
      { id: 'ldr6-a', text: 'Sweet Like Cinnamon' },
      { id: 'ldr6-b', text: 'Love Song' },
      { id: 'ldr6-c', text: 'Heroin' },
      { id: 'ldr6-d', text: 'The Blackest Day' },
    ],
    correctAnswerId: 'ldr6-a',
  },
  {
    id: 'ldr-8',
    topicId: 'lana-del-rey',
    text: 'Unter welchem Künstlernamen veröffentlichte Lana Musik, bevor sie zu Lana Del Rey wurde?',
    answers: [
      { id: 'ldr8-a', text: 'May Jailer' },
      { id: 'ldr8-b', text: 'Sophia Lindner' },
      { id: 'ldr8-c', text: 'Jane Summer' },
      { id: 'ldr8-d', text: 'Olivia Moreau' },
    ],
    correctAnswerId: 'ldr8-a',
  },
  {
    id: 'ldr-9',
    topicId: 'lana-del-rey',
    text: 'Auf welchem Album befinden sich die Songs Guns and Roses, Old Money und Sad Girl?',
    answers: [
      { id: 'ldr9-a', text: 'Born to Die' },
      { id: 'ldr9-b', text: 'Ultraviolence' },
      { id: 'ldr9-c', text: 'Honeymoon' },
      { id: 'ldr9-d', text: 'Blue Banisters' },
    ],
    correctAnswerId: 'ldr9-b',
  },
  {
    id: 'ldr-10',
    topicId: 'lana-del-rey',
    text: 'Welcher Song von Norman Fucking Rockwell! hat eine Laufzeit von über neun Minuten?',
    answers: [
      { id: 'ldr10-a', text: 'How to disappear' },
      { id: 'ldr10-b', text: 'The Next Best American Record' },
      { id: 'ldr10-c', text: 'Bartender' },
      { id: 'ldr10-d', text: 'Venice Bitch' },
    ],
    correctAnswerId: 'ldr10-d',
  },
];
export const exampleQuestion: Question = {
  id: 'gym-example',
  topicId: 'gym',
  text: 'Was bedeutet PR im Gym?',
  answers: [
    {
      id: 'personal-record',
      text: 'Personal Record, die persönliche Bestleistung',
    },
    {
      id: 'protein-riegel',
      text: 'Protein-Riegel, die Pflichtmahlzeit nach dem Training',
    },
    {
      id: 'push-repeat',
      text: 'Push Repeat, jede Übung zweimal hintereinander',
    },
    { id: 'pre-run', text: 'Pre-Run, das Aufwärmen auf dem Laufband' },
  ],
  correctAnswerId: 'personal-record',
};
