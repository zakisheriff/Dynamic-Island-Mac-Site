'use client';
import { useEffect, useRef, useState } from 'react';
import { MotionConfig, useInView, useReducedMotion } from 'framer-motion';
import { GlassSegmented } from '@zakisheriff/liquid-glass';
import MacBook from './MacBook';
import DownloadButton from './DownloadButton';
import { ATOM } from './links';

const activities = [
  { label: 'Music', view: 'music' },
  { label: 'Calendar', view: 'calendar' },
  { label: 'Files', view: 'files' },
  { label: 'Battery', view: 'battery' },
  { label: 'Volume', view: 'volume' },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const stage = useRef(null);
  const visible = useInView(stage, { amount: 0.3 });
  const still = useReducedMotion();

  // Plays through the activities until someone picks one.
  useEffect(() => {
    if (touched || still || !visible) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % activities.length), 3600);
    return () => clearInterval(id);
  }, [touched, still, visible]);

  return (
    <MotionConfig reducedMotion="user">
      <section className="tile hero" id="top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-logo" src="/logo.png" alt="Dynamic Island Mac logo" width={256} height={256} />
        <h1>Dynamic Island Mac <span>by <a href={ATOM} target="_blank" rel="noopener noreferrer">The Atom</a></span></h1>
        <div className="actions">
          <DownloadButton id="hero-download-btn" />
        </div>

        <div className="stage" ref={stage}>
          <MacBook view={activities[active].view} menuBar>
            <div className="stage-picker">
              <GlassSegmented
                options={activities.map((a) => a.label)}
                value={active}
                onChange={(i) => { setTouched(true); setActive(i); }}
                aria-label="Preview an activity"
              />
            </div>
          </MacBook>
        </div>
      </section>
    </MotionConfig>
  );
}
