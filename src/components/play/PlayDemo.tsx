import type { Playable } from '@/data/items';
import { CanvasDemo } from './CanvasDemo';
import { Scoreboard } from './Scoreboard';
import { PcBuilder } from './PcBuilder';
import s from './play.module.css';

export const PLAY_HINT: Record<Playable, [string, string]> = {
  rover: ['Drive it', 'Tap the floor to send the rover somewhere. When you stop, it hunts for the beacons by itself.'],
  score: ['Score it', 'Tap +1, +2 or +3 and run the clock, like the real app at tournaments.'],
  pc: ['Build one', 'Add the parts to put a PC together, the idea behind OmniwareWeb’s PC builder.'],
  rfid: ['Spin it', 'Drag to turn the room. Every tag leaves a trail of where it has been.'],
};

/* The live demo for a playable project. */
export function PlayDemo({ kind }: { kind: Playable }) {
  if (kind === 'score') return <Scoreboard />;
  if (kind === 'pc') return <PcBuilder />;
  return <div className={`${s.canvasWrap} ${s[kind]}`}><CanvasDemo kind={kind} label={PLAY_HINT[kind][1]} /></div>;
}
