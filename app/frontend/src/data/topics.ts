export interface Topic {
  id: string;
  name: string;
  description: string;
}

export const topics: Topic[] = [
  {
    id: 'lana-del-rey',
    name: 'Lana Del Rey',
    description:
      'Songs, Alben und Lyrics. Weisst du wirklich, wovon du bei Lana Del Rey sprichst?',
  },
  {
    id: 'hypixel',
    name: 'Hypixel',
    description:
      'Der bekannteste Minecraft-Server mit Bedwars, Skyblock und Co. Bist du ein echter Spieler oder nur ein Mitläufer?',
  },
  {
    id: 'detective-conan',
    name: 'Detektiv Conan',
    description:
      'Ein Anime über einen Detektiv, der in einen Kinderkörper geschrumpft wurde. Weisst du genug über die Serie?',
  },
  {
    id: 'photography',
    name: 'Photography',
    description:
      'Blende, Belichtungszeit und ISO. Kennst du dich mit Kameras aus oder hast du nur einen Filter drauf?',
  },
];
