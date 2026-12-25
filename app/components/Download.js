'use client';
import { GlassButton } from '@zakisheriff/liquid-glass';
import { Download as DownloadIcon } from 'lucide-react';
import { BLUE, DMG } from './links';

export default function Download() {
  return (
    <section className="tile download" id="download">
      <h2>Completely free.<br />No catch.</h2>
      <GlassButton size="lg" variant="filled" tint={BLUE} icon={<DownloadIcon size={18} />} {...DMG} id="download-dmg-btn">
        Download .dmg for Free
      </GlassButton>
    </section>
  );
}
