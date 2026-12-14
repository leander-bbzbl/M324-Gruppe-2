import { useState } from 'react';
import { hypixelQuestions } from '../data/hypixel';

interface HypixelQuizProps {
  onBack: () => void;
}

function HypixelQuiz({ onBack }: HypixelQuizProps) {
  const [index, setIndex] = useState(0);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
  const question = hypixelQuestions[index];
  const isLast = index === hypixelQuestions.length - 1;

  function goNext() {
    if (isLast) {
      onBack();
      return;
    }
    setSelectedAnswerId(null);
    setIndex((current) => current + 1);
  }

  return (
    <main>
      <h1>Larpometer</h1>
      <p>Hypixel</p>
      <p className="question-progress">
        Frage {index + 1} von {hypixelQuestions.length}
      </p>
      <section className="question" aria-label="Frage">
        <h2>{question.text}</h2>
        <div className="answer-list" role="group" aria-label="Antworten">
          {question.answers.map((answer) => (
            <button
              key={answer.id}
              type="button"
              className={
                answer.id === selectedAnswerId ? 'answer selected' : 'answer'
              }
              aria-pressed={answer.id === selectedAnswerId}
              onClick={() => setSelectedAnswerId(answer.id)}
            >
              {answer.text}
            </button>
          ))}
        </div>
      </section>
      {selectedAnswerId !== null && (
        <p className="answer-status" role="status">
          Antwort gewählt.
        </p>
      )}
      <button
        type="button"
        className="text-button"
        disabled={selectedAnswerId === null}
        onClick={goNext}
      >
        {isLast ? 'Zur Startseite' : 'Weiter'}
      </button>
      <button type="button" className="text-button secondary" onClick={onBack}>
        Abbrechen
      </button>
    </main>
  );
}

export default HypixelQuiz;
