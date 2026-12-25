'use client';
import { GlassButton } from '@zakisheriff/liquid-glass';
import { BLUE, DMG } from './links';

export default function DownloadButton(props) {
  return <GlassButton variant="filled" tint={BLUE} {...DMG} {...props}>Download Free</GlassButton>;
}
