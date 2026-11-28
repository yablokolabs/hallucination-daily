import { describe, expect, test } from 'bun:test';
import {
  EMPTY_STREAK,
  puzzleForDay,
  recordPlay,
  toPublic,
  toShares,
  visibleStreak,
} from '../src/server/core/logic';
import { PUZZLES } from '../src/server/content/puzzles';

describe('streak', () => {
  test('consecutive days grow the streak', () => {
    let s = recordPlay(EMPTY_STREAK, 1, true);
    s = recordPlay(s, 2, false);
    s = recordPlay(s, 3, true);
    expect(s.current).toBe(3);
    expect(s.best).toBe(3);
    expect(s.caught).toBe(2);
    expect(s.played).toBe(3);
  });

  test('a skipped day resets the streak to 1', () => {
    let s = recordPlay(EMPTY_STREAK, 1, true);
    s = recordPlay(s, 2, true);
    s = recordPlay(s, 4, true);
    expect(s.current).toBe(1);
    expect(s.best).toBe(2);
  });

  test('replaying the same or an old day does not grow the streak', () => {
    let s = recordPlay(EMPTY_STREAK, 5, true);
    s = recordPlay(s, 5, true);
    s = recordPlay(s, 3, true);
    expect(s.current).toBe(1);
    expect(s.last).toBe(5);
  });

  test('visible streak is 0 after a missed day, kept on the next day', () => {
    const s = recordPlay(recordPlay(EMPTY_STREAK, 1, true), 2, true);
    expect(visibleStreak(s, 2).current).toBe(2);
    expect(visibleStreak(s, 3).current).toBe(2);
    expect(visibleStreak(s, 4).current).toBe(0);
  });
});

describe('shares', () => {
  test('always sum to 100 when there are votes', () => {
    const cases = [
      { orbit: 1, quill: 1, byte: 1 },
      { orbit: 1, quill: 1, byte: 1, mabel: 1, vex: 1 },
      { orbit: 7, quill: 3, byte: 2, mabel: 9, vex: 1 },
      { vex: 1 },
    ];
    for (const c of cases) {
      const s = toShares(c);
      const sum = Object.values(s).reduce((a, b) => a + b, 0);
      expect(sum).toBe(100);
    }
  });

  test('no votes gives all zero', () => {
    const s = toShares({});
    expect(Object.values(s).every((v) => v === 0)).toBe(true);
  });
});

describe('days', () => {
  test('day 1 is the first puzzle and days wrap', () => {
    expect(puzzleForDay(PUZZLES, 1).id).toBe(PUZZLES[0]!.id);
    expect(puzzleForDay(PUZZLES, PUZZLES.length + 1).id).toBe(PUZZLES[0]!.id);
  });

  test('public puzzle never carries the liar or the slip', () => {
    for (const p of PUZZLES) {
      const json = JSON.stringify(toPublic(p, 1));
      expect(json.includes(p.slip)).toBe(false);
      expect(json.includes('"liar"')).toBe(false);
    }
  });
});
