import type { Result } from './types';
import { MAX_PROBES } from './types';
import { BOTS } from './bots';

/** Comment text a player can post about their result. Bot names stay inside spoiler tags. */
export const resultComment = (
  day: number,
  topic: string,
  result: Result,
  streak: number
): string => {
  const used = MAX_PROBES - result.probesLeft;
  const grid = '🔎'.repeat(used) + '⬜'.repeat(result.probesLeft);
  const verdict = result.caught
    ? `✅ Caught it with ${result.probesLeft} question${result.probesLeft === 1 ? '' : 's'} to spare`
    : '❌ Fooled';
  const lines = [`**Hallucination #${day} · ${topic}**`, '', `${grid} ${verdict}`];
  if (streak > 0) lines.push(`🔥 ${streak}-day streak`);
  lines.push('', `My accusation: >!${BOTS[result.accused].name}!<`);
  return lines.join('\n');
};
