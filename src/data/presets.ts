import type { BlindLevel } from '../types';

const DEFAULT_DURATION = 10 * 60; // 10 minutes
const BREAK_DURATION = 10 * 60;   // 10 minutes

export const defaultPreset: BlindLevel[] = [
  // Round 1-4
  { level: 1,  smallBlind: 100,   bigBlind: 200,    ante: 0, duration: DEFAULT_DURATION },
  { level: 2,  smallBlind: 200,   bigBlind: 400,    ante: 0, duration: DEFAULT_DURATION },
  { level: 3,  smallBlind: 300,   bigBlind: 600,    ante: 0, duration: DEFAULT_DURATION },
  { level: 4,  smallBlind: 500,   bigBlind: 1000,   ante: 0, duration: DEFAULT_DURATION },
  { level: 0,  smallBlind: 0,     bigBlind: 0,      ante: 0, duration: BREAK_DURATION, isBreak: true },
  // Round 5-8
  { level: 5,  smallBlind: 1000,  bigBlind: 2000,   ante: 0, duration: DEFAULT_DURATION },
  { level: 6,  smallBlind: 1500,  bigBlind: 3000,   ante: 0, duration: DEFAULT_DURATION },
  { level: 7,  smallBlind: 2000,  bigBlind: 4000,   ante: 0, duration: DEFAULT_DURATION },
  { level: 8,  smallBlind: 3000,  bigBlind: 6000,   ante: 0, duration: DEFAULT_DURATION },
  { level: 0,  smallBlind: 0,     bigBlind: 0,      ante: 0, duration: BREAK_DURATION, isBreak: true },
  // Round 9-12
  { level: 9,  smallBlind: 5000,  bigBlind: 10000,  ante: 0, duration: DEFAULT_DURATION },
  { level: 10, smallBlind: 7000,  bigBlind: 14000,  ante: 0, duration: DEFAULT_DURATION },
  { level: 11, smallBlind: 10000, bigBlind: 20000,  ante: 0, duration: DEFAULT_DURATION },
  { level: 12, smallBlind: 15000, bigBlind: 30000,  ante: 0, duration: DEFAULT_DURATION },
];
