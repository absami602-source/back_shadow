import React, { useEffect, useRef, useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { Engine } from '../game/Engine';
import { Joystick } from './Joystick';
import { Pause, Star } from 'lucide-react';

export const GameUI: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const { currentLevelId, setScreen, completeLevel, addCoins, coins } = useGameStore();
  
  const [gameState, setGameState] = useState<'PLAYING' | 'PAUSED' | 'GAMEOVER' | 'VICTORY'>('PLAYING');
  const [finalTime, setFinalTime] = useState(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const engine = new Engine(canvasRef.current);
    engineRef.current = engine;
    
    engine.onGameOver = () => setGameState('GAMEOVER');
    engine.onVictory = (time) => {
      setFinalTime(time);
      setGameState('VICTORY');
      
      let stars = 1;
      if (time < 15) stars = 3;
      else if (time < 25) stars = 2;
      
      completeLevel(currentLevelId, stars, time);
      addCoins(stars * 10);
    };

    engine.loadLevel(currentLevelId);
    engine.start();

    return () => {
      engine.dispose();
    };
  }, [currentLevelId]);

  const handlePause = () => {
    if (gameState === 'PLAYING') {
      engineRef.current?.stop();
      setGameState('PAUSED');
    }
  };

  const handleResume = () => {
    if (gameState === 'PAUSED') {
      engineRef.current?.start();
      setGameState('PLAYING');
    }
  };

  const handleRetry = () => {
    setGameState('PLAYING');
    engineRef.current?.loadLevel(currentLevelId);
    engineRef.current?.start();
  };

  const handleMenu = () => {
    engineRef.current?.stop();
    setScreen('LEVEL_SELECT');
  };

  const handleNext = () => {
    // For now just go back to level select
    setScreen('LEVEL_SELECT');
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden', background: '#050508' }}>
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      
      {/* Mobile HUD */}
      <div className="hud-container">
        <div className="hud-item">
          <button 
            className="neon-btn" 
            onClick={handlePause}
            style={{ width: '48px', height: '48px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px' }}
          >
            <Pause size={20} />
          </button>
        </div>
        <div className="hud-item" style={{ textAlign: 'right' }}>
          <div className="title-font neon-text-blue" style={{ fontSize: '0.8rem', opacity: 0.8 }}>MISSION {currentLevelId}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'flex-end' }}>
            <span style={{ color: '#ffaa00', textShadow: '0 0 10px #ffaa00' }}>★</span>
            <span className="title-font" style={{ fontSize: '1.1rem' }}>{coins}</span>
          </div>
        </div>
      </div>

      {gameState === 'PLAYING' && <Joystick />}

      {/* Overlay Screens */}
      {gameState !== 'PLAYING' && (
        <div className="screen-container" style={{ background: 'rgba(5, 5, 8, 0.85)', backdropFilter: 'blur(8px)' }}>
          <div className="neon-container" style={{ textAlign: 'center' }}>
            {gameState === 'PAUSED' && (
              <>
                <h2 className="title-font neon-text-blue" style={{ fontSize: '2rem', marginBottom: '30px' }}>STASIS</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <button className="neon-btn" onClick={handleResume}>RESUME</button>
                  <button className="neon-btn" onClick={handleRetry}>RESTART</button>
                  <button className="neon-btn purple" onClick={handleMenu}>QUIT</button>
                </div>
              </>
            )}

            {gameState === 'GAMEOVER' && (
              <>
                <h2 className="title-font" style={{ fontSize: '2rem', marginBottom: '10px', color: '#ff003c', textShadow: '0 0 10px #ff003c' }}>FAILED</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '0.9rem' }}>DESYNC DETECTED</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <button className="neon-btn" onClick={handleRetry}>RETRY</button>
                  <button className="neon-btn purple" onClick={handleMenu}>MENU</button>
                </div>
              </>
            )}

            {gameState === 'VICTORY' && (
              <>
                <h2 className="title-font neon-text-blue" style={{ fontSize: '2rem', marginBottom: '10px' }}>COMPLETE</h2>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
                  {[1, 2, 3].map(s => (
                    <Star key={s} size={24} fill={finalTime < (40 - s * 10) ? '#ffaa00' : 'transparent'} color="#ffaa00" />
                  ))}
                </div>
                <p className="title-font" style={{ marginBottom: '30px' }}>TIME: {finalTime}s</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <button className="neon-btn" onClick={handleNext}>NEXT MISSION</button>
                  <button className="neon-btn purple" onClick={handleMenu}>MAP</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
