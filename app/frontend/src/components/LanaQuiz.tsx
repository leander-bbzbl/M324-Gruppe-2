import { useState } from 'react';
import { matchSongTitle } from '../data/matchSong';
import {
  isSongListQuestion,
  lanaDelReyQuestions,
  type SongListQuestion,
} from '../data/questions';

interface LanaQuizProps {
  onBack: () => void;
}

interface SongListAnswerProps {
  question: SongListQuestion;
  onReadyChange: (ready: boolean) => void;
}

function songMessage(
  result: ReturnType<typeof matchSongTitle>,
  requiredCount: number,
  acceptedCount: number
): string {
  if (result.status === 'empty') {
    return 'Bitte einen Song eintippen.';
  }
  if (result.status === 'excluded' && result.reason === 'banned') {
    return 'Summertime Sadness und Ultraviolence zählen nicht.';
  }
  if (result.status === 'excluded') {
    return 'Features zählen nicht.';
  }
  if (result.status === 'ambiguous') {
    return 'Bitte genauer schreiben, der Titel ist nicht eindeutig.';
  }
  if (result.status === 'unknown') {
    return 'Diesen Titel kenne ich nicht.';
  }
  if (acceptedCount >= requiredCount) {
    return `${requiredCount} Songs erkannt.`;
  }
  return `Erkannt: ${result.title}`;
}

function SongListAnswer({ question, onReadyChange }: SongListAnswerProps) {
  const [draft, setDraft] = useState('');
  const [accepted, setAccepted] = useState<{ id: string; title: string }[]>([]);
  const [message, setMessage] = useState<string | null>(null);
  const done = accepted.length >= question.requiredCount;

  function submitSong() {
    if (done) {
      return;
    }

    const result = matchSongTitle(draft);
    if (result.status === 'accepted') {
      if (accepted.some((song) => song.id === result.songId)) {
        setMessage('Diesen Song hast du schon genannt.');
        setDraft('');
        return;
      }

      const next = [...accepted, { id: result.songId, title: result.title }];
      setAccepted(next);
      setDraft('');
      setMessage(songMessage(result, question.requiredCount, next.length));
      if (next.length >= question.requiredCount) {
        onReadyChange(true);
      }
      return;
    }

    setMessage(songMessage(result, question.requiredCount, accepted.length));
  }

  return (
    <div>
      <form
        className="song-form"
        onSubmit={(event) => {
          event.preventDefault();
          submitSong();
        }}
      >
        <label className="song-label" htmlFor="lana-song">
          Song eintippen
        </label>
        <input
          id="lana-song"
          className="song-input"
          value={draft}
          autoComplete="off"
          disabled={done}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button type="submit" className="text-button" disabled={done}>
          Absenden
        </button>
      </form>
      <p className="answer-status" role="status">
        {accepted.length} / {question.requiredCount}
        {message ? `. ${message}` : ''}
      </p>
      {accepted.length > 0 && (
        <ul className="recognized-songs">
          {accepted.map((song) => (
            <li key={song.id}>{song.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function LanaQuiz({ onBack }: LanaQuizProps) {
  const [index, setIndex] = useState(0);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
  const [songReady, setSongReady] = useState(false);
  const question = lanaDelReyQuestions[index];
  const isLast = index === lanaDelReyQuestions.length - 1;
  const canContinue = isSongListQuestion(question)
    ? songReady
    : selectedAnswerId !== null;

  function goNext() {
    if (isLast) {
      onBack();
      return;
    }
    setSelectedAnswerId(null);
    setSongReady(false);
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
      <h1 className="brand">Larpometer</h1>
      <p>Lana Del Rey</p>
      <p className="question-progress">
        Frage {index + 1} von {lanaDelReyQuestions.length}
      </p>
      <section className="question" aria-label="Frage">
        <h2>{question.text}</h2>
        {isSongListQuestion(question) ? (
          <SongListAnswer
            key={question.id}
            question={question}
            onReadyChange={setSongReady}
          />
        ) : (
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
        )}
      </section>
      {!isSongListQuestion(question) && selectedAnswerId !== null && (
        <p className="answer-status" role="status">
          Antwort gewählt.
        </p>
      )}
      <div className="actions">
        <button
          type="button"
          className="text-button"
          disabled={!canContinue}
          onClick={continueQuiz}
        >
          {isLast ? 'Zur Startseite' : 'Weiter'}
        </button>
        {isSongListQuestion(question) && !songReady && (
          <button
            type="button"
            className="text-button secondary"
            onClick={goNext}
          >
            Aufgeben
          </button>
        )}
        <button
          type="button"
          className="text-button secondary"
          onClick={onBack}
        >
          Abbrechen
        </button>
      </div>
    </main>
  );
}

export default LanaQuiz;
