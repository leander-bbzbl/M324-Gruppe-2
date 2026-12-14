import assert from 'node:assert/strict';
import test from 'node:test';
import { matchSongTitle } from '../src/data/matchSong.ts';

test('Leere Eingaben und reine Satzzeichen gelten nicht als Song', () => {
  for (const input of ['', ' \t\n ', '!!!']) {
    assert.deepEqual(matchSongTitle(input), { status: 'empty' }, input);
  }
});

test('Songtitel werden trotz Schreibweise und Satzzeichen erkannt', () => {
  assert.deepEqual(matchSongTitle('  V\u00cdDEO   GAMES!!!  '), {
    status: 'accepted',
    songId: 'video-games',
    title: 'Video Games',
  });
});

test('Aliase liefern denselben Song statt einer zweiten Song-ID', () => {
  const expected = {
    status: 'accepted',
    songId: 'a-and-w',
    title: 'A&W',
  };

  for (const input of ['A&W', 'AW', 'A and W']) {
    assert.deepEqual(matchSongTitle(input), expected, input);
  }
});

test('Eindeutige kleine Tippfehler werden bei langen Titeln toleriert', () => {
  assert.deepEqual(matchSongTitle('Video Gamez'), {
    status: 'accepted',
    songId: 'video-games',
    title: 'Video Games',
  });
  assert.deepEqual(matchSongTitle('Chemtrails Ovar the Country Clab'), {
    status: 'accepted',
    songId: 'chemtrails-over-the-country-club',
    title: 'Chemtrails Over the Country Club',
  });
});

test('Unbekannte Titel und zu starke Abweichungen werden nicht akzeptiert', () => {
  for (const input of ['Not a Lana song', 'Lov', 'Video Gaxzz']) {
    assert.deepEqual(matchSongTitle(input), { status: 'unknown' }, input);
  }
});

test('Verbotene Songs bleiben auch mit Zusatz im Titel ausgeschlossen', () => {
  assert.deepEqual(matchSongTitle('Summertime Sadness (remix)'), {
    status: 'excluded',
    title: 'Summertime Sadness',
    reason: 'banned',
  });
  assert.deepEqual(matchSongTitle('ULTRAVIOLENCE!!!'), {
    status: 'excluded',
    title: 'Ultraviolence',
    reason: 'banned',
  });
});

test('Gast-Features werden auch mit Alias oder Tippfehler ausgeschlossen', () => {
  assert.deepEqual(
    matchSongTitle('Snow On The Beach (feat. More Lana Del Rey)'),
    {
      status: 'excluded',
      title: 'Snow On The Beach',
      reason: 'feature',
    }
  );
  assert.deepEqual(matchSongTitle('Prizoner'), {
    status: 'excluded',
    title: 'Prisoner',
    reason: 'feature',
  });
});
