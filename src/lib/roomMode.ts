export type RoomMode = 'morning' | 'work' | 'evening' | 'gaming' | 'night';

/** What Sas is up to at a given Colombo hour (0–23) and short weekday ('Mon'…'Sun'). */
export function roomMode(hour: number, day: string): RoomMode {
  const weekday = day !== 'Sat' && day !== 'Sun';
  if (hour >= 23 || hour < 7) return 'night';
  if (hour < 9) return 'morning';
  if (hour < 18 && weekday) return 'work';
  if ((day === 'Fri' || day === 'Sat') && hour >= 20) return 'gaming';
  return 'evening';
}
