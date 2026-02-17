import type { BlindLevel } from '../types';

const DEFAULT_DURATION = 15 * 60; // 15 minutes

export const defaultPreset: BlindLevel[] = [
  { level: 1,  smallBlind: 25,   bigBlind: 50,    ante: 0,   duration: DEFAULT_DURATION },
  { level: 2,  smallBlind: 50,   bigBlind: 100,   ante: 0,   duration: DEFAULT_DURATION },
  { level: 3,  smallBlind: 75,   bigBlind: 150,   ante: 0,   duration: DEFAULT_DURATION },
  { level: 4,  smallBlind: 100,  bigBlind: 200,   ante: 25,  duration: DEFAULT_DURATION },
  { level: 5,  smallBlind: 150,  bigBlind: 300,   ante: 25,  duration: DEFAULT_DURATION },
  { level: 0,  smallBlind: 0,    bigBlind: 0,     ante: 0,   duration: 10 * 60, isBreak: true },
  { level: 6,  smallBlind: 200,  bigBlind: 400,   ante: 50,  duration: DEFAULT_DURATION },
  { level: 7,  smallBlind: 300,  bigBlind: 600,   ante: 75,  duration: DEFAULT_DURATION },
  { level: 8,  smallBlind: 400,  bigBlind: 800,   ante: 100, duration: DEFAULT_DURATION },
  { level: 9,  smallBlind: 500,  bigBlind: 1000,  ante: 100, duration: DEFAULT_DURATION },
  { level: 10, smallBlind: 750,  bigBlind: 1500,  ante: 150, duration: DEFAULT_DURATION },
  { level: 0,  smallBlind: 0,    bigBlind: 0,     ante: 0,   duration: 10 * 60, isBreak: true },
  { level: 11, smallBlind: 1000, bigBlind: 2000,  ante: 200, duration: DEFAULT_DURATION },
  { level: 12, smallBlind: 1500, bigBlind: 3000,  ante: 300, duration: DEFAULT_DURATION },
  { level: 13, smallBlind: 2000, bigBlind: 4000,  ante: 400, duration: DEFAULT_DURATION },
  { level: 14, smallBlind: 3000, bigBlind: 6000,  ante: 500, duration: DEFAULT_DURATION },
];
