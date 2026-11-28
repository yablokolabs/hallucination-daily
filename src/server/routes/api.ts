import { Hono } from 'hono';
import type { Context } from 'hono';
import { context, reddit } from '@devvit/web/server';
import type {
  AccuseResponse,
  BotId,
  CommentResponse,
  ErrorResponse,
  MetaResponse,
  Probe,
  ProbeKind,
  ProbeResponse,
  Result,
  SubscribeResponse,
  TodayResponse,
} from '../../shared/types';
import { BOT_IDS, MAX_PROBES, PROBE_KINDS } from '../../shared/types';
import { resultComment } from '../../shared/comment';
import { PUZZLES } from '../content/puzzles';
import type { Puzzle } from '../content/puzzles';
import {
  puzzleForDay,
  recordPlay,
  toPublic,
  toShares,
  visibleStreak,
} from '../core/logic';
import {
  addVote,
  claimAccusation,
  claimComment,
  getPlay,
  getPostDay,
  getStreak,
  getVotes,
  latestDay,
  releaseComment,
  saveProbes,
  saveStreak,
} from '../core/store';

export const api = new Hono();

const isBot = (v: unknown): v is BotId =>
  typeof v === 'string' && BOT_IDS.some((b) => b === v);
const isKind = (v: unknown): v is ProbeKind =>
  typeof v === 'string' && PROBE_KINDS.some((k) => k === v);

const fail = (c: Context, message: string, status: 400 | 409 = 400) =>
  c.json<ErrorResponse>({ type: 'error', message }, status);

const resolveDay = async (): Promise<number> => {
  const fromData = context.postData?.day;
  if (typeof fromData === 'number' && fromData > 0) return fromData;
  if (context.postId) {
    const stored = await getPostDay(context.postId);
    if (stored) return stored;
  }
  return await latestDay();
};

const buildResult = async (
  puzzle: Puzzle,
  day: number,
  accused: BotId,
  probesUsed: number
): Promise<Result> => {
  const votes = await getVotes(day);
  const players = Object.values(votes).reduce((a, b) => a + (b ?? 0), 0);
  return {
    accused,
    liar: puzzle.liar,
    caught: accused === puzzle.liar,
    slip: puzzle.slip,
    probesLeft: Math.max(0, MAX_PROBES - probesUsed),
    shares: toShares(votes),
    players,
  };
};

const readBody = async (c: Context): Promise<Record<string, unknown>> => {
  try {
    const body: unknown = await c.req.json();
    return typeof body === 'object' && body !== null ? { ...body } : {};
  } catch {
    return {};
  }
};

api.get('/today', async (c) => {
  const day = await resolveDay();
  const puzzle = puzzleForDay(PUZZLES, day);
  const userId = context.userId;
  if (!userId) {
    return c.json<TodayResponse>({
      type: 'today',
      puzzle: toPublic(puzzle, day),
      probes: [],
      result: null,
      streak: null,
      loggedIn: false,
      maxProbes: MAX_PROBES,
      commented: false,
    });
  }
  const [play, streak, latest] = await Promise.all([
    getPlay(day, userId),
    getStreak(userId),
    latestDay(),
  ]);
  const result = play.accused
    ? await buildResult(puzzle, day, play.accused, play.probes.length)
    : null;
  return c.json<TodayResponse>({
    type: 'today',
    puzzle: toPublic(puzzle, day),
    probes: play.probes,
    result,
    streak: visibleStreak(streak, latest),
    loggedIn: true,
    maxProbes: MAX_PROBES,
    commented: play.commented,
  });
});

api.get('/meta', async (c) => {
  const day = await resolveDay();
  const puzzle = puzzleForDay(PUZZLES, day);
  const votes = await getVotes(day);
  const players = Object.values(votes).reduce((a, b) => a + (b ?? 0), 0);
  const played = context.userId
    ? (await getPlay(day, context.userId)).accused !== null
    : false;
  return c.json<MetaResponse>({
    type: 'meta',
    day,
    topic: puzzle.topic,
    players,
    played,
  });
});

