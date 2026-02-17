import type { BlindLevel } from '../types';

function formatChips(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}K`;
  return value.toLocaleString();
}

interface Props {
  currentLevel: BlindLevel;
  nextLevel: BlindLevel | null;
}

export function BlindDisplay({ currentLevel, nextLevel }: Props) {
  if (currentLevel.isBreak) {
    return (
      <div className="text-center py-4">
        <div className="text-2xl font-bold text-poker-gold mb-2">BREAK</div>
        <div className="text-lg text-gray-400">Relax & Recharge</div>
        {nextLevel && !nextLevel.isBreak && (
          <div className="mt-4 text-sm text-gray-500">
            Next: {formatChips(nextLevel.smallBlind)} / {formatChips(nextLevel.bigBlind)}
            {nextLevel.ante > 0 && ` (Ante ${formatChips(nextLevel.ante)})`}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="text-center py-4">
      <div className="text-sm uppercase tracking-wider text-gray-400 mb-1">Blinds</div>
      <div className="text-5xl sm:text-6xl font-bold tracking-tight">
        <span className="text-white">{formatChips(currentLevel.smallBlind)}</span>
        <span className="text-gray-500 mx-2">/</span>
        <span className="text-white">{formatChips(currentLevel.bigBlind)}</span>
      </div>
      {currentLevel.ante > 0 && (
        <div className="text-xl text-poker-gold mt-2">
          Ante {formatChips(currentLevel.ante)}
        </div>
      )}
      {nextLevel && (
        <div className="mt-4 pt-3 border-t border-gray-700/50">
          <span className="text-xs uppercase tracking-wider text-gray-500">Next: </span>
          {nextLevel.isBreak ? (
            <span className="text-sm text-poker-gold">Break</span>
          ) : (
            <span className="text-sm text-gray-400">
              {formatChips(nextLevel.smallBlind)} / {formatChips(nextLevel.bigBlind)}
              {nextLevel.ante > 0 && ` (Ante ${formatChips(nextLevel.ante)})`}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
