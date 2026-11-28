import { redis } from '@devvit/web/server';
import type { BotId, Probe } from '../../shared/types';
import { BOT_IDS } from '../../shared/types';
import type { StreakState } from './logic';
import { EMPTY_STREAK } from './logic';

const keys = {
  latestDay: 'meta:day',
  postDay: (postId: string) => `post:${postId}:day`,
  play: (day: number, userId: string) => `play:${day}:${userId}`,
  votes: (day: number) => `votes:${day}`,
  streak: (userId: string) => `streak:${userId}`,
};

export type PlayState = {
  probes: Probe[];
  accused: BotId | null;
  commented: boolean;
};

const isBot = (v: string | undefined): v is BotId =>
  v !== undefined && BOT_IDS.some((b) => b === v);

const isProbe = (v: unknown): v is Probe =>
  typeof v === 'object' &&
  v !== null &&
  'bot' in v &&
  'kind' in v &&
  'reply' in v &&
  typeof v.reply === 'string' &&
  typeof v.bot === 'string' &&
  isBot(v.bot) &&
  (v.kind === 'source' || v.kind === 'how' || v.kind === 'sure');

const parseProbes = (raw: string | undefined): Probe[] => {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isProbe) : [];
  } catch {
    return [];
  }
};

export const nextDay = async (): Promise<number> =>
  await redis.incrBy(keys.latestDay, 1);

export const latestDay = async (): Promise<number> => {
  const v = await redis.get(keys.latestDay);
  return v ? parseInt(v, 10) : 1;
};

export const setPostDay = async (postId: string, day: number): Promise<void> => {
  await redis.set(keys.postDay(postId), String(day));
};

export const getPostDay = async (postId: string): Promise<number | null> => {
  const v = await redis.get(keys.postDay(postId));
  return v ? parseInt(v, 10) : null;
};

export const getPlay = async (day: number, userId: string): Promise<PlayState> => {
  const h = await redis.hGetAll(keys.play(day, userId));
  return {
    probes: parseProbes(h.probes),
    accused: isBot(h.accused) ? h.accused : null,
    commented: h.commented === '1',
  };
};

export const saveProbes = async (
  day: number,
  userId: string,
  probes: Probe[]
): Promise<void> => {
  await redis.hSet(keys.play(day, userId), { probes: JSON.stringify(probes) });
};

/** Returns true only for the first accusation; later calls change nothing. */
export const claimAccusation = async (
  day: number,
  userId: string,
  bot: BotId
): Promise<boolean> =>
  (await redis.hSetNX(keys.play(day, userId), 'accused', bot)) === 1;

/** Returns true only the first time; the comment button can be used once per day. */
export const claimComment = async (day: number, userId: string): Promise<boolean> =>
  (await redis.hSetNX(keys.play(day, userId), 'commented', '1')) === 1;

export const releaseComment = async (day: number, userId: string): Promise<void> => {
  await redis.hDel(keys.play(day, userId), ['commented']);
};

export const addVote = async (day: number, bot: BotId): Promise<void> => {
  await redis.hIncrBy(keys.votes(day), bot, 1);
};

export const getVotes = async (
  day: number
): Promise<Partial<Record<BotId, number>>> => {
  const h = await redis.hGetAll(keys.votes(day));
  const out: Partial<Record<BotId, number>> = {};
  for (const bot of BOT_IDS) {
    const v = h[bot];
    if (v) out[bot] = parseInt(v, 10);
  }
  return out;
};

export const getStreak = async (userId: string): Promise<StreakState> => {
  const h = await redis.hGetAll(keys.streak(userId));
  const n = (k: keyof StreakState) => {
    const v = h[k];
    return v ? parseInt(v, 10) : EMPTY_STREAK[k];
  };
  return {
    last: n('last'),
    current: n('current'),
    best: n('best'),
    caught: n('caught'),
    played: n('played'),
  };
};

export const saveStreak = async (userId: string, s: StreakState): Promise<void> => {
  await redis.hSet(keys.streak(userId), {
    last: String(s.last),
    current: String(s.current),
    best: String(s.best),
    caught: String(s.caught),
    played: String(s.played),
  });
};
