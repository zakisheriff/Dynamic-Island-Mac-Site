'use client';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Clipboard, FileText, Laptop, Monitor, Pause, Share2, SkipBack, SkipForward, Volume2,
} from 'lucide-react';

/* Everything here is sized in em, so an island scales with its container. */

const Bars = () => (
  <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>
);

const Meter = ({ value }) => (
  <span className="meter"><span style={{ width: `${value}%` }} /></span>
);

const views = {
  closed: { w: 11.6, h: 2.1, body: null },
  music: {
    w: 25, h: 9.6,
    body: (
      <div className="is-music">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/JVKE_-_Golden_Hour.png" alt="" />
        <div className="is-music-main">
          <div className="is-row">
            <div><b>Golden Hour</b><small>JVKE</small></div>
            <Bars />
          </div>
          <div className="is-seek"><small>0:05</small><Meter value={15} /><small>-3:08</small></div>
          <div className="is-keys">
            <SkipBack fill="currentColor" /><Pause className="lg" fill="currentColor" strokeWidth={0} /><SkipForward fill="currentColor" />
          </div>
        </div>
      </div>
    ),
  },
  calendar: {
    w: 24, h: 8.6,
    body: (
      <div className="is-cal">
        <div className="is-days">
          {['M', 'T', 'W', 'T', 'F'].map((d, i) => (
            <span key={i} data-on={i === 2 || undefined}><small>{d}</small><b>{12 + i}</b></span>
          ))}
        </div>
        <div className="is-event" style={{ '--c': '#ff375f' }}><b>Design review</b><small>10:00</small></div>
        <div className="is-event" style={{ '--c': '#0a84ff' }}><b>Lunch with Sam</b><small>12:30</small></div>
      </div>
    ),
  },
  files: {
    w: 24, h: 8.6,
    body: (
      <div className="is-files">
        <div className="is-share"><Share2 /><small>Share</small></div>
        <div className="is-shelf">
          <span><FileText /><small>Notes.pdf</small></span>
          <span className="pic"><i /><small>Photo.jpg</small></span>
          <span><Clipboard /><small>Copy.txt</small></span>
        </div>
      </div>
    ),
  },
  volume: {
    w: 19, h: 4.8,
    body: <div className="is-level"><Volume2 fill="currentColor" /><Meter value={64} /></div>,
  },
  displays: {
    w: 19, h: 6.2,
    body: <div className="is-icons"><Laptop /><Monitor /></div>,
  },
  keys: {
    w: 21, h: 6.2,
    body: <div className="is-icons"><kbd>⌘</kbd><kbd>⇧</kbd><kbd>I</kbd></div>,
  },
  mirror: {
    w: 14, h: 11,
    body: (
      <div className="is-icons">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <span className="is-mirror"><img src="/logo.png" alt="" /></span>
      </div>
    ),
  },
  colors: {
    w: 22, h: 6.2,
    body: (
      <div className="is-icons">
        {['#ff375f', '#ff9f0a', '#30d158', '#0a84ff', '#bf5af2'].map((c) => (
          <i className="is-swatch" key={c} style={{ background: c }} />
        ))}
      </div>
    ),
  },
};

export default function Island({ view = 'closed', floating = false }) {
  const { w, h, body } = views[view];
  return (
    <motion.div
      className="island"
      data-floating={floating || undefined}
      initial={false}
      animate={{ width: `${w}em`, height: `${h}em` }}
      transition={{ type: 'spring', stiffness: 260, damping: 26, mass: 0.9 }}
    >
      <div className="island-clip">
        <AnimatePresence initial={false}>
          <motion.div
            key={view}
            className="island-body"
            style={{ width: `${w}em`, height: `${h}em` }}
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.35, delay: 0.1 } }}
            exit={{ opacity: 0, scale: 0.92, filter: 'blur(8px)', transition: { duration: 0.16 } }}
          >
            {body}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
