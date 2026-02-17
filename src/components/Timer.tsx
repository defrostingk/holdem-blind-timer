interface Props {
  remainingSeconds: number;
  totalSeconds: number;
  isRunning: boolean;
  levelLabel: string;
  onStart: () => void;
  onPause: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function Timer({
  remainingSeconds,
  totalSeconds,
  isRunning,
  levelLabel,
  onStart,
  onPause,
  onPrev,
  onNext,
  onReset,
  hasPrev,
  hasNext,
}: Props) {
  const progress = totalSeconds > 0 ? ((totalSeconds - remainingSeconds) / totalSeconds) * 100 : 0;
  const isWarning = remainingSeconds <= 60 && remainingSeconds > 0;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Level label */}
      <div className="text-sm uppercase tracking-widest text-gray-400">{levelLabel}</div>

      {/* Progress ring */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100" cy="100" r="90"
            fill="none"
            stroke="#1e293b"
            strokeWidth="6"
          />
          <circle
            cx="100" cy="100" r="90"
            fill="none"
            stroke={isWarning ? '#ef4444' : '#f59e0b'}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 90}`}
            strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-6xl sm:text-7xl font-mono font-bold tabular-nums ${isWarning ? 'text-poker-red animate-pulse' : 'text-white'}`}>
            {formatTime(remainingSeconds)}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={onPrev}
          disabled={!hasPrev}
          className="w-12 h-12 rounded-full bg-poker-card border border-gray-700 text-gray-300 disabled:opacity-30 hover:bg-gray-700 transition-colors flex items-center justify-center"
          title="Previous Level"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M9.195 18.44c1.25.714 2.805-.189 2.805-1.629v-2.34l6.945 3.968c1.25.715 2.805-.188 2.805-1.628V7.19c0-1.44-1.555-2.343-2.805-1.628L12 9.53v-2.34c0-1.44-1.555-2.343-2.805-1.628l-7.108 4.061c-1.26.72-1.26 2.536 0 3.256l7.108 4.061Z" />
          </svg>
        </button>

        <button
          onClick={isRunning ? onPause : onStart}
          className={`w-16 h-16 rounded-full font-bold text-lg transition-colors flex items-center justify-center ${
            isRunning
              ? 'bg-poker-red hover:bg-red-600 text-white'
              : 'bg-poker-gold hover:bg-amber-400 text-black'
          }`}
        >
          {isRunning ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
              <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
            </svg>
          )}
        </button>

        <button
          onClick={onNext}
          disabled={!hasNext}
          className="w-12 h-12 rounded-full bg-poker-card border border-gray-700 text-gray-300 disabled:opacity-30 hover:bg-gray-700 transition-colors flex items-center justify-center"
          title="Next Level"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path d="M5.055 7.06C3.805 6.347 2.25 7.25 2.25 8.69v6.622c0 1.44 1.555 2.343 2.805 1.628L12 12.97v2.34c0 1.44 1.555 2.343 2.805 1.628l7.108-4.061c1.26-.72 1.26-2.536 0-3.256l-7.108-4.06C13.555 4.716 12 5.62 12 7.06v2.34L5.055 5.44Z" />
          </svg>
        </button>

        <button
          onClick={onReset}
          className="w-12 h-12 rounded-full bg-poker-card border border-gray-700 text-gray-300 hover:bg-gray-700 transition-colors flex items-center justify-center ml-2"
          title="Reset"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
            <path fillRule="evenodd" d="M4.755 10.059a7.5 7.5 0 0 1 12.548-3.364l1.903 1.903H14.25a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 .75-.75v-6a.75.75 0 0 0-1.5 0v4.956l-1.903-1.903A9 9 0 0 0 3.306 9.67a.75.75 0 1 0 1.45.388Zm14.49 3.882a7.5 7.5 0 0 1-12.548 3.364l-1.902-1.903h4.956a.75.75 0 0 0 0-1.5h-6a.75.75 0 0 0-.75.75v6a.75.75 0 0 0 1.5 0v-4.956l1.902 1.903A9 9 0 0 0 20.694 14.33a.75.75 0 1 0-1.45-.388Z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
}
