import {
  acceptedLanaSongs,
  excludedLanaSongs,
  type CatalogSong,
  type ExcludedSong,
} from './lanaSongs.ts';

export type SongMatchResult =
  | { status: 'empty' }
  | { status: 'accepted'; songId: string; title: string }
  | { status: 'excluded'; title: string; reason: ExcludedSong['reason'] }
  | { status: 'ambiguous' }
  | { status: 'unknown' };

interface RankedSong {
  song: CatalogSong;
  distance: number;
  unique: boolean;
}

export function normalizeTitle(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(left: string, right: string): number {
  if (left === right) {
    return 0;
  }
  if (left.length === 0) {
    return right.length;
  }
  if (right.length === 0) {
    return left.length;
  }

  const previous = new Array<number>(right.length + 1);
  const current = new Array<number>(right.length + 1);

  for (let column = 0; column <= right.length; column += 1) {
    previous[column] = column;
  }

  for (let row = 1; row <= left.length; row += 1) {
    current[0] = row;
    for (let column = 1; column <= right.length; column += 1) {
      const cost = left[row - 1] === right[column - 1] ? 0 : 1;
      const insert = current[column - 1] + 1;
      const remove = previous[column] + 1;
      const replace = previous[column - 1] + cost;
      current[column] = Math.min(insert, remove, replace);
    }
    for (let column = 0; column <= right.length; column += 1) {
      previous[column] = current[column];
    }
  }

  return previous[right.length];
}

function maxTypoDistance(length: number): number {
  if (length <= 5) {
    return 0;
  }
  if (length <= 12) {
    return 1;
  }
  return 2;
}

function titlesOf(song: CatalogSong): string[] {
  return [song.title, ...(song.aliases ?? [])].map(normalizeTitle);
}

function bestMatch(
  normalized: string,
  songs: CatalogSong[]
): RankedSong | null {
  let bestSong: CatalogSong | null = null;
  let bestDistance = Infinity;
  let unique = true;

  for (const song of songs) {
    const distance = titlesOf(song).reduce((smallest, title) => {
      const next = title === normalized ? 0 : levenshtein(normalized, title);
      return Math.min(smallest, next);
    }, Infinity);

    if (distance < bestDistance) {
      bestSong = song;
      bestDistance = distance;
      unique = true;
    } else if (distance === bestDistance) {
      unique = false;
    }
  }

  if (!bestSong || bestDistance === Infinity) {
    return null;
  }

  return { song: bestSong, distance: bestDistance, unique };
}

function isCloseEnough(normalized: string, ranked: RankedSong): boolean {
  return ranked.unique && ranked.distance <= maxTypoDistance(normalized.length);
}

export function matchSongTitle(input: string): SongMatchResult {
  const normalized = normalizeTitle(input);
  if (!normalized) {
    return { status: 'empty' };
  }

  const banned = excludedLanaSongs.find(
    (song) =>
      song.reason === 'banned' &&
      titlesOf(song).some((title) => normalized.includes(title))
  );
  if (banned) {
    return { status: 'excluded', title: banned.title, reason: 'banned' };
  }

  const accepted = bestMatch(normalized, acceptedLanaSongs);
  const features = bestMatch(
    normalized,
    excludedLanaSongs.filter((song) => song.reason === 'feature')
  );

  if (accepted?.distance === 0) {
    return {
      status: 'accepted',
      songId: accepted.song.id,
      title: accepted.song.title,
    };
  }

  if (features?.distance === 0) {
    return {
      status: 'excluded',
      title: features.song.title,
      reason: 'feature',
    };
  }

  const acceptedOk = accepted ? isCloseEnough(normalized, accepted) : false;
  const featureOk = features ? isCloseEnough(normalized, features) : false;

  if (
    featureOk &&
    features &&
    (!acceptedOk || features.distance < accepted!.distance)
  ) {
    return {
      status: 'excluded',
      title: features.song.title,
      reason: 'feature',
    };
  }

  if (
    acceptedOk &&
    accepted &&
    (!featureOk || accepted.distance < features!.distance)
  ) {
    return {
      status: 'accepted',
      songId: accepted.song.id,
      title: accepted.song.title,
    };
  }

  if (
    (accepted &&
      !accepted.unique &&
      accepted.distance <= maxTypoDistance(normalized.length)) ||
    (acceptedOk && featureOk)
  ) {
    return { status: 'ambiguous' };
  }

  return { status: 'unknown' };
}
