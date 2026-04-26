import React from 'react';
import { useGameStore } from '../store/useGameStore';
import { ArrowLeft } from 'lucide-react';

const SKINS = [
  { id: 'default', name: 'NEON BLUE', cost: 0, color: '#00f3ff' },
  { id: 'red', name: 'CRIMSON', cost: 100, color: '#ff003c' },
  { id: 'green', name: 'EMERALD', cost: 100, color: '#00ff66' },
  { id: 'gold', name: 'PRIME', cost: 500, color: '#ffaa00' },
];

export const Shop: React.FC = () => {
  const { setScreen, coins, unlockedSkins, equippedSkin, unlockSkin, equipSkin } = useGameStore();

  return (
    <div className="screen-container" style={{ justifyContent: 'flex-start' }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        width: '100%', 
        marginBottom: '20px',
        paddingTop: 'env(safe-area-inset-top, 0px)',
        justifyContent: 'space-between'
      }}>
        <button 
          onClick={() => setScreen('MENU')}
          style={{ background: 'transparent', border: 'none', color: 'var(--player-color)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={24} />
        </button>
        
        <h2 className="title-font neon-text-purple" style={{ fontSize: '1.5rem' }}>MARKET</h2>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ color: '#ffaa00', textShadow: '0 0 10px #ffaa00', fontSize: '1.2rem' }}>★</span>
          <span className="title-font" style={{ fontSize: '1rem' }}>{coins}</span>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '12px',
        width: '100%',
        overflowY: 'auto',
        paddingBottom: '20px'
      }}>
        {SKINS.map(skin => {
          const isUnlocked = unlockedSkins.includes(skin.id);
          const isEquipped = equippedSkin === skin.id;

          return (
            <div
              key={skin.id}
              style={{
                borderRadius: '16px',
                border: `2px solid ${isEquipped ? skin.color : 'var(--wall-border)'}`,
                background: 'rgba(26, 27, 46, 0.4)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                boxShadow: isEquipped ? `0 0 15px ${skin.color}20` : 'none',
              }}
            >
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                background: skin.color,
                boxShadow: `0 0 15px ${skin.color}80`,
                marginBottom: '12px'
              }} />
              
              <h3 className="title-font" style={{ fontSize: '0.8rem', marginBottom: '12px', textAlign: 'center' }}>{skin.name}</h3>

              {isEquipped ? (
                <button className="neon-btn" disabled style={{ fontSize: '0.7rem', padding: '6px', borderColor: skin.color, color: skin.color, maxWidth: 'none' }}>
                   EQUIPPED
                </button>
              ) : isUnlocked ? (
                <button 
                  className="neon-btn" 
                  onClick={() => equipSkin(skin.id)}
                  style={{ fontSize: '0.7rem', padding: '6px', borderColor: 'var(--text-secondary)', color: 'var(--text-primary)', maxWidth: 'none' }}
                >
                  EQUIP
                </button>
              ) : (
                <button 
                  className="neon-btn" 
                  onClick={() => unlockSkin(skin.id, skin.cost)}
                  disabled={coins < skin.cost}
                  style={{ 
                    fontSize: '0.7rem', padding: '6px', 
                    borderColor: coins >= skin.cost ? '#ffaa00' : 'var(--wall-border)',
                    color: coins >= skin.cost ? '#ffaa00' : 'var(--text-secondary)',
                    maxWidth: 'none'
                  }}
                >
                  {skin.cost} ★
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
