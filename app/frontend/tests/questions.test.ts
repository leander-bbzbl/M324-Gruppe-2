import assert from 'node:assert/strict';
import test from 'node:test';
import { hypixelQuestions } from '../src/data/hypixel.ts';
import {
  isSongListQuestion,
  lanaDelReyQuestions,
  type Question,
} from '../src/data/questions.ts';
import { topics } from '../src/data/topics.ts';

function assertChoiceQuestions(questions: Question[], topicId: string) {
  assert.ok(questions.length > 0, topicId);
  assert.equal(
    new Set(questions.map((question) => question.id)).size,
    questions.length,
    topicId
  );
  assert.equal(
    new Set(questions.map((question) => question.text.trim())).size,
    questions.length,
    topicId
  );

  const answerIds = questions.flatMap((question) =>
    question.answers.map((answer) => answer.id)
  );
  assert.equal(new Set(answerIds).size, answerIds.length, topicId);

  for (const question of questions) {
    assert.equal(question.topicId, topicId, question.id);
    assert.equal(question.answers.length, 4, question.id);
    assert.equal(
      question.answers.filter(
        (answer) => answer.id === question.correctAnswerId
      ).length,
      1,
      `${question.id}: Die Lösung muss genau einer Antwort entsprechen`
    );
    for (const answer of question.answers) {
      assert.ok(answer.text.trim(), `${question.id}: ${answer.id}`);
    }
  }
}

test('Hypixel hat zehn gültige Auswahlfragen zum registrierten Thema', () => {
  assert.ok(topics.some((topic) => topic.id === 'hypixel'));
  assert.equal(hypixelQuestions.length, 10);
  assertChoiceQuestions(hypixelQuestions, 'hypixel');
});

test('Lana Del Rey hat eine Songliste und neun Auswahlfragen', () => {
  assert.ok(topics.some((topic) => topic.id === 'lana-del-rey'));
  assert.equal(lanaDelReyQuestions.length, 10);
  assert.equal(
    new Set(lanaDelReyQuestions.map((question) => question.id)).size,
    lanaDelReyQuestions.length
  );

  const songLists = lanaDelReyQuestions.filter(isSongListQuestion);
  const choices = lanaDelReyQuestions.filter(
    (question) => !isSongListQuestion(question)
  );

  assert.equal(songLists.length, 1);
  assert.equal(songLists[0]?.requiredCount, 10);
  assert.equal(songLists[0]?.topicId, 'lana-del-rey');
  assertChoiceQuestions(choices, 'lana-del-rey');
});

test('isSongListQuestion erkennt nur die Songliste', () => {
  const songList = lanaDelReyQuestions.find(isSongListQuestion);
  const choice = lanaDelReyQuestions.find(
    (question) => !isSongListQuestion(question)
  );
  assert.ok(songList);
  assert.ok(choice);
  assert.equal(isSongListQuestion(songList), true);
  assert.equal(isSongListQuestion(choice), false);
});
