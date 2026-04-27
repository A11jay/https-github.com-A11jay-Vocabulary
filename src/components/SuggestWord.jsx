import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Volume2, ArrowRight, ArrowLeft, Mic, MicOff, CheckCircle, XCircle } from 'lucide-react';
import vocabData from '../data/vocabulary.json';

export default function SuggestWord({ setView }) {
  const [currentWord, setCurrentWord] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    pickRandomWord();
  }, []);

  const pickRandomWord = () => {
    const randomIdx = Math.floor(Math.random() * vocabData.length);
    setCurrentWord(vocabData[randomIdx]);
    setFeedback(null);
  };

  const pronounceWord = () => {
    if (!currentWord) return;
    const utterance = new SpeechSynthesisUtterance(currentWord.word);
    utterance.lang = 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      return;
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
      const word = currentWord.word.toLowerCase();
      
      if (transcript.includes(word)) {
        setFeedback({ type: 'success', text: `Excellent! I heard "${word}".` });
      } else {
        setFeedback({ type: 'error', text: `I heard "${transcript}". Try again!` });
      }
      setIsRecording(false);
    };

    recognition.onerror = () => {
      setIsRecording(false);
      setFeedback({ type: 'error', text: 'Error recognizing speech.' });
    };

    recognition.onend = () => setIsRecording(false);

    recognition.start();
  };

  if (!currentWord) return null;

  return (
    <motion.div 
      className="glass-panel"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <button onClick={() => setView('dashboard')} style={{ background: 'transparent', color: 'var(--text-primary)' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 style={{ fontSize: '1.25rem', marginLeft: '1rem' }}>Word of the Day</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>
            {currentWord.word}
          </h1>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              onClick={pronounceWord} 
              style={{ background: 'var(--primary-color)', padding: '0.75rem', borderRadius: '50%', color: 'white', border: 'none', cursor: 'pointer', display: 'flex' }}
              title="Pronounce"
            >
              <Volume2 size={24} />
            </button>
            <button 
              onClick={toggleRecording} 
              style={{ background: isRecording ? '#ef4444' : 'rgba(255,255,255,0.1)', padding: '0.75rem', borderRadius: '50%', color: 'white', border: 'none', cursor: 'pointer', display: 'flex', transition: 'background 0.2s' }}
              title="Practice Pronunciation"
            >
              {isRecording ? <Mic size={24} /> : <MicOff size={24} />}
            </button>
          </div>
        </div>

        {feedback && (
          <div style={{ 
            marginBottom: '1rem', 
            padding: '0.5rem 1rem', 
            borderRadius: '0.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            background: feedback.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : feedback.type === 'error' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255,255,255,0.1)',
            color: feedback.type === 'success' ? 'var(--secondary-color)' : feedback.type === 'error' ? '#ef4444' : 'var(--text-primary)'
          }}>
            {feedback.type === 'success' && <CheckCircle size={18} />}
            {feedback.type === 'error' && <XCircle size={18} />}
            <span>{feedback.text}</span>
          </div>
        )}
        
        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '2rem', fontStyle: 'italic' }}>
          {currentWord.definition}
        </p>

        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '1rem', width: '100%', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--secondary-color)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Example</h3>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-primary)' }}>
            "{currentWord.example}"
          </p>
        </div>

        {currentWord.synonyms && currentWord.synonyms.length > 0 && (
          <div style={{ width: '100%', textAlign: 'left', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Synonyms:</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {currentWord.synonyms.map((syn, idx) => (
                <span key={idx} style={{ background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.875rem' }}>
                  {syn}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <button 
        className="btn-primary" 
        onClick={pickRandomWord}
        style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
      >
        Next Word <ArrowRight size={20} />
      </button>
    </motion.div>
  );
}
