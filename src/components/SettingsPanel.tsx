import { useState } from 'react';
import type { BlindLevel } from '../types';

interface Props {
  levels: BlindLevel[];
  onUpdate: (levels: BlindLevel[]) => void;
  onClose: () => void;
}

export function SettingsPanel({ levels, onUpdate, onClose }: Props) {
  const [editLevels, setEditLevels] = useState<BlindLevel[]>(() =>
    levels.map((l) => ({ ...l }))
  );

  const updateLevel = (index: number, field: keyof BlindLevel, value: number | boolean) => {
    setEditLevels((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], [field]: value };
      return next;
    });
  };

  const addLevel = () => {
    const last = editLevels.filter((l) => !l.isBreak).pop();
    const newLevel: BlindLevel = {
      level: (last?.level ?? 0) + 1,
      smallBlind: (last?.bigBlind ?? 50) * 1.5,
      bigBlind: (last?.bigBlind ?? 50) * 3,
      ante: last?.ante ? last.ante * 2 : 0,
      duration: last?.duration ?? 900,
    };
    setEditLevels([...editLevels, newLevel]);
  };

  const addBreak = () => {
    setEditLevels([
      ...editLevels,
      { level: 0, smallBlind: 0, bigBlind: 0, ante: 0, duration: 600, isBreak: true },
    ]);
  };

  const removeLevel = (index: number) => {
    setEditLevels((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    // Re-number non-break levels
    let num = 1;
    const renumbered = editLevels.map((l) => {
      if (l.isBreak) return l;
      return { ...l, level: num++ };
    });
    onUpdate(renumbered);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-start justify-center overflow-y-auto p-4">
      <div className="bg-poker-card rounded-2xl border border-gray-700 w-full max-w-lg my-8">
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-lg font-bold">Edit Blind Structure</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>

        <div className="p-4 space-y-3 max-h-[60vh] overflow-y-auto">
          {editLevels.map((level, idx) => (
            <div
              key={idx}
              className={`rounded-lg p-3 ${level.isBreak ? 'bg-poker-gold/10 border border-poker-gold/30' : 'bg-gray-800/50 border border-gray-700/50'}`}
            >
              {level.isBreak ? (
                <div className="flex items-center justify-between">
                  <span className="text-poker-gold font-medium">Break</span>
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-gray-400">Min:</label>
                    <input
                      type="number"
                      value={Math.floor(level.duration / 60)}
                      onChange={(e) => updateLevel(idx, 'duration', Number(e.target.value) * 60)}
                      className="w-16 bg-gray-900 border border-gray-600 rounded px-2 py-1 text-sm text-center"
                      min={1}
                    />
                    <button onClick={() => removeLevel(idx)} className="text-red-400 hover:text-red-300 text-sm ml-2">
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">Level {level.level}</span>
                    <button onClick={() => removeLevel(idx)} className="text-red-400 hover:text-red-300 text-xs">
                      Remove
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <div>
                      <label className="text-xs text-gray-500 block">SB</label>
                      <input
                        type="number"
                        value={level.smallBlind}
                        onChange={(e) => updateLevel(idx, 'smallBlind', Number(e.target.value))}
                        className="w-full bg-gray-900 border border-gray-600 rounded px-2 py-1 text-sm text-center"
                        min={0}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 block">BB</label>
                      <input
                        type="number"
                        value={level.bigBlind}
                        onChange={(e) => updateLevel(idx, 'bigBlind', Number(e.target.value))}
                        className="w-full bg-gray-900 border border-gray-600 rounded px-2 py-1 text-sm text-center"
                        min={0}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 block">Ante</label>
                      <input
                        type="number"
                        value={level.ante}
                        onChange={(e) => updateLevel(idx, 'ante', Number(e.target.value))}
                        className="w-full bg-gray-900 border border-gray-600 rounded px-2 py-1 text-sm text-center"
                        min={0}
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 block">Min</label>
                      <input
                        type="number"
                        value={Math.floor(level.duration / 60)}
                        onChange={(e) => updateLevel(idx, 'duration', Number(e.target.value) * 60)}
                        className="w-full bg-gray-900 border border-gray-600 rounded px-2 py-1 text-sm text-center"
                        min={1}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-700 space-y-3">
          <div className="flex gap-2">
            <button
              onClick={addLevel}
              className="flex-1 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700 text-sm transition-colors"
            >
              + Add Level
            </button>
            <button
              onClick={addBreak}
              className="flex-1 py-2 rounded-lg border border-poker-gold/50 text-poker-gold hover:bg-poker-gold/10 text-sm transition-colors"
            >
              + Add Break
            </button>
          </div>
          <button
            onClick={handleSave}
            className="w-full py-3 rounded-lg bg-poker-gold text-black font-bold hover:bg-amber-400 transition-colors"
          >
            Save & Apply
          </button>
        </div>
      </div>
    </div>
  );
}
