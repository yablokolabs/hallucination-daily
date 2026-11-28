import './index.css';

import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  context,
  exitExpandedMode,
  showLoginPrompt,
  showShareSheet,
  showToast,
} from '@devvit/web/client';
import type {
  BotId,
  Probe,
  ProbeKind,
  Result,
  Streak,
  TodayResponse,
} from '../shared/types';
import { BOT_IDS, PROBE_KINDS } from '../shared/types';
import { BOTS, PROBE_LABELS } from '../shared/bots';
import { Avatar } from './Avatar';
import { accuse, getToday, postComment, probe, subscribe } from './api';
import { resultComment } from '../shared/comment';

type Local = { probes: Probe[]; result: Result | null };

const isResult = (v: unknown): v is Result =>
  typeof v === 'object' &&
  v !== null &&
  'liar' in v &&
  'accused' in v &&
  'shares' in v &&
  typeof v.liar === 'string' &&
  typeof v.accused === 'string';

const subName = (): string => {
  try {
    return context.subredditName ?? 'this sub';
  } catch {
    return 'this sub';
  }
};

const localKey = (day: number) => `hallucination:day:${day}`;

const loadLocal = (day: number): Local | null => {
  try {
    const raw = localStorage.getItem(localKey(day));
    if (!raw) return null;
    const v: unknown = JSON.parse(raw);
    if (typeof v === 'object' && v !== null && 'probes' in v && Array.isArray(v.probes)) {
      const result = 'result' in v && isResult(v.result) ? v.result : null;
      return { probes: v.probes, result };
    }
  } catch {
    /* storage unavailable */
  }
  return null;
};

const saveLocal = (day: number, local: Local) => {
  try {
    localStorage.setItem(localKey(day), JSON.stringify(local));
  } catch {
    /* storage unavailable */
  }
};

const ProbeDots = ({ left, max }: { left: number; max: number }) => (
  <div className="dots" aria-label={`${left} questions left`}>
    {Array.from({ length: max }, (_, i) => (
      <span key={i} className={i < left ? 'dot on' : 'dot'} />
    ))}
  </div>
);

const ResultCard = ({
  result,
  streak,
  loggedIn,
  day,
  topic,
  commented,
}: {
  result: Result;
  streak: Streak | null;
  loggedIn: boolean;
  day: number;
  topic: string;
  commented: boolean;
}) => {
  const liar = BOTS[result.liar];
  const [posted, setPosted] = useState(commented);
  const [joined, setJoined] = useState(false);
  const [sending, setSending] = useState(false);
  const preview = resultComment(day, topic, result, streak?.current ?? 0);
  const comment = async () => {
    if (sending || posted) return;
    setSending(true);
    try {
      await postComment();
      setPosted(true);
      showToast('Posted to the comments');
    } catch (e) {
      showToast(e instanceof Error ? e.message : 'Could not post');
    } finally {
      setSending(false);
    }
  };
  const join = async () => {
    try {
      await subscribe();
      setJoined(true);
      showToast('Joined. New bots every day.');
    } catch (e) {
      showToast(e instanceof Error ? e.message : 'Could not join');
    }
  };
  const share = () => {
    const line = result.caught
      ? `I caught the lying bot in Hallucination #${day} (${topic}) with ${result.probesLeft} questions to spare.`
      : `A bot fooled me in Hallucination #${day} (${topic}). Can you spot the liar?`;
    void showShareSheet({ title: `Hallucination #${day}`, text: line }).catch(() =>
      showToast('Sharing is not available here')
    );
  };
  return (
    <section className={result.caught ? 'result caught' : 'result fooled'}>
      <div className="result-head">
        <span className="verdict">{result.caught ? 'Caught it.' : 'Fooled.'}</span>
        <span className="verdict-sub">
          {result.caught
            ? `${liar.name} was hallucinating.`
            : `It was ${liar.name}, not ${BOTS[result.accused].name}.`}
        </span>
      </div>
      <div className="slip" style={{ borderColor: liar.color }}>
        <Avatar bot={result.liar} size={36} mood="busted" />
        <p>{result.slip}</p>
      </div>
      <div className="stats">
        <div>
          <b>{result.probesLeft}</b>
          <span>questions left</span>
        </div>
        <div>
          <b>{streak ? streak.current : '–'}</b>
          <span>day streak</span>
        </div>
        <div>
          <b>{streak && streak.played > 0 ? `${streak.caught}/${streak.played}` : '–'}</b>
          <span>liars caught</span>
        </div>
      </div>
      <div className="shares">
        <div className="shares-title">
          Who players accused{result.players > 0 ? ` · ${result.players} played` : ''}
        </div>
        {BOT_IDS.map((b) => (
          <div key={b} className="share-row">
            <span className="share-name">{BOTS[b].name}</span>
            <span className="share-bar">
              <span
                style={{
                  width: `${result.shares[b]}%`,
                  background: b === result.liar ? BOTS[b].color : '#4a4a5c',
                }}
              />
            </span>
            <span className="share-pct">{result.shares[b]}%</span>
          </div>
        ))}
      </div>
      <div className="actions">
        <button className="btn primary" onClick={(e) => exitExpandedMode(e.nativeEvent)}>
          Argue in comments
        </button>
        <button className="btn" onClick={share}>
          Share
        </button>
      </div>
      {loggedIn && (
        <div className="post-box">
          <div className="post-label">Your result as a comment (bot names hidden as spoilers)</div>
          <pre className="post-preview">{preview.replace(/>!(.*?)!</g, '▒▒▒▒').replace(/\*\*/g, '')}</pre>
          <div className="actions">
            <button className="btn" onClick={() => void comment()} disabled={posted || sending}>
              {posted ? 'Posted ✓' : sending ? 'Posting…' : 'Post comment'}
            </button>
            <button className="btn" onClick={() => void join()} disabled={joined}>
              {joined ? 'Joined ✓' : `Join r/${subName()}`}
            </button>
          </div>
        </div>
      )}
      {!loggedIn && (
        <button className="login-hint" onClick={() => showLoginPrompt()}>
          Log in to keep your streak and count your vote
        </button>
      )}
      <p className="next">A new set of bots arrives tomorrow.</p>
    </section>
  );
};

