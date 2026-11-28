export type BotId = 'orbit' | 'quill' | 'byte' | 'mabel' | 'vex';

export type ProbeKind = 'source' | 'how' | 'sure';

export type BotAnswer = {
  bot: BotId;
  answer: string;
};

export type PublicPuzzle = {
  day: number;
  topic: string;
  question: string;
  answers: BotAnswer[];
};

export type Probe = {
  bot: BotId;
  kind: ProbeKind;
  reply: string;
};

export type Shares = Record<BotId, number>;

export type Result = {
  accused: BotId;
  liar: BotId;
  caught: boolean;
  slip: string;
  probesLeft: number;
  shares: Shares;
  players: number;
};

export type Streak = {
  current: number;
  best: number;
  caught: number;
  played: number;
};

export type TodayResponse = {
  type: 'today';
  puzzle: PublicPuzzle;
  probes: Probe[];
  result: Result | null;
  streak: Streak | null;
  loggedIn: boolean;
  maxProbes: number;
  commented: boolean;
};

export type ProbeRequest = { bot: BotId; kind: ProbeKind };
export type ProbeResponse = { type: 'probe'; probe: Probe; probesLeft: number };

export type AccuseRequest = { bot: BotId; probesUsed?: number };
export type AccuseResponse = {
  type: 'accuse';
  result: Result;
  streak: Streak | null;
};

export type MetaResponse = {
  type: 'meta';
  day: number;
  topic: string;
  players: number;
  played: boolean;
};

export type CommentResponse = { type: 'comment'; ok: true };
export type SubscribeResponse = { type: 'subscribe'; ok: true };

export type ErrorResponse = { type: 'error'; message: string };

export const BOT_IDS: BotId[] = ['orbit', 'quill', 'byte', 'mabel', 'vex'];
export const PROBE_KINDS: ProbeKind[] = ['source', 'how', 'sure'];
export const MAX_PROBES = 3;
