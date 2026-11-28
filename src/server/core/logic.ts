import type { BotId, PublicPuzzle, Shares, Streak } from '../../shared/types';
import { BOT_IDS } from '../../shared/types';
import type { Puzzle } from '../content/puzzles';

export type StreakState = {
  last: number;
  current: number;
  best: number;
  caught: number;
  played: number;
};

export const EMPTY_STREAK: StreakState = {
  last: 0,
  current: 0,
  best: 0,
  caught: 0,
  played: 0,
};

export const puzzleForDay = (puzzles: Puzzle[], day: number): Puzzle => {
  if (puzzles.length === 0) throw new Error('No puzzles');
  const index = (((day - 1) % puzzles.length) + puzzles.length) % puzzles.length;
  const puzzle = puzzles[index];
  if (!puzzle) throw new Error(`No puzzle for day ${day}`);
  return puzzle;
};

export const toPublic = (puzzle: Puzzle, day: number): PublicPuzzle => ({
  day,
  topic: puzzle.topic,
  question: puzzle.question,
  answers: BOT_IDS.map((bot) => ({ bot, answer: puzzle.bots[bot].answer })),
});

export const recordPlay = (
  state: StreakState,
  day: number,
  caught: boolean
): StreakState => {
  const played = state.played + 1;
  const caughtCount = state.caught + (caught ? 1 : 0);
  if (day <= state.last) {
    return { ...state, played, caught: caughtCount };
  }
  const current = day === state.last + 1 ? state.current + 1 : 1;
  return {
    last: day,
    current,
    best: Math.max(state.best, current),
    caught: caughtCount,
    played,
  };
};

export const visibleStreak = (state: StreakState, latestDay: number): Streak => ({
  current: latestDay > state.last + 1 ? 0 : state.current,
  best: state.best,
  caught: state.caught,
  played: state.played,
});

export const toShares = (votes: Partial<Record<BotId, number>>): Shares => {
  const counts = BOT_IDS.map((bot) => Math.max(0, votes[bot] ?? 0));
  const total = counts.reduce((a, b) => a + b, 0);
  const shares: Shares = { orbit: 0, quill: 0, byte: 0, mabel: 0, vex: 0 };
  if (total === 0) return shares;
  const raw = counts.map((n) => (n * 100) / total);
  const floors = raw.map(Math.floor);
  let left = 100 - floors.reduce((a, b) => a + b, 0);
  const order = raw
    .map((r, i) => ({ i, frac: r - Math.floor(r) }))
    .sort((a, b) => b.frac - a.frac || a.i - b.i);
  for (const { i } of order) {
    if (left <= 0) break;
    floors[i] = (floors[i] ?? 0) + 1;
    left -= 1;
  }
  BOT_IDS.forEach((bot, i) => {
    shares[bot] = floors[i] ?? 0;
  });
  return shares;
};