api.post('/probe', async (c) => {
  const body = await readBody(c);
  const { bot, kind } = body;
  if (!isBot(bot) || !isKind(kind)) return fail(c, 'Unknown bot or question');
  const day = await resolveDay();
  const puzzle = puzzleForDay(PUZZLES, day);
  const probe: Probe = { bot, kind, reply: puzzle.bots[bot].replies[kind] };
  const userId = context.userId;
  if (!userId) {
    return c.json<ProbeResponse>({ type: 'probe', probe, probesLeft: MAX_PROBES });
  }
  const play = await getPlay(day, userId);
  if (play.accused) return fail(c, 'You already made your call today', 409);
  const repeat = play.probes.find((p) => p.bot === bot && p.kind === kind);
  if (repeat) {
    return c.json<ProbeResponse>({
      type: 'probe',
      probe: repeat,
      probesLeft: MAX_PROBES - play.probes.length,
    });
  }
  if (play.probes.length >= MAX_PROBES) return fail(c, 'No questions left', 409);
  const probes = [...play.probes, probe];
  await saveProbes(day, userId, probes);
  return c.json<ProbeResponse>({
    type: 'probe',
    probe,
    probesLeft: MAX_PROBES - probes.length,
  });
});

api.post('/accuse', async (c) => {
  const body = await readBody(c);
  const { bot } = body;
  if (!isBot(bot)) return fail(c, 'Unknown bot');
  const day = await resolveDay();
  const puzzle = puzzleForDay(PUZZLES, day);
  const userId = context.userId;
  if (!userId) {
    const used =
      typeof body.probesUsed === 'number'
        ? Math.min(MAX_PROBES, Math.max(0, Math.floor(body.probesUsed)))
        : 0;
    const result = await buildResult(puzzle, day, bot, used);
    return c.json<AccuseResponse>({ type: 'accuse', result, streak: null });
  }
  const first = await claimAccusation(day, userId, bot);
  const play = await getPlay(day, userId);
  const accused = play.accused ?? bot;
  if (first) {
    await addVote(day, bot);
    const updated = recordPlay(await getStreak(userId), day, bot === puzzle.liar);
    await saveStreak(userId, updated);
  }
  const [result, streak, latest] = await Promise.all([
    buildResult(puzzle, day, accused, play.probes.length),
    getStreak(userId),
    latestDay(),
  ]);
  return c.json<AccuseResponse>({
    type: 'accuse',
    result,
    streak: visibleStreak(streak, latest),
  });
});

api.post('/comment', async (c) => {
  const userId = context.userId;
  const postId = context.postId;
  if (!userId || !postId) return fail(c, 'Log in to comment');
  const day = await resolveDay();
  const puzzle = puzzleForDay(PUZZLES, day);
  const play = await getPlay(day, userId);
  if (!play.accused) return fail(c, 'Make your call first', 409);
  if (!(await claimComment(day, userId))) return fail(c, 'Already posted today', 409);
  try {
    const [result, streak, latest] = await Promise.all([
      buildResult(puzzle, day, play.accused, play.probes.length),
      getStreak(userId),
      latestDay(),
    ]);
    const text = resultComment(day, puzzle.topic, result, visibleStreak(streak, latest).current);
    await reddit.submitComment({ id: postId, text, runAs: 'USER' });
    return c.json<CommentResponse>({ type: 'comment', ok: true });
  } catch (error) {
    await releaseComment(day, userId);
    console.error(`Comment failed: ${String(error)}`);
    return fail(c, 'Could not post the comment');
  }
});

api.post('/subscribe', async (c) => {
  if (!context.userId) return fail(c, 'Log in to join');
  try {
    await reddit.subscribeToCurrentSubreddit();
    return c.json<SubscribeResponse>({ type: 'subscribe', ok: true });
  } catch (error) {
    console.error(`Subscribe failed: ${String(error)}`);
    return fail(c, 'Could not join right now');
  }
});
