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

export const hypixelQuestions: Question[] = [
  {
    id: 'hypixel-1',
    topicId: 'hypixel',
    text: 'Was ist in Hypixel Bedwars die Hauptaufgabe, damit gegnerische Teams nicht mehr respawnen können?',
    answers: [
      { id: 'h1-a', text: 'Das Bett des gegnerischen Teams abbauen' },
      { id: 'h1-b', text: 'Im gegnerischen Bett schlafen' },
      { id: 'h1-c', text: 'Möglichst viele Betten platzieren' },
      { id: 'h1-d', text: 'Schnell ein Bett finden' },
    ],
    correctAnswerId: 'h1-a',
  },
  {
    id: 'hypixel-2',
    topicId: 'hypixel',
    text: 'Welche Ressource spawnt in Hypixel Bedwars typischerweise auf der eigenen Insel bzw. den Inseln direkt am Start?',
    answers: [
      { id: 'h2-a', text: 'Diamond' },
      { id: 'h2-b', text: 'Iron' },
      { id: 'h2-c', text: 'Emerald' },
      { id: 'h2-d', text: 'Netherite' },
    ],
    correctAnswerId: 'h2-b',
  },
  {
    id: 'hypixel-3',
    topicId: 'hypixel',
    text: 'Wofür ist „Bridging“ im Modus wie Bedwars oder Skywars besonders wichtig?',
    answers: [
      {
        id: 'h3-a',
        text: 'Um Blöcke schnell und sicher über Abgründe zu anderen Inseln zu bauen',
      },
      {
        id: 'h3-b',
        text: 'Um im Lobby Menü zwischen verschiedenen Spielmodi zu wechseln',
      },
      {
        id: 'h3-c',
        text: 'Um Minions in Hypixel Skyblock automatisch aufzuladen',
      },
      {
        id: 'h3-d',
        text: 'Um im Chat private Nachrichten an Freunde zu senden',
      },
    ],
    correctAnswerId: 'h3-a',
  },
  {
    id: 'hypixel-4',
    topicId: 'hypixel',
    text: 'Was sind „Minions“ in Hypixel Skyblock?',
    answers: [
      {
        id: 'h4-a',
        text: 'Boss Gegner in den Dungeons, die seltene Waffen droppen',
      },
      {
        id: 'h4-b',
        text: 'Helfer auf der eigenen Insel, die automatisch Ressourcen abbauen, farmen oder sammeln',
      },
      {
        id: 'h4-c',
        text: 'Kosmetische Begleiter (Pets), die nur in der Lobby herumlaufen',
      },
      {
        id: 'h4-d',
        text: 'NPCs am Spawn, die tägliche Quests vergeben',
      },
    ],
    correctAnswerId: 'h4-b',
  },
  {
    id: 'hypixel-5',
    topicId: 'hypixel',
    text: 'Wo handeln Spieler in Hypixel Skyblock direkt miteinander für Items und Coins?',
    answers: [
      { id: 'h5-a', text: 'Im Auction House und über den Bazaar' },
      {
        id: 'h5-b',
        text: 'Nur über den regulären Minecraft Dorfbewohner Handel',
      },
      { id: 'h5-c', text: 'Ausschliesslich in der Bedwars Lobby' },
      { id: 'h5-d', text: 'Im Nether Portal der Startinsel' },
    ],
    correctAnswerId: 'h5-a',
  },
  {
    id: 'hypixel-6',
    topicId: 'hypixel',
    text: 'Welches Item in Hypixel Bedwars wird häufig genutzt, um einen schnellen Vorsprung über eine Lücke zu gewinnen?',
    answers: [
      { id: 'h6-a', text: 'Fireball' },
      { id: 'h6-b', text: 'Angel' },
      { id: 'h6-c', text: 'Verzauberter Goldapfel' },
      { id: 'h6-d', text: 'Eimer mit Milch' },
    ],
    correctAnswerId: 'h6-a',
  },
  {
    id: 'hypixel-7',
    topicId: 'hypixel',
    text: 'Was ist das Ziel in einer klassischen Runde Hypixel Skywars?',
    answers: [
      {
        id: 'h7-a',
        text: 'Als letzter Spieler oder letztes Team auf den schwebenden Inseln zu überleben',
      },
      {
        id: 'h7-b',
        text: 'Innerhalb von 5 Minuten das höchste Skill Level in Farming zu erreichen',
      },
      {
        id: 'h7-c',
        text: 'Alle versteckten Köpfe in der Hauptlobby einzusammeln',
      },
      {
        id: 'h7-d',
        text: 'Einen eigenen Shop auf dem Server zu eröffnen',
      },
    ],
    correctAnswerId: 'h7-a',
  },
  {
    id: 'hypixel-8',
    topicId: 'hypixel',
    text: 'Wofür steht „CPS“ im PvP Kontext auf Hypixel?',
    answers: [
      { id: 'h8-a', text: 'Clicks Per Second (Klicks pro Sekunde)' },
      { id: 'h8-b', text: 'Coins Per Server (Bilder Pro Sekunde)' },
      { id: 'h8-c', text: 'Combat Ping Speed (Kampf Geschwindigkeit)' },
      { id: 'h8-d', text: 'Critical Potion Stack (Trank Stapel)' },
    ],
    correctAnswerId: 'h8-a',
  },
  {
    id: 'hypixel-9',
    topicId: 'hypixel',
    text: 'Welche Währung bzw. welcher Wert wird in Hypixel Skyblock vor allem für Käufe im Bazaar oder Auction House genutzt?',
    answers: [
      { id: 'h9-a', text: 'Coins' },
      { id: 'h9-b', text: 'Gems' },
      { id: 'h9-c', text: 'Karma' },
      { id: 'h9-d', text: 'Mystery Dust' },
    ],
    correctAnswerId: 'h9-a',
  },
  {
    id: 'hypixel-10',
    topicId: 'hypixel',
    text: 'Welcher dieser Spielmodi gehört zum bekannten Angebot von Hypixel?',
    answers: [
      { id: 'h10-a', text: 'Murder Mystery' },
      { id: 'h10-b', text: 'Counter Strike 2' },
      { id: 'h10-c', text: 'Apex Legends' },
      { id: 'h10-d', text: 'League of Legends' },
    ],
    correctAnswerId: 'h10-a',
  },
];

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
