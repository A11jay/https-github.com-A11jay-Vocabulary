import React from 'react';
import { BookOpen, Brain, TrendingUp, Lightbulb, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard({ setView, streak, wordsLearned }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-panel"
    >
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <img src="/logo.png" alt="VocabMaster AI Logo" style={{ width: '100px', height: '100px', borderRadius: '24px', marginBottom: '1rem', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' }} />
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          VocabMaster AI
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Elevate your English with daily practice.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '1rem', textAlign: 'center' }}>
          <TrendingUp size={32} color="var(--secondary-color)" style={{ margin: '0 auto 0.5rem' }} />
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>{streak} Days</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Current Streak</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '1rem', textAlign: 'center' }}>
          <BookOpen size={32} color="var(--primary-color)" style={{ margin: '0 auto 0.5rem' }} />
          <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)' }}>{wordsLearned}</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Words Mastered</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button 
          className="btn-primary" 
          onClick={() => setView('quiz')}
          style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
        >
          <Brain size={24} />
          Start Daily Quiz
        </button>
        <button 
          className="btn-outline" 
          onClick={() => setView('suggest')}
          style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
        >
          <Lightbulb size={24} color="var(--primary-color)" />
          Learn New Words
        </button>
        <button 
          className="btn-outline" 
          onClick={() => setView('analytics')}
          style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
        >
          <BarChart2 size={24} color="var(--secondary-color)" />
          View Analytics
        </button>
      </div>
    </motion.div>
  );
}
