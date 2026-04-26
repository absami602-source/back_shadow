import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { Play, Settings, ShoppingCart, Trophy } from 'lucide-react';

export const MainMenu: React.FC = () => {
  const setScreen = useGameStore((state) => state.setScreen);
  const coins = useGameStore((state) => state.coins);

  return (
    <div className="screen-container">
      <div style={{ position: 'absolute', top: 'env(safe-area-inset-top, 20px)', right: '20px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ color: '#ffaa00', textShadow: '0 0 10px #ffaa00', fontSize: '1.2rem' }}>★</span>
        <span className="title-font" style={{ fontSize: '1rem' }}>{coins}</span>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 className="title-font neon-text-blue" style={{ fontSize: 'clamp(2.5rem, 10vw, 4rem)', lineHeight: '1.1' }}>
          SHADOW<br/><span className="neon-text-purple">COPY</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem', letterSpacing: '4px', textTransform: 'uppercase' }}>
          Time is your only ally
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', alignItems: 'center' }}>
        <button className="neon-btn" onClick={() => setScreen('LEVEL_SELECT')}>
          <Play size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> START MISSION
        </button>
        <button className="neon-btn purple" onClick={() => setScreen('SHOP')}>
          <ShoppingCart size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> EQUIPMENT
        </button>
        
        <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '280px' }}>
          <button className="neon-btn" style={{ flex: 1, padding: '12px' }}>
            <Trophy size={20} />
          </button>
          <button className="neon-btn" style={{ flex: 1, padding: '12px' }}>
            <Settings size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
