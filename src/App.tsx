import { useGameStore } from './store/useGameStore';
import { MainMenu } from './components/MainMenu';
import { LevelSelect } from './components/LevelSelect';
import { GameUI } from './components/GameUI';
import { Shop } from './components/Shop';

function App() {
  const currentScreen = useGameStore((state) => state.currentScreen);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      {currentScreen === 'MENU' && <MainMenu />}
      {currentScreen === 'LEVEL_SELECT' && <LevelSelect />}
      {currentScreen === 'SHOP' && <Shop />}
      {currentScreen === 'GAME' && <GameUI />}
    </div>
  );
}

export default App;
