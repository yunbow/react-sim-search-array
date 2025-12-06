import { useState } from 'react';
import { SearchSimulator } from './features/search/SearchSimulator';
import { ComparisonMode } from './features/search/ComparisonMode';
import { Button } from './components/Button';
import './theme.css';
import './App.css';

type Mode = 'single' | 'comparison';

function App() {
  const [mode, setMode] = useState<Mode>('single');

  return (
    <div className="app">
      <div className="mode-switcher">
        <Button
          variant={mode === 'single' ? 'primary' : 'secondary'}
          onClick={() => setMode('single')}
        >
          シングルモード
        </Button>
        <Button
          variant={mode === 'comparison' ? 'primary' : 'secondary'}
          onClick={() => setMode('comparison')}
        >
          比較モード
        </Button>
      </div>

      {mode === 'single' ? <SearchSimulator /> : <ComparisonMode />}
    </div>
  );
}

export default App;
