import type {
  AccuseResponse,
  BotId,
  CommentResponse,
  MetaResponse,
  ProbeKind,
  ProbeResponse,
  SubscribeResponse,
  TodayResponse,
} from '../shared/types';

const call = async <T>(path: string, body?: unknown): Promise<T> => {
  const init: RequestInit = body
    ? {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }
    : {};
  const res = await fetch(path, init);
  const data = await res.json();
  if (!res.ok) {
    const msg =
      typeof data === 'object' && data !== null && 'message' in data
        ? String(data.message)
        : `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
};

export const getToday = () => call<TodayResponse>('/api/today');
export const getMeta = () => call<MetaResponse>('/api/meta');
export const probe = (bot: BotId, kind: ProbeKind) =>
  call<ProbeResponse>('/api/probe', { bot, kind });
export const accuse = (bot: BotId, probesUsed: number) =>
  call<AccuseResponse>('/api/accuse', { bot, probesUsed });
export const postComment = () => call<CommentResponse>('/api/comment', {});
export const subscribe = () => call<SubscribeResponse>('/api/subscribe', {});
