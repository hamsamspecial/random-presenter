import React from 'react';
import { motion, useAnimation } from 'framer-motion';

function Lever({ onPull }) {
  const controls = useAnimation();

  const handleDragEnd = (event, info) => {
    // If the lever is dragged down sufficiently
    if (info.offset.y > 50) {
      // Trigger the stop action
      onPull();
      // Animate it back up after a short delay
      setTimeout(() => {
        controls.start({ y: 0, transition: { type: 'spring', bounce: 0.5 } });
      }, 500);
    } else {
      // Snap back to top if not pulled far enough
      controls.start({ y: 0, transition: { type: 'spring', bounce: 0.5 } });
    }
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '10px',
      marginTop: '20px'
    }}>
      <h3 style={{ color: 'var(--primary)', textShadow: '1px 1px 0px rgba(0,0,0,0.1)' }}>
        ⬇️ 레버를 아래로 당겨서 멈추세요! ⬇️
      </h3>
      <div style={{
        width: '60px',
        height: '150px',
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderRadius: '30px',
        border: '3px solid var(--glass-border)',
        boxShadow: 'inset 0 4px 10px rgba(0,0,0,0.1)',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        padding: '5px'
      }}>
        <motion.div
          drag="y"
          dragConstraints={{ top: 0, bottom: 90 }}
          dragElastic={0.1}
          onDragEnd={handleDragEnd}
          animate={controls}
          style={{
            width: '50px',
            height: '50px',
            backgroundColor: '#ff4757',
            borderRadius: '50%',
            cursor: 'grab',
            boxShadow: '0 4px 15px rgba(255, 71, 87, 0.5)',
            border: '2px solid white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ cursor: 'grabbing' }}
        >
          <div style={{ width: '20px', height: '4px', backgroundColor: 'white', borderRadius: '2px' }} />
        </motion.div>
      </div>
    </div>
  );
}

export default Lever;
