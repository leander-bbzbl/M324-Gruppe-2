import { useState } from 'react';
import './App.css';
import HypixelQuiz from './components/HypixelQuiz';
import LanaQuiz from './components/LanaQuiz';
import TopicCard from './components/TopicCard';
import { topics } from './data/topics';

function App() {
  const [page, setPage] = useState<'start' | 'questions'>('start');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const lanaSelected = selectedTopicId === 'lana-del-rey';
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

  if (page === 'questions' && hypixelSelected) {
    return <HypixelQuiz onBack={() => setPage('start')} />;
  }

  return (
    <main>
      <h1>Larpometer</h1>
      <p>Vier Themen. Zehn Fragen. Wie viel Larp steckt in dir?</p>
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
