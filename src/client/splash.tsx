import './index.css';

import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { requestExpandedMode } from '@devvit/web/client';
import type { MetaResponse } from '../shared/types';
import { BOT_IDS } from '../shared/types';
import { Avatar } from './Avatar';
import { getMeta } from './api';

export const Splash = () => {
  const [meta, setMeta] = useState<MetaResponse | null>(null);
  useEffect(() => {
    getMeta()
      .then(setMeta)
      .catch(() => setMeta(null));
  }, []);
  return (
    <main className="splash">
      <div className="splash-meta">{meta ? `#${meta.day} · ${meta.topic}` : ' '}</div>
      <h1 className="logo big" data-text="HALLUCINATION">
        HALLUCINATION
      </h1>
      <div className="lineup">
        {BOT_IDS.map((b, i) => (
          <span key={b} className="bob" style={{ animationDelay: `${i * 0.18}s` }}>
            <Avatar bot={b} size={48} />
          </span>
        ))}
      </div>
      <p className="tagline">Five bots. One is confidently making it up.</p>
      <button
        className="btn primary wide"
        onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')}
      >
        {meta?.played ? 'See your result' : 'Find the liar'}
      </button>
      <div className="splash-foot">
        {meta && meta.players > 0 ? `${meta.players} detectives so far today` : 'New bots every day'}
      </div>
    </main>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Splash />
  </StrictMode>
);
