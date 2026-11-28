import { describe, expect, test } from 'bun:test';
import { resultComment } from '../src/shared/comment';
import { BOTS } from '../src/shared/bots';
import type { Result } from '../src/shared/types';

const base: Result = {
  accused: 'orbit',
  liar: 'orbit',
  caught: true,
  slip: 'x',
  probesLeft: 1,
  shares: { orbit: 50, quill: 10, byte: 10, mabel: 20, vex: 10 },
  players: 10,
};

const withoutSpoilers = (s: string) => s.replace(/>!.*?!</g, '');

describe('result comment', () => {
  test('never names a bot outside spoiler tags', () => {
    for (const r of [base, { ...base, accused: 'quill' as const, caught: false }]) {
      const text = withoutSpoilers(resultComment(3, 'Space', r, 4));
      for (const b of Object.values(BOTS)) expect(text.includes(b.name)).toBe(false);
    }
  });

  test('shows day, topic, verdict, questions used and streak', () => {
    const text = resultComment(3, 'Space', base, 4);
    expect(text).toContain('#3');
    expect(text).toContain('Space');
    expect(text).toContain('Caught');
    expect(text).toContain('🔎🔎⬜');
    expect(text).toContain('4-day streak');
    expect(text).toContain('>!ORBIT!<');
  });

  test('fooled result says so and has no streak line without a streak', () => {
    const text = resultComment(3, 'Space', { ...base, accused: 'vex', caught: false, probesLeft: 0 }, 0);
    expect(text).toContain('Fooled');
    expect(text).toContain('🔎🔎🔎');
    expect(text.includes('streak')).toBe(false);
  });
});
