import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

function SlotMachine({ students, extractCount, isSpinning, onSpinComplete, secretQueue, setSecretQueue }) {
  const [displayNames, setDisplayNames] = useState([]);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (!isSpinning) return;

    setIsDone(false);
    
    // Determine the actual winners first
    let winners = [];
    const newSecretQueue = [...secretQueue];
    
    // First, fill from secret queue
    while (winners.length < extractCount && newSecretQueue.length > 0) {
      const secretId = newSecretQueue.shift();
      const secretStudent = students.find(s => s.id === secretId);
      if (secretStudent && !winners.find(w => w.id === secretId)) {
        winners.push(secretStudent);
      }
    }
    
    // Update the secret queue state
    setSecretQueue(newSecretQueue);

    // Fill the rest randomly
    const availableStudents = students.filter(s => !winners.find(w => w.id === s.id));
    // Shuffle
    const shuffled = [...availableStudents].sort(() => 0.5 - Math.random());
    
    while (winners.length < extractCount && shuffled.length > 0) {
      winners.push(shuffled.pop());
    }

    // Animation logic
    let tickCount = 0;
    const maxTicks = 40; // Total number of ticks for the animation
    let currentInterval = 50;

    const tick = () => {
      tickCount++;
      
      if (tickCount >= maxTicks) {
        // Animation finished
        setDisplayNames(winners);
        setIsDone(true);
        triggerConfetti();
        
        setTimeout(() => {
          onSpinComplete(winners);
        }, 1000);
        return;
      }

      // Generate random names for the rolling effect
      const tempNames = [];
      for (let i = 0; i < extractCount; i++) {
        const randomStudent = students[Math.floor(Math.random() * students.length)];
        tempNames.push(randomStudent ? randomStudent : { name: '...' });
      }
      setDisplayNames(tempNames);

      // Slow down the interval over time
      if (tickCount > maxTicks * 0.6) {
        currentInterval += 20;
      }

      setTimeout(tick, currentInterval);
    };

    // Start ticking
    setTimeout(tick, currentInterval);

  }, [isSpinning, extractCount, students, secretQueue]); // Do not include onSpinComplete to avoid infinite loop

  const triggerConfetti = () => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FF6B6B', '#4ECDC4', '#FFE66D']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  if (!isSpinning && !isDone && displayNames.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', width: '100%', minHeight: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ color: '#b2bec3', fontSize: '2rem' }}>준비 완료! 버튼을 눌러주세요.</h2>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', width: '100%' }}>
      <AnimatePresence>
        {displayNames.map((student, index) => (
          <motion.div
            key={`${isDone ? 'done' : 'spin'}-${index}`}
            initial={isDone ? { scale: 0.5, opacity: 0 } : false}
            animate={isDone ? { scale: 1, opacity: 1, y: [0, -20, 0] } : {}}
            transition={{ type: 'spring', bounce: 0.5, duration: 0.8, delay: isDone ? index * 0.1 : 0 }}
            className="glass-panel"
            style={{
              padding: '30px',
              minWidth: '200px',
              textAlign: 'center',
              backgroundColor: isDone ? 'var(--white)' : 'rgba(255,255,255,0.4)',
              border: isDone ? '4px solid var(--primary)' : '1px solid var(--glass-border)',
              boxShadow: isDone ? '0 10px 25px rgba(255, 107, 107, 0.4)' : '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
              transform: isSpinning ? 'scale(0.98)' : 'scale(1)'
            }}
          >
            <h2 style={{ 
              fontSize: '2.5rem', 
              margin: 0, 
              color: isDone ? 'var(--text)' : '#636e72',
              filter: !isDone ? 'blur(1px)' : 'none'
            }}>
              {student.name}
            </h2>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default SlotMachine;
