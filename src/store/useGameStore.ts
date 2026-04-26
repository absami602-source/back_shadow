import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ScreenState = 'MENU' | 'LEVEL_SELECT' | 'GAME' | 'SHOP' | 'SETTINGS';

export interface LevelData {
  id: number;
  unlocked: boolean;
  stars: number; // 0-3
  bestTime: number; // in seconds, 0 if not completed
}

interface GameState {
  currentScreen: ScreenState;
  currentLevelId: number;
  coins: number;
  levels: Record<number, LevelData>;
  equippedSkin: string;
  equippedTrail: string;
  unlockedSkins: string[];
  unlockedTrails: string[];
  
  // Actions
  setScreen: (screen: ScreenState) => void;
  setCurrentLevel: (id: number) => void;
  addCoins: (amount: number) => void;
  spendCoins: (amount: number) => boolean;
  completeLevel: (id: number, stars: number, time: number) => void;
  unlockSkin: (skinId: string, cost: number) => boolean;
  equipSkin: (skinId: string) => void;
  unlockTrail: (trailId: string, cost: number) => boolean;
  equipTrail: (trailId: string) => void;
  resetProgress: () => void;
}

const initialLevels: Record<number, LevelData> = {
  1: { id: 1, unlocked: true, stars: 0, bestTime: 0 },
  2: { id: 2, unlocked: false, stars: 0, bestTime: 0 },
  3: { id: 3, unlocked: false, stars: 0, bestTime: 0 },
  4: { id: 4, unlocked: false, stars: 0, bestTime: 0 },
  5: { id: 5, unlocked: false, stars: 0, bestTime: 0 },
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      currentScreen: 'MENU',
      currentLevelId: 1,
      coins: 0,
      levels: initialLevels,
      equippedSkin: 'default',
      equippedTrail: 'default',
      unlockedSkins: ['default'],
      unlockedTrails: ['default'],
      
      setScreen: (screen) => set({ currentScreen: screen }),
      
      setCurrentLevel: (id) => set({ currentLevelId: id, currentScreen: 'GAME' }),
      
      addCoins: (amount) => set((state) => ({ coins: state.coins + amount })),
      
      spendCoins: (amount) => {
        const { coins } = get();
        if (coins >= amount) {
          set({ coins: coins - amount });
          return true;
        }
        return false;
      },
      
      completeLevel: (id, stars, time) => set((state) => {
        const level = state.levels[id];
        const newStars = Math.max(level?.stars || 0, stars);
        const newTime = level?.bestTime ? Math.min(level.bestTime, time) : time;
        
        const newLevels = {
          ...state.levels,
          [id]: { ...level, stars: newStars, bestTime: newTime },
        };
        
        // Unlock next level if exists
        if (state.levels[id + 1]) {
          newLevels[id + 1] = { ...state.levels[id + 1], unlocked: true };
        }
        
        return { levels: newLevels };
      }),
      
      unlockSkin: (skinId, cost) => {
        const state = get();
        if (state.unlockedSkins.includes(skinId)) return true;
        if (state.spendCoins(cost)) {
          set({ unlockedSkins: [...state.unlockedSkins, skinId] });
          return true;
        }
        return false;
      },
      
      equipSkin: (skinId) => {
        if (get().unlockedSkins.includes(skinId)) {
          set({ equippedSkin: skinId });
        }
      },
      
      unlockTrail: (trailId, cost) => {
        const state = get();
        if (state.unlockedTrails.includes(trailId)) return true;
        if (state.spendCoins(cost)) {
          set({ unlockedTrails: [...state.unlockedTrails, trailId] });
          return true;
        }
        return false;
      },
      
      equipTrail: (trailId) => {
        if (get().unlockedTrails.includes(trailId)) {
          set({ equippedTrail: trailId });
        }
      },
      
      resetProgress: () => set({
        coins: 0,
        levels: initialLevels,
        equippedSkin: 'default',
        equippedTrail: 'default',
        unlockedSkins: ['default'],
        unlockedTrails: ['default'],
      }),
    }),
    {
      name: 'shadow-copy-storage',
      partialize: (state) => ({
        coins: state.coins,
        levels: state.levels,
        equippedSkin: state.equippedSkin,
        equippedTrail: state.equippedTrail,
        unlockedSkins: state.unlockedSkins,
        unlockedTrails: state.unlockedTrails,
      }),
    }
  )
);
