// Local preview: serves the built client with an in-memory API. Not used on Reddit.
import { PUZZLES } from '../src/server/content/puzzles';
import { EMPTY_STREAK, puzzleForDay, recordPlay, toPublic, toShares, visibleStreak } from '../src/server/core/logic';
import type { BotId, Probe, ProbeKind } from '../src/shared/types';
import { MAX_PROBES } from '../src/shared/types';

const day = Number(process.env.DAY ?? 3);
const port = Number(process.env.PORT ?? 5199);
const puzzle = puzzleForDay(PUZZLES, day);
const probes: Probe[] = [];
let accused: BotId | null = null;
let streak = recordPlay(recordPlay(EMPTY_STREAK, day - 2, true), day - 1, false);
const votes: Partial<Record<BotId, number>> = { orbit: 41, quill: 12, byte: 9, mabel: 22, vex: 16 };

const result = () =>
  accused && {
    accused,
    liar: puzzle.liar,
    caught: accused === puzzle.liar,
    slip: puzzle.slip,
    probesLeft: MAX_PROBES - probes.length,
    shares: toShares(votes),
    players: Object.values(votes).reduce((a, b) => a + (b ?? 0), 0),
  };

Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    const p = url.pathname;
    if (p === '/api/today')
      return Response.json({ type: 'today', puzzle: toPublic(puzzle, day), probes, result: result() ?? null, streak: visibleStreak(streak, day), loggedIn: true, maxProbes: MAX_PROBES, commented: false });
    if (p === '/api/meta')
      return Response.json({ type: 'meta', day, topic: puzzle.topic, players: 100, played: false });
    if (p === '/api/probe') {
      const { bot, kind } = (await req.json()) as { bot: BotId; kind: ProbeKind };
      const probe = { bot, kind, reply: puzzle.bots[bot].replies[kind] };
      probes.push(probe);
      return Response.json({ type: 'probe', probe, probesLeft: MAX_PROBES - probes.length });
    }
    if (p === '/api/accuse') {
      const { bot } = (await req.json()) as { bot: BotId };
      accused = bot;
      votes[bot] = (votes[bot] ?? 0) + 1;
      streak = recordPlay(streak, day, bot === puzzle.liar);
      return Response.json({ type: 'accuse', result: result(), streak: visibleStreak(streak, day) });
    }
    if (p === '/api/comment') return Response.json({ type: 'comment', ok: true });
    if (p === '/api/subscribe') return Response.json({ type: 'subscribe', ok: true });
    if (p === '/__state') {
      const s = url.searchParams;
      if (s.has('probe')) for (const x of s.getAll('probe')) { const [b, k] = x.split(':') as [BotId, ProbeKind]; probes.push({ bot: b, kind: k, reply: puzzle.bots[b].replies[k] }); }
      if (s.has('accuse')) { accused = s.get('accuse') as BotId; streak = recordPlay(streak, day, accused === puzzle.liar); }
      return new Response('ok');
    }
    const file = Bun.file(`dist/client${p === '/' ? '/game.html' : p}`);
    return (await file.exists()) ? new Response(file) : new Response('not found', { status: 404 });
  },
});
console.log(`preview on http://localhost:${port}`);
