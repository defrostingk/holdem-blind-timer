export interface BlindLevel {
  level: number;
  smallBlind: number;
  bigBlind: number;
  ante: number;
  duration: number; // seconds
  isBreak?: boolean;
}

export interface TimerState {
  currentLevelIndex: number;
  remainingSeconds: number;
  isRunning: boolean;
  isPaused: boolean;
}
