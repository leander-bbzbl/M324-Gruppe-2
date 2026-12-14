import assert from 'node:assert/strict';
import test from 'node:test';
import {
  levenshtein,
  matchSongTitle,
  normalizeTitle,
} from '../src/data/matchSong.ts';

test('normalizeTitle ignoriert Grossschreibung, Akzente und Satzzeichen', () => {
  assert.equal(normalizeTitle('  Vidéo Games! '), 'video games');
  assert.equal(normalizeTitle("There's Nothing"), 'theres nothing');
  assert.equal(normalizeTitle('A&W'), 'a and w');
});

test('levenshtein zählt Einfügen, Löschen und Ersetzen', () => {
  assert.equal(levenshtein('video', 'video'), 0);
  assert.equal(levenshtein('video', 'vido'), 1);
  assert.equal(levenshtein('', 'lana'), 4);
});

test('ein bekannter Lana-Song wird trotz Tippfehler erkannt', () => {
  assert.deepEqual(matchSongTitle('Video Games'), {
    status: 'accepted',
    songId: 'video-games',
    title: 'Video Games',
  });
  assert.deepEqual(matchSongTitle('vido games'), {
    status: 'accepted',
    songId: 'video-games',
    title: 'Video Games',
  });
});

test('Aliasse zählen als derselbe Song', () => {
  const result = matchSongTitle('Ocean Blvd');
  assert.equal(result.status, 'accepted');
  assert.equal(
    result.status === 'accepted' ? result.title : '',
    "Did You Know That There's a Tunnel Under Ocean Blvd"
  );

  const alias = matchSongTitle('AW');
  assert.equal(alias.status, 'accepted');
  assert.equal(alias.status === 'accepted' ? alias.title : '', 'A&W');
});

test('Summertime Sadness und Ultraviolence sind ausgeschlossen', () => {
  assert.deepEqual(matchSongTitle('  SUMMERTIME SADNESS '), {
    status: 'excluded',
    title: 'Summertime Sadness',
    reason: 'banned',
  });
  assert.deepEqual(matchSongTitle('Ultraviolence'), {
    status: 'excluded',
    title: 'Ultraviolence',
    reason: 'banned',
  });
});

test('Features zählen nicht als eigene Songs', () => {
  assert.deepEqual(matchSongTitle('Snow On The Beach'), {
    status: 'excluded',
    title: 'Snow On The Beach',
    reason: 'feature',
  });
  assert.deepEqual(matchSongTitle('Prisoner'), {
    status: 'excluded',
    title: 'Prisoner',
    reason: 'feature',
  });
});

test('leere Eingabe und unbekannte Titel bleiben ohne Treffer', () => {
  assert.deepEqual(matchSongTitle('   '), { status: 'empty' });
  assert.deepEqual(matchSongTitle('All Too Well'), { status: 'unknown' });
});
