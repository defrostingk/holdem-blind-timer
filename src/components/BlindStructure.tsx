import type { BlindLevel } from '../types';

function formatChips(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}K`;
  return value.toLocaleString();
}

function formatDuration(seconds: number): string {
  return `${Math.floor(seconds / 60)}min`;
}

interface Props {
  levels: BlindLevel[];
  currentLevelIndex: number;
}

export function BlindStructure({ levels, currentLevelIndex }: Props) {
  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="text-sm uppercase tracking-widest text-gray-400 mb-3 text-center">
        Blind Structure
      </h2>
      <div className="rounded-xl bg-poker-card border border-gray-700/50 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 text-xs uppercase border-b border-gray-700/50">
              <th className="py-2 px-3 text-left">Lv</th>
              <th className="py-2 px-3 text-right">SB</th>
              <th className="py-2 px-3 text-right">BB</th>
              <th className="py-2 px-3 text-right">Ante</th>
              <th className="py-2 px-3 text-right">Time</th>
            </tr>
          </thead>
          <tbody>
            {levels.map((level, idx) => {
              const isCurrent = idx === currentLevelIndex;
              const isPast = idx < currentLevelIndex;

              return (
                <tr
                  key={idx}
                  className={`border-b border-gray-800/50 transition-colors ${
                    isCurrent
                      ? 'bg-poker-gold/15 text-poker-gold font-semibold'
                      : isPast
                        ? 'text-gray-600'
                        : 'text-gray-300'
                  }`}
                >
                  {level.isBreak ? (
                    <td colSpan={5} className={`py-2 px-3 text-center italic ${isCurrent ? 'text-poker-gold' : 'text-gray-500'}`}>
                      Break - {formatDuration(level.duration)}
                    </td>
                  ) : (
                    <>
                      <td className="py-2 px-3 text-left">{level.level}</td>
                      <td className="py-2 px-3 text-right">{formatChips(level.smallBlind)}</td>
                      <td className="py-2 px-3 text-right">{formatChips(level.bigBlind)}</td>
                      <td className="py-2 px-3 text-right">{level.ante > 0 ? formatChips(level.ante) : '-'}</td>
                      <td className="py-2 px-3 text-right">{formatDuration(level.duration)}</td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
