import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Dashboard from './components/Dashboard';
import Quiz from './components/Quiz';
import SuggestWord from './components/SuggestWord';
import Analytics from './components/Analytics';

function App() {
  const [view, setView] = useState('dashboard');
  const [streak, setStreak] = useState(0);
  const [wordsLearned, setWordsLearned] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [daysActive, setDaysActive] = useState(0);

  // Load stats from localStorage on mount
  useEffect(() => {
    const savedStreak = localStorage.getItem('vocabStreak');
    const savedWords = localStorage.getItem('vocabWordsLearned');
    const savedAttempts = localStorage.getItem('vocabAttempts');
    const savedDaysActive = localStorage.getItem('vocabDaysActive');
    const lastActiveDate = localStorage.getItem('vocabLastActiveDate');

    if (savedStreak) setStreak(parseInt(savedStreak, 10));
    if (savedWords) setWordsLearned(parseInt(savedWords, 10));
    if (savedAttempts) setAttempts(parseInt(savedAttempts, 10));

    let currentDaysActive = savedDaysActive ? parseInt(savedDaysActive, 10) : 0;
    const today = new Date().toDateString();
    
    if (lastActiveDate !== today) {
      currentDaysActive += 1;
      localStorage.setItem('vocabLastActiveDate', today);
      localStorage.setItem('vocabDaysActive', currentDaysActive.toString());
    }
    setDaysActive(currentDaysActive);
  }, []);

  const updateStats = (newWordsLearned, newAttempts = 0) => {
    const nextStreak = streak + 1;
    const nextWords = wordsLearned + newWordsLearned;
    const nextAttempts = attempts + newAttempts;
    setStreak(nextStreak);
    setWordsLearned(nextWords);
    setAttempts(nextAttempts);
    
    localStorage.setItem('vocabStreak', nextStreak.toString());
    localStorage.setItem('vocabWordsLearned', nextWords.toString());
    localStorage.setItem('vocabAttempts', nextAttempts.toString());
  };

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {view === 'dashboard' && (
          <Dashboard key="dash" setView={setView} streak={streak} wordsLearned={wordsLearned} />
        )}
        {view === 'quiz' && (
          <Quiz key="quiz" setView={setView} updateStats={updateStats} />
        )}
        {view === 'suggest' && (
          <SuggestWord key="suggest" setView={setView} />
        )}
        {view === 'analytics' && (
          <Analytics key="analytics" setView={setView} streak={streak} wordsLearned={wordsLearned} attempts={attempts} daysActive={daysActive} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
