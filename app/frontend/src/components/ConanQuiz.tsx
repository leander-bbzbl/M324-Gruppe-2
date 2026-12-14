import { useState } from 'react';
import { detectiveConanQuestions } from '../data/questions';

interface ConanQuizProps {
    onBack: () => void;
}

function ConanQuiz({ onBack }: ConanQuizProps) {
    const [index, setIndex] = useState(0);
    const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
    const question = detectiveConanQuestions[index];
    const isLast = index === detectiveConanQuestions.length - 1;
    const canContinue = selectedAnswerId !== null;

    function goNext() {
        if (isLast) {
            onBack();
            return;
        }
        setSelectedAnswerId(null);
        setIndex((current) => current + 1);
    }

    function continueQuiz() {
        if (!canContinue) {
            return;
        }
        goNext();
    }

    return (
        <main>
            <h1>Larpometer</h1>
            <p>Detektiv Conan</p>
            <p className="question-progress">
                Frage {index + 1} von {detectiveConanQuestions.length}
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
                disabled={!canContinue}
                onClick={continueQuiz}
            >
                {isLast ? 'Zur Startseite' : 'Weiter'}
            </button>
            <button type="button" className="text-button secondary" onClick={onBack}>
                Abbrechen
            </button>
        </main>
    );
}

export default ConanQuiz;