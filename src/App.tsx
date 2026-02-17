import { useState, useEffect } from 'react';
import type { BlindLevel } from './types';
import { defaultPreset } from './data/presets';
import { useTimer } from './hooks/useTimer';
import { Timer } from './components/Timer';
import { BlindDisplay } from './components/BlindDisplay';
import { BlindStructure } from './components/BlindStructure';
import { SettingsPanel } from './components/SettingsPanel';

function App() {
  const [levels, setLevels] = useState<BlindLevel[]>(defaultPreset);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showSettings, setShowSettings] = useState(false);
  const [showStructure, setShowStructure] = useState(false);

  const timer = useTimer({ levels, soundEnabled });

  // Wake Lock
  useEffect(() => {
    let wakeLock: WakeLockSentinel | null = null;

    async function requestWakeLock() {
      if ('wakeLock' in navigator && timer.isRunning) {
        try {
          wakeLock = await navigator.wakeLock.request('screen');
        } catch {
          // Wake lock request failed
        }
      }
    }

    if (timer.isRunning) {
      requestWakeLock();
    }

    return () => {
      wakeLock?.release();
    };
  }, [timer.isRunning]);

  const levelLabel = timer.currentLevel?.isBreak
    ? 'Break'
    : `Level ${timer.currentLevel?.level ?? 1} / ${levels.filter((l) => !l.isBreak).length}`;

  return (
    <div className="min-h-screen min-h-dvh bg-poker-dark flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <h1 className="text-lg font-bold tracking-tight">
          <span className="text-poker-gold">Holdem</span> Timer
        </h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="w-9 h-9 rounded-lg bg-poker-card border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            title={soundEnabled ? 'Mute' : 'Unmute'}
          >
            {soundEnabled ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06Z" />
                <path d="M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.06Z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM17.78 9.22a.75.75 0 1 0-1.06 1.06L18.44 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06l1.72-1.72 1.72 1.72a.75.75 0 1 0 1.06-1.06L20.56 12l1.72-1.72a.75.75 0 1 0-1.06-1.06l-1.72 1.72-1.72-1.72Z" />
              </svg>
            )}
          </button>
          <button
            onClick={() => setShowSettings(true)}
            className="w-9 h-9 rounded-lg bg-poker-card border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            title="Settings"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6 gap-6">
        <BlindDisplay
          currentLevel={timer.currentLevel}
          nextLevel={timer.nextLevelData}
        />

        <Timer
          remainingSeconds={timer.remainingSeconds}
          totalSeconds={timer.currentLevel?.duration ?? 0}
          isRunning={timer.isRunning}
          levelLabel={levelLabel}
          onStart={timer.start}
          onPause={timer.pause}
          onPrev={timer.prevLevel}
          onNext={timer.goNextLevel}
          onReset={timer.reset}
          hasPrev={timer.currentLevelIndex > 0}
          hasNext={timer.currentLevelIndex < timer.totalLevels - 1}
        />

        {/* Toggle structure */}
        <button
          onClick={() => setShowStructure(!showStructure)}
          className="text-sm text-gray-400 hover:text-gray-200 transition-colors flex items-center gap-1"
        >
          {showStructure ? 'Hide' : 'Show'} Blind Structure
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className={`w-4 h-4 transition-transform ${showStructure ? 'rotate-180' : ''}`}
          >
            <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
          </svg>
        </button>

        {showStructure && (
          <BlindStructure levels={levels} currentLevelIndex={timer.currentLevelIndex} />
        )}
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsPanel
          levels={levels}
          onUpdate={(newLevels) => {
            setLevels(newLevels);
            timer.reset();
          }}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

export default App;
