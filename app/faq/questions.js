import { REQUIREMENTS, SUMMARY } from '../site';

export const questions = [
  ['What is Dynamic Island Mac?', SUMMARY],
  ['Is Dynamic Island Mac free?', 'Yes. Dynamic Island Mac is completely free. There is no trial, no subscription and no paid tier.'],
  ['Which Macs does it work on?', `It needs ${REQUIREMENTS}. Intel Macs are not supported.`],
  ['Does it work on a Mac without a notch?', 'Yes. On a Mac or external display without a notch, the app draws its own island at the top center of the screen. You can show it on one display or on all of them.'],
  ['How do I install it?', 'Download the .dmg file, open it, and drag Dynamic Island by The Atom onto the Applications folder. Then open the app from Applications.'],
  ['Why does macOS say it cannot verify the app?', 'The app has not been through notarization, which is Apple\'s check for apps shared outside the App Store. If you downloaded it from this site and want to continue, open System Settings, choose Privacy & Security, scroll to the message about Dynamic Island and click Open Anyway.'],
  ['Which music apps does it support?', 'Apple Music, Spotify and YouTube Music. YouTube Music needs a separate companion desktop app. On some versions of macOS there is also a Now Playing option that follows whatever is playing on your Mac.'],
  ['Can it replace the macOS volume and brightness display?', 'Yes. Open settings, choose HUDs, allow Accessibility access and turn on Replace system HUD. Volume, screen brightness and keyboard brightness then appear in the notch.'],
  ['What permissions does it need?', 'None are needed to start. Accessibility is used for the volume and brightness display, Calendar for showing events, Camera for the mirror, and Automation for talking to your music app. Each one is only for its own feature.'],
  ['What are the keyboard shortcuts?', 'Command Shift I opens and closes the island. Command Shift H shows the current song title and artist for a few seconds. You can change both in settings.'],
  ['Is it made by Apple?', 'No. Dynamic Island Mac is an independent app made by The Atom. It is not affiliated with or endorsed by Apple. Dynamic Island began as an iPhone feature, and macOS does not include it.'],
  ['Who makes Dynamic Island Mac?', 'The Atom, a digital initiative founded by Zaki Sheriff that makes free software. You can see its other work at theatom.lk.'],
].map(([question, answer]) => ({ question, answer }));
