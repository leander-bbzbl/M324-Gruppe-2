export interface CatalogSong {
  id: string;
  title: string;
  aliases?: string[];
}

export interface ExcludedSong extends CatalogSong {
  reason: 'banned' | 'feature';
}

type SongEntry = string | { title: string; aliases: string[] };

function slug(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function catalog(entries: SongEntry[]): CatalogSong[] {
  const songs = entries.map((entry) => {
    const title = typeof entry === 'string' ? entry : entry.title;
    const aliases = typeof entry === 'string' ? undefined : entry.aliases;
    return {
      id: slug(title),
      title,
      ...(aliases ? { aliases } : {}),
    };
  });

  const ids = new Set<string>();
  for (const song of songs) {
    if (ids.has(song.id)) {
      throw new Error(`Doppelte Song-Id: ${song.id}`);
    }
    ids.add(song.id);
  }

  return songs;
}

/**
 * Eigene Lana-Del-Rey-Songs, chronologisch nach Veröffentlichung.
 * Summertime Sadness, Ultraviolence und Gast-Features sind nicht enthalten.
 * Dieselbe Nummer steht nur einmal, auch wenn sie auf mehreren EPs liegt.
 */
const acceptedEntries: SongEntry[] = [
  'Blizzard',
  'You, Mister',
  'Junky Pride',
  'Move',
  "There's Nothing to Be Sorry About",
  'More Mountains',
  'In Wendy',
  'Out with a Bang',
  { title: 'Peace', aliases: ['All You Need'] },
  'Bad Disease',
  'For You',
  'Wait',
  {
    title: 'How Do You Know Me So Well',
    aliases: ["I'm Indebted to You"],
  },
  'Try Tonight',
  'Dear Elliot',
  'Drive By',
  'Aviation',
  { title: 'For K', aliases: ['Sirens'] },
  { title: 'Next to Me', aliases: ['River Road'] },
  'A Star for Nick',
  'My Momma',
  'Westbound',
  'Pretty Baby',
  'Find My Own Way',
  'Pride',
  'Birds of a Feather',
  'Elvis',
  'Axl Rose Husband',
  'Disco',
  'Money Hunny',
  'Get Drunk',
  'Jimmy Gnecco',
  'Ruby',
  'Kill Kill',
  'Queen of the Gas Station',
  'Oh Say Can You See',
  {
    title: 'Gramma',
    aliases: ['Blue Ribbon Sparkler Trailer Heaven'],
  },
  { title: 'For K Part 2', aliases: ['Rehab', 'For K, Pt. 2'] },
  'Jump',
  'Mermaid Motel',
  'Raise Me Up (Mississippi South)',
  'Pawn Shop Blues',
  'Brite Lites',
  'Put Me In a Movie',
  'Smarty',
  'Yayo',
  'Born to Die',
  'Off to the Races',
  'Blue Jeans',
  'Video Games',
  'Diet Mountain Dew',
  'National Anthem',
  'Dark Paradise',
  'Radio',
  'Carmen',
  'Million Dollar Man',
  'This Is What Makes Us Girls',
  'Without You',
  'Lolita',
  'Lucky Ones',
  'Ride',
  'American',
  'Cola',
  'Body Electric',
  'Blue Velvet',
  'Gods and Monsters',
  'Bel Air',
  'Burning Desire',
  'Cruel World',
  'Shades of Cool',
  'Brooklyn Baby',
  'West Coast',
  'Sad Girl',
  'Pretty When You Cry',
  'Money Power Glory',
  'Fucked My Way Up to the Top',
  'Old Money',
  'The Other Woman',
  'Black Beauty',
  { title: 'Guns and Roses', aliases: ['Guns N Roses', "Guns 'n' Roses"] },
  'Florida Kilos',
  'Is This Happiness',
  'Flipside',
  'Honeymoon',
  'Music to Watch Boys To',
  'Terrence Loves You',
  'God Knows I Tried',
  'High by the Beach',
  'Freak',
  'Art Deco',
  'Burnt Norton',
  'Religion',
  'Salvatore',
  'The Blackest Day',
  '24',
  'Swan Song',
  "Don't Let Me Be Misunderstood",
  'Love',
  'Lust for Life',
  '13 Beaches',
  'Cherry',
  'White Mustang',
  'Summer Bummer',
  'Groupie Love',
  'In My Feelings',
  'Coachella - Woodstock in My Mind',
  'God Bless America - And All the Beautiful Women in It',
  'When the World Was at War We Kept Dancing',
  'Beautiful People Beautiful Problems',
  'Tomorrow Never Came',
  'Heroin',
  'Change',
  'Get Free',
  'Norman Fucking Rockwell',
  'Mariners Apartment Complex',
  'Venice Bitch',
  'Fuck It I Love You',
  "Doin' Time",
  'Love Song',
  'Cinnamon Girl',
  'How to Disappear',
  'California',
  'The Next Best American Record',
  'The Greatest',
  'Bartender',
  'Happiness Is a Butterfly',
  {
    title:
      'hope is a dangerous thing for a woman like me to have - but i have it',
    aliases: ['hope is a dangerous thing'],
  },
  'White Dress',
  'Chemtrails Over the Country Club',
  'Tulsa Jesus Freak',
  'Let Me Love You Like a Woman',
  'Wild at Heart',
  'Dark But Just a Game',
  'Not All Who Wander Are Lost',
  'Yosemite',
  'Breaking Up Slowly',
  'Dance Till We Die',
  'For Free',
  'Text Book',
  'Blue Banisters',
  'Arcadia',
  'Interlude - The Trio',
  'Black Bathing Suit',
  'If You Lie Down With Me',
  'Beautiful',
  'Violets for Roses',
  'Dealer',
  'Thunder',
  { title: 'Wildflower Wildfire', aliases: ['Wildfire Wildflower'] },
  'Nectar of the Gods',
  'Living Legend',
  'Cherry Blossom',
  'Sweet Carolina',
  'The Grants',
  {
    title: "Did You Know That There's a Tunnel Under Ocean Blvd",
    aliases: ['Ocean Blvd', 'Tunnel Under Ocean Blvd'],
  },
  'Sweet',
  { title: 'A&W', aliases: ['AW', 'A and W'] },
  'Judah Smith Interlude',
  'Candy Necklace',
  'Jon Batiste Interlude',
  'Kintsugi',
  'Fingertips',
  'Paris, Texas',
  {
    title:
      "Grandfather please stand on the shoulders of my father while he's deep-sea fishing",
    aliases: ['Grandfather'],
  },
  'Let the Light In',
  'Margaret',
  'Fishtail',
  'Peppers',
  { title: 'Taco Truck x VB', aliases: ['Taco Truck'] },
  'Looking for America',
  'Summertime The Gershwin Version',
];

const bannedEntries: SongEntry[] = ['Summertime Sadness', 'Ultraviolence'];

const featureEntries: SongEntry[] = [
  'Prisoner',
  'Stargirl Interlude',
  "Don't Call Me Angel",
  {
    title: 'Snow On The Beach',
    aliases: ['Snow On The Beach (feat. More Lana Del Rey)'],
  },
  'Secret Life',
  'Wait For Life',
  "Buddy's Rendezvous",
  'God Save Our Young Blood',
  'Hallucinogenics',
  'Blue Madonna',
  'Riverside',
  'Suburban House',
  'Life Lesson',
  'Alma Mater',
  'Delicious',
  'Big Spender',
  'My Bitch',
  'Moi Je Joue',
  'Dayglo Reflection',
  "Lover's Fate",
  'Living With Myself',
  'You Must Love Me',
  'Ghetto Baby',
  'Break My Fall',
  'Party Monster',
  'Woman',
  'Live My Life',
];

export const acceptedLanaSongs = catalog(acceptedEntries);

export const excludedLanaSongs: ExcludedSong[] = [
  ...catalog(bannedEntries).map((song) => ({
    ...song,
    reason: 'banned' as const,
  })),
  ...catalog(featureEntries).map((song) => ({
    ...song,
    reason: 'feature' as const,
  })),
];
