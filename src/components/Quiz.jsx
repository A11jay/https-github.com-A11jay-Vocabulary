import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, XCircle, Mic, MicOff, ArrowLeft } from 'lucide-react';
import vocabData from '../data/vocabulary.json';

export default function Quiz({ setView, updateStats }) {
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isAnsweredCorrectly, setIsAnsweredCorrectly] = useState(false);
  const [quizAttempts, setQuizAttempts] = useState(0);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Generate 5 random words for the daily quiz
    const shuffled = [...vocabData].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5);
    setQuestions(selected);
  }, []);

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(c => c + 1);
      setFeedback(null);
      setIsAnsweredCorrectly(false);
    } else {
      setIsFinished(true);
      updateStats(score, quizAttempts);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      return;
    }
    if (isAnsweredCorrectly) {
       return; // Already got it right
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser doesn't support speech recognition. Try Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsRecording(true);
      setFeedback({ type: 'info', text: 'Listening...' });
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.toLowerCase().replace(/[.,!?]/g, '');
      const currentWord = questions[currentIdx].word.toLowerCase();
      
      setQuizAttempts(a => a + 1);
      
      if (transcript.includes(currentWord)) {
        setFeedback({ type: 'success', text: `Excellent! I heard "${currentWord}".` });
        if (!isAnsweredCorrectly) {
          setScore(s => s + 1);
          setIsAnsweredCorrectly(true);
        }
      } else {
        setFeedback({ type: 'error', text: `I heard "${transcript}". Try again!` });
      }
      setIsRecording(false);
    };

    recognition.onerror = () => {
      setIsRecording(false);
      setFeedback({ type: 'error', text: 'Error recognizing speech. Try again.' });
    };

    recognition.onend = () => setIsRecording(false);

    recognition.start();
  };

  if (questions.length === 0) return <div>Loading...</div>;

  if (isFinished) {
    return (
      <motion.div className="glass-panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Voice Quiz Complete!</h2>
        <div style={{ fontSize: '4rem', fontWeight: 'bold', color: 'var(--primary-color)', marginBottom: '1rem' }}>
          {score} / 5
        </div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Great job practicing your pronunciation today!</p>
        <button className="btn-primary" onClick={() => setView('dashboard')}>
          Back to Dashboard
        </button>
      </motion.div>
    );
  }

  const q = questions[currentIdx];

  return (
    <motion.div 
      className="glass-panel"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      style={{ display: 'flex', flexDirection: 'column', minHeight: '60vh' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <button onClick={() => setView('dashboard')} style={{ background: 'transparent', color: 'var(--text-primary)', marginRight: '1rem' }}>
             <ArrowLeft size={24} />
          </button>
          <span>Question {currentIdx + 1} of 5</span>
        </div>
        <span>Score: {score}</span>
      </div>

      <div style={{ textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.875rem' }}>
          Pronounce this word:
        </p>
        <h2 style={{ fontSize: '3.5rem', fontWeight: '700', letterSpacing: '2px', color: 'var(--primary-color)', marginBottom: '1rem' }}>
          {q.word}
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', marginBottom: '3rem', maxWidth: '80%' }}>
          Hint: {q.definition}
        </p>

        <button 
          onClick={toggleRecording}
          disabled={isAnsweredCorrectly}
          style={{ 
            background: isRecording ? '#ef4444' : (isAnsweredCorrectly ? 'var(--secondary-color)' : 'rgba(255,255,255,0.1)'), 
            color: 'white', 
            padding: '2rem', 
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: `2px solid ${isRecording ? '#ef4444' : 'var(--primary-color)'}`,
            transition: 'all 0.3s',
            cursor: isAnsweredCorrectly ? 'default' : 'pointer',
            boxShadow: isRecording ? '0 0 20px rgba(239, 68, 68, 0.5)' : '0 0 20px rgba(0,0,0,0.2)'
          }}
        >
          {isRecording ? <Mic size={48} /> : (isAnsweredCorrectly ? <CheckCircle size={48} /> : <MicOff size={48} />)}
        </button>

        {feedback && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ 
              marginTop: '2rem', 
              padding: '0.75rem 1.5rem', 
              borderRadius: '0.5rem', 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              background: feedback.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : feedback.type === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.1)',
              color: feedback.type === 'success' ? 'var(--secondary-color)' : feedback.type === 'error' ? '#ef4444' : 'var(--text-primary)'
            }}
          >
            {feedback.type === 'success' && <CheckCircle size={20} />}
            {feedback.type === 'error' && <XCircle size={20} />}
            <span style={{ fontSize: '1.125rem' }}>{feedback.text}</span>
          </motion.div>
        )}
      </div>

      <motion.div style={{ marginTop: '2rem', textAlign: 'right' }}>
        <button className="btn-primary" onClick={handleNext} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2rem' }}>
          {currentIdx === questions.length - 1 ? 'Finish' : (isAnsweredCorrectly ? 'Next' : 'Skip')} <ArrowRight size={20} />
        </button>
      </motion.div>
    </motion.div>
  );
}
