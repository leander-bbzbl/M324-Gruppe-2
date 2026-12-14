import { useState } from 'react';
import './App.css';
import HypixelQuiz from './components/HypixelQuiz';
import noLimitLarp from './assets/no-limit-to-the-larp.png';
import LanaQuiz from './components/LanaQuiz';
import ConanQuiz from './components/ConanQuiz';
import TopicCard from './components/TopicCard';
import { topics } from './data/topics';

function App() {
  const [page, setPage] = useState<'start' | 'questions'>('start');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const lanaSelected = selectedTopicId === 'lana-del-rey';
  const conanSelected = selectedTopicId === 'detective-conan';
  const hypixelSelected = selectedTopicId === 'hypixel';

  if (page === 'questions' && lanaSelected) {
    return (
      <LanaQuiz
        onBack={() => {
          setPage('start');
        }}
      />
    );
  }

    if (page === 'questions' && conanSelected) {
        return (
            <ConanQuiz
                onBack={() => {
                    setPage('start');
                }}
            />
        );
    }

  if (page === 'questions' && hypixelSelected) {
    return <HypixelQuiz onBack={() => setPage('start')} />;
  }

  return (
    <main className="start">
      <div className="start-hero">
        <header className="start-header">
          <p className="kicker">Ungefähr wissenschaftlich</p>
          <h1 className="brand">Larpometer</h1>
          <p className="lede">
            Vier Themen. Zehn Fragen. Wie viel Larp steckt in dir?
          </p>
        </header>
        <figure className="poster">
          <div className="poster-sheet">
            <img
              src={noLimitLarp}
              alt="Basketballspieler mit herausgestreckter Zunge. Darunter steht: There's no limit to the Larp."
            />
          </div>
        </figure>
      </div>
      <section className="topic-grid" aria-label="Themen">
        {topics.map((topic) => (
          <TopicCard
            key={topic.id}
            topic={topic}
            selected={topic.id === selectedTopicId}
            onSelect={setSelectedTopicId}
          />
        ))}
      </section>
      <button
        type="button"
        className="text-button"
        disabled={!lanaSelected && !hypixelSelected}
        onClick={() => setPage('questions')}
      >
        Zur Fragen-Seite
      </button>
    </main>
  );
}

export default App;
