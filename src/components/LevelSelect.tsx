import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { ArrowLeft, Lock, Star } from 'lucide-react';

export const LevelSelect: React.FC = () => {
  const { levels, setScreen, setCurrentLevel } = useGameStore();

  const levelList = Object.values(levels);

  return (
    <div className="screen-container" style={{ justifyContent: 'flex-start' }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        width: '100%', 
        marginBottom: '30px',
        paddingTop: 'env(safe-area-inset-top, 0px)'
      }}>
        <button 
          onClick={() => setScreen('MENU')}
          style={{ background: 'transparent', border: 'none', color: 'var(--player-color)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="title-font neon-text-blue" style={{ margin: '0 auto', fontSize: '1.5rem' }}>SELECT MISSION</h2>
        <div style={{ width: '32px' }}></div>
      </div>

      <div className="level-grid">
        {levelList.map(level => (
          <button
            key={level.id}
            disabled={!level.unlocked}
            onClick={() => setCurrentLevel(level.id)}
            style={{
              aspectRatio: '1',
              borderRadius: '12px',
              border: `2px solid ${level.unlocked ? 'var(--player-color)' : 'var(--wall-border)'}`,
              background: level.unlocked ? 'rgba(0, 243, 255, 0.05)' : 'rgba(26, 27, 46, 0.3)',
              color: level.unlocked ? 'white' : 'var(--text-secondary)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: level.unlocked ? 'pointer' : 'not-allowed',
              boxShadow: level.unlocked ? '0 0 10px var(--player-glow)' : 'none',
              transition: 'all 0.2s ease',
              padding: '8px'
            }}
          >
            {level.unlocked ? (
              <>
                <span className="title-font" style={{ fontSize: '1.2rem' }}>{level.id}</span>
                <div style={{ display: 'flex', gap: '1px', marginTop: '4px' }}>
                  {[1, 2, 3].map(star => (
                    <Star 
                      key={star} 
                      size={10} 
                      fill={star <= level.stars ? '#ffaa00' : 'transparent'} 
                      color={star <= level.stars ? '#ffaa00' : 'rgba(255, 255, 255, 0.2)'} 
                    />
                  ))}
                </div>
              </>
            ) : (
              <Lock size={20} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
