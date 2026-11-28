import { describe, expect, test } from 'bun:test';
import { PUZZLES } from '../src/server/content/puzzles';
import { BOT_IDS, PROBE_KINDS } from '../src/shared/types';

const MAX_ANSWER = 170;
const MAX_REPLY = 200;

describe('content', () => {
  test('ids are unique', () => {
    const ids = PUZZLES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const p of PUZZLES) {
    describe(p.id, () => {
      test('every bot has an answer and all three replies', () => {
        for (const bot of BOT_IDS) {
          const s = p.bots[bot];
          expect(s.answer.trim().length).toBeGreaterThan(0);
          for (const kind of PROBE_KINDS) {
            expect(s.replies[kind].trim().length).toBeGreaterThan(0);
          }
        }
      });

      test('texts fit a phone card', () => {
        for (const bot of BOT_IDS) {
          const s = p.bots[bot];
          expect(s.answer.length).toBeLessThanOrEqual(MAX_ANSWER);
          for (const kind of PROBE_KINDS) {
            expect(s.replies[kind].length).toBeLessThanOrEqual(MAX_REPLY);
          }
        }
      });

      test('has a slip explanation', () => {
        expect(p.slip.length).toBeGreaterThan(40);
      });
    });
  }

  test('the liar is not the same bot two days in a row', () => {
    for (let i = 1; i < PUZZLES.length; i++) {
      expect(PUZZLES[i]!.liar).not.toBe(PUZZLES[i - 1]!.liar);
    }
  });
});

test('no answer line gives the liar away with a confidence of 100%', () => {
  for (const p of PUZZLES) {
    for (const bot of BOT_IDS) {
      expect(p.bots[bot].answer.includes('CONFIDENCE: 100%')).toBe(false);
    }
  }
});

test('content report', () => {
  console.log(`puzzles written: ${PUZZLES.length} (target 14)`);
});