export const App = () => {
  const [today, setToday] = useState<TodayResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [probes, setProbes] = useState<Probe[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [streak, setStreak] = useState<Streak | null>(null);
  const [selected, setSelected] = useState<BotId | null>(null);
  const [armed, setArmed] = useState<BotId | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getToday()
      .then((t) => {
        setToday(t);
        setStreak(t.streak);
        if (t.loggedIn) {
          setProbes(t.probes);
          setResult(t.result);
        } else {
          const local = loadLocal(t.puzzle.day);
          if (local) {
            setProbes(local.probes);
            setResult(local.result);
          }
        }
      })
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Could not load'));
  }, []);

  if (error) {
    return (
      <main className="app center">
        <p className="muted">The bots are offline: {error}</p>
      </main>
    );
  }
  if (!today) {
    return (
      <main className="app center">
        <div className="loader">
          {BOT_IDS.map((b) => (
            <Avatar key={b} bot={b} size={28} />
          ))}
        </div>
      </main>
    );
  }

  const { puzzle, maxProbes, loggedIn } = today;
  const left = maxProbes - probes.length;
  const done = result !== null;

  const ask = async (bot: BotId, kind: ProbeKind) => {
    if (busy || done) return;
    if (probes.some((p) => p.bot === bot && p.kind === kind)) return;
    if (left <= 0) {
      showToast('No questions left. Make your call.');
      return;
    }
    setBusy(true);
    try {
      const r = await probe(bot, kind);
      const next = [...probes, r.probe];
      setProbes(next);
      if (!loggedIn) saveLocal(puzzle.day, { probes: next, result: null });
    } catch (e) {
      showToast(e instanceof Error ? e.message : 'Try again');
    } finally {
      setBusy(false);
    }
  };

  const callIt = async (bot: BotId) => {
    if (busy || done) return;
    if (armed !== bot) {
      setArmed(bot);
      return;
    }
    setBusy(true);
    try {
      const r = await accuse(bot, probes.length);
      setResult(r.result);
      if (r.streak) setStreak(r.streak);
      if (!loggedIn) saveLocal(puzzle.day, { probes, result: r.result });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      showToast(e instanceof Error ? e.message : 'Try again');
    } finally {
      setBusy(false);
      setArmed(null);
    }
  };

  return (
    <main className="app">
      <header className="top">
        <div>
          <h1 className="logo" data-text="HALLUCINATION">
            HALLUCINATION
          </h1>
          <div className="sub">
            #{puzzle.day} · {puzzle.topic}
          </div>
        </div>
        {!done && <ProbeDots left={left} max={maxProbes} />}
      </header>

      {done && result && (
        <ResultCard
          result={result}
          streak={streak}
          loggedIn={loggedIn}
          day={puzzle.day}
          topic={puzzle.topic}
          commented={today.commented}
        />
      )}

      <div className="you">
        <span className="you-label">You asked</span>
        <p>{puzzle.question}</p>
      </div>

      {!done && (
        <p className="hint">
          {probes.length === 0
            ? 'Four bots are telling the truth. One made it up. Tap a bot to question it.'
            : left > 0
              ? `${left} question${left === 1 ? '' : 's'} left. Look for a bot that contradicts itself.`
              : 'Out of questions. Tap a bot and accuse it.'}
        </p>
      )}

      <ol className="bots">
        {puzzle.answers.map(({ bot, answer }) => {
          const p = BOTS[bot];
          const mine = probes.filter((x) => x.bot === bot);
          const open = selected === bot && !done;
          const isLiar = done && result?.liar === bot;
          const mood = done ? (isLiar ? 'busted' : 'cleared') : 'idle';
          return (
            <li
              key={bot}
              className={`bot${open ? ' open' : ''}${isLiar ? ' liar' : ''}${done && !isLiar ? ' cleared' : ''}`}
              data-bot={bot}
            >
              <button
                className="bot-main"
                onClick={() => {
                  setArmed(null);
                  setSelected(open ? null : bot);
                }}
                disabled={done}
                aria-expanded={open}
              >
                <Avatar bot={bot} mood={mood} />
                <div className="bot-text">
                  <div className="bot-name">
                    {p.name} <span>{p.tagline}</span>
                  </div>
                  <p className="bubble">{answer}</p>
                </div>
              </button>
              {mine.length > 0 && (
                <div className="thread">
                  {mine.map((m) => (
                    <div key={m.kind} className="qa">
                      <span className="q">{PROBE_LABELS[m.kind]}</span>
                      <p className="a">{m.reply}</p>
                    </div>
                  ))}
                </div>
              )}
              {open && (
                <div className="controls">
                  <div className="chips">
                    {PROBE_KINDS.map((k) => {
                      const used = mine.some((m) => m.kind === k);
                      return (
                        <button
                          key={k}
                          className="chip"
                          disabled={used || left <= 0 || busy}
                          onClick={() => void ask(bot, k)}
                        >
                          {PROBE_LABELS[k]}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    className={armed === bot ? 'accuse armed' : 'accuse'}
                    onClick={() => void callIt(bot)}
                    disabled={busy}
                  >
                    {armed === bot ? `Tap again: ${p.name} is lying` : 'Accuse'}
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </main>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
