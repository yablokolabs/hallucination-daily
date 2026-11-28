import type { BotId, ProbeKind } from './types';

export type BotProfile = {
  id: BotId;
  name: string;
  tagline: string;
  color: string;
  soft: string;
};

export const BOTS: Record<BotId, BotProfile> = {
  orbit: {
    id: 'orbit',
    name: 'ORBIT',
    tagline: 'Relentlessly helpful',
    color: '#4cc9f0',
    soft: '#4cc9f01f',
  },
  quill: {
    id: 'quill',
    name: 'Prof. Quill',
    tagline: 'Has read everything, twice',
    color: '#c8a2ff',
    soft: '#c8a2ff1f',
  },
  byte: {
    id: 'byte',
    name: 'BYTE-9',
    tagline: 'Facts. Only facts.',
    color: '#7ae582',
    soft: '#7ae5821f',
  },
  mabel: {
    id: 'mabel',
    name: 'Mabel',
    tagline: 'Your nan, but a chatbot',
    color: '#ffb35c',
    soft: '#ffb35c1f',
  },
  vex: {
    id: 'vex',
    name: 'VEX',
    tagline: 'Answers. Reluctantly.',
    color: '#ff5d8f',
    soft: '#ff5d8f1f',
  },
};

export const PROBE_LABELS: Record<ProbeKind, string> = {
  source: 'Source?',
  how: 'How so?',
  sure: 'You sure?',
};
