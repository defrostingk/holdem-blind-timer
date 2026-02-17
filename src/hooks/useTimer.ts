import { useState, useRef, useCallback, useEffect } from 'react';
import type { BlindLevel } from '../types';
import { playLevelChangeSound, playWarningSound, initAudio } from '../utils/sound';

interface UseTimerOptions {
  levels: BlindLevel[];
  soundEnabled: boolean;
}

export function useTimer({ levels, soundEnabled }: UseTimerOptions) {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(levels[0]?.duration ?? 0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const warningPlayedRef = useRef(false);

  const currentLevel = levels[currentLevelIndex];
  const nextLevelData = levels[currentLevelIndex + 1] ?? null;

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const goToLevel = useCallback((index: number) => {
    if (index >= 0 && index < levels.length) {
      setCurrentLevelIndex(index);
      setRemainingSeconds(levels[index].duration);
      warningPlayedRef.current = false;
    }
  }, [levels]);

  const start = useCallback(() => {
    initAudio();
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    setIsRunning(false);
    clearTimer();
    setCurrentLevelIndex(0);
    setRemainingSeconds(levels[0]?.duration ?? 0);
    warningPlayedRef.current = false;
  }, [levels, clearTimer]);

  const prevLevel = useCallback(() => {
    goToLevel(currentLevelIndex - 1);
  }, [currentLevelIndex, goToLevel]);

  const goNextLevel = useCallback(() => {
    goToLevel(currentLevelIndex + 1);
  }, [currentLevelIndex, goToLevel]);

  useEffect(() => {
    if (!isRunning) {
      clearTimer();
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          const nextIdx = currentLevelIndex + 1;
          if (nextIdx < levels.length) {
            if (soundEnabled) playLevelChangeSound();
            setCurrentLevelIndex(nextIdx);
            warningPlayedRef.current = false;
            return levels[nextIdx].duration;
          } else {
            setIsRunning(false);
            return 0;
          }
        }

        if (prev === 61 && soundEnabled && !warningPlayedRef.current) {
          playWarningSound();
          warningPlayedRef.current = true;
        }

        return prev - 1;
      });
    }, 1000);

    return clearTimer;
  }, [isRunning, currentLevelIndex, levels, soundEnabled, clearTimer]);

  return {
    currentLevelIndex,
    currentLevel,
    nextLevelData,
    remainingSeconds,
    isRunning,
    totalLevels: levels.length,
    start,
    pause,
    reset,
    prevLevel,
    goNextLevel,
  };
}
