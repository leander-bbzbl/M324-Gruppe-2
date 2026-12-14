import assert from 'node:assert/strict';
import test from 'node:test';
import { photographyQuestions } from '../src/data/photography.ts';
import { topics } from '../src/data/topics.ts';

test('Photography hat zehn unterschiedliche Fragen zum registrierten Thema', () => {
  assert.ok(topics.some((topic) => topic.id === 'photography'));
  assert.equal(photographyQuestions.length, 10);
  assert.equal(
    new Set(photographyQuestions.map((question) => question.id)).size,
    photographyQuestions.length
  );
  assert.equal(
    new Set(photographyQuestions.map((question) => question.text.trim())).size,
    photographyQuestions.length
  );

  for (const question of photographyQuestions) {
    assert.ok(question.id.trim(), 'Die Frage braucht eine ID');
    assert.ok(question.text.trim(), question.id);
    assert.equal(question.topicId, 'photography', question.id);
  }
});

test('Jede Frage hat vier unterschiedliche Antworten und eine gültige Lösung', () => {
  const answerIds = photographyQuestions.flatMap((question) =>
    question.answers.map((answer) => answer.id)
  );
  assert.equal(new Set(answerIds).size, answerIds.length);

  for (const question of photographyQuestions) {
    assert.equal(question.answers.length, 4, question.id);
    assert.equal(
      new Set(
        question.answers.map((answer) => answer.text.trim().toLowerCase())
      ).size,
      question.answers.length,
      question.id
    );
    assert.equal(
      question.answers.filter(
        (answer) => answer.id === question.correctAnswerId
      ).length,
      1,
      `${question.id}: Die Lösung muss genau einer Antwort entsprechen`
    );

    for (const answer of question.answers) {
      assert.ok(answer.id.trim(), question.id);
      assert.ok(answer.text.trim(), `${question.id}: ${answer.id}`);
    }
  }
});
