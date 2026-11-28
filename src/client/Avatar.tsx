import type { ReactNode } from 'react';
import type { BotId } from '../shared/types';
import { BOTS } from '../shared/bots';

type Props = { bot: BotId; size?: number; mood?: 'idle' | 'busted' | 'cleared' };

export const Avatar = ({ bot, size = 44, mood = 'idle' }: Props) => {
  const c = BOTS[bot].color;
  const ink = '#0e0e16';
  const eyes =
    mood === 'busted' ? (
      <g stroke={ink} strokeWidth="3" strokeLinecap="round">
        <path d="M15 19l6 6M21 19l-6 6M27 19l6 6M33 19l-6 6" />
      </g>
    ) : null;
  const faces: Record<BotId, ReactNode> = {
    orbit: (
      <>
        <ellipse cx="24" cy="24" rx="22" ry="8" fill="none" stroke={c} strokeWidth="2" opacity="0.6" transform="rotate(-18 24 24)" />
        <circle cx="24" cy="24" r="15" fill={c} />
        {eyes ?? (
          <>
            <circle cx="18.5" cy="22" r="3" fill={ink} />
            <circle cx="29.5" cy="22" r="3" fill={ink} />
            <path d="M18 29q6 5 12 0" stroke={ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        )}
      </>
    ),
    quill: (
      <>
        <rect x="9" y="8" width="30" height="32" rx="9" fill={c} />
        <path d="M30 4l4 8" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
        {eyes ?? (
          <>
            <circle cx="18" cy="22" r="2.6" fill={ink} />
            <circle cx="30" cy="22" r="5" fill="none" stroke={ink} strokeWidth="2" />
            <circle cx="30" cy="22" r="2.2" fill={ink} />
            <path d="M35 24l2 9" stroke={ink} strokeWidth="1.5" />
            <path d="M19 32h10" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
      </>
    ),
    byte: (
      <>
        <rect x="8" y="10" width="32" height="28" rx="3" fill={c} />
        <path d="M24 10V4" stroke={c} strokeWidth="2.5" />
        <circle cx="24" cy="4" r="2.5" fill={c} />
        {eyes ?? (
          <>
            <rect x="13" y="17" width="22" height="8" rx="2" fill={ink} />
            <rect x="16" y="19.5" width="4" height="3" fill={c} />
            <rect x="28" y="19.5" width="4" height="3" fill={c} />
            <path d="M16 31h4M22 31h4M28 31h4" stroke={ink} strokeWidth="2.5" />
          </>
        )}
      </>
    ),
    mabel: (
      <>
        <circle cx="24" cy="9" r="6" fill={c} />
        <circle cx="24" cy="27" r="16" fill={c} />
        {eyes ?? (
          <>
            <circle cx="18" cy="25" r="4.5" fill="none" stroke={ink} strokeWidth="1.8" />
            <circle cx="30" cy="25" r="4.5" fill="none" stroke={ink} strokeWidth="1.8" />
            <path d="M22.5 25h3" stroke={ink} strokeWidth="1.8" />
            <circle cx="18" cy="25" r="1.6" fill={ink} />
            <circle cx="30" cy="25" r="1.6" fill={ink} />
            <path d="M20 34q4 3 8 0" stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </>
        )}
      </>
    ),
    vex: (
      <>
        <path d="M24 5l18 34H6z" fill={c} strokeLinejoin="round" />
        {eyes ?? (
          <>
            <path d="M15 22l7 3M33 22l-7 3" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="19" cy="28" r="2.2" fill={ink} />
            <circle cx="29" cy="28" r="2.2" fill={ink} />
            <path d="M20 34h8" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label={BOTS[bot].name}
      className={mood === 'cleared' ? 'avatar avatar-dim' : 'avatar'}
    >
      {faces[bot]}
    </svg>
  );
};
