import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Target, Award, Activity, Calendar, Mic } from 'lucide-react';

export default function Analytics({ setView, streak, wordsLearned, attempts = 0, daysActive = 0 }) {
  const quizzesTaken = streak; 
  const accuracy = attempts > 0 ? Math.round((wordsLearned / attempts) * 100) : 0;

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        staggerChildren: 0.1
      }
    },
    exit: { opacity: 0, scale: 0.95 }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="glass-panel"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{ display: 'flex', flexDirection: 'column', minHeight: '60vh' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <button onClick={() => setView('dashboard')} style={{ background: 'transparent', color: 'var(--text-primary)' }}>
          <ArrowLeft size={24} />
        </button>
        <h2 style={{ fontSize: '1.25rem', marginLeft: '1rem' }}>Your Progress Analytics</h2>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Accuracy Progress Ring */}
        <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0' }}>
          <div style={{ position: 'relative', width: '200px', height: '200px' }}>
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              {/* Background Circle */}
              <circle 
                cx="50" cy="50" r="40" 
                fill="transparent" 
                stroke="rgba(255,255,255,0.1)" 
                strokeWidth="8" 
              />
              {/* Progress Circle */}
              <motion.circle 
                cx="50" cy="50" r="40" 
                fill="transparent" 
                stroke="var(--primary-color)" 
                strokeWidth="8" 
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 251.2" }}
                animate={{ strokeDasharray: `${(accuracy / 100) * 251.2} 251.2` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{accuracy}%</span>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Accuracy</span>
            </div>
          </div>
        </motion.div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Activity size={32} color="var(--secondary-color)" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{quizzesTaken}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Quizzes Taken</p>
          </motion.div>
          
          <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Award size={32} color="var(--primary-color)" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{wordsLearned}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Words Mastered</p>
          </motion.div>

          <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Mic size={32} color="#a855f7" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{attempts}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Attempts</p>
          </motion.div>

          <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Calendar size={32} color="#ec4899" style={{ marginBottom: '0.5rem' }} />
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{daysActive}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Days Active</p>
          </motion.div>
        </div>

        <motion.div variants={itemVariants} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Target size={32} color="#f59e0b" />
          <div>
            <h3 style={{ fontSize: '1.125rem', color: 'var(--text-primary)' }}>Performance Summary</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {quizzesTaken === 0 
                ? "Take a quiz to start tracking your progress!"
                : accuracy >= 80 
                  ? "Outstanding pronunciation! You are mastering these words quickly." 
                  : accuracy >= 50 
                    ? "Good job! Keep practicing your pronunciation to improve your accuracy."
                    : "Keep trying! Consistent practice will help you nail these pronunciations."}
            </p>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
