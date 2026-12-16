/* The time in Colombo and a light-hearted guess at what Sasanka is doing. */
export interface ColomboTime { h: number; m: string; ampm: 'am' | 'pm'; status: string }

export function colomboNow(date: Date = new Date()): ColomboTime {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', weekday: 'short', hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date);
  const get = (t: string) => parts.find(p => p.type === t)!.value;
  const H = +get('hour'), m = get('minute'), weekend = ['Sat', 'Sun'].includes(get('weekday')), hm = H + +m / 60;
  const status = hm < 6.5 || hm >= 23.5 ? 'Asleep, probably. Messages wait till morning'
    : weekend ? (hm < 18 ? 'Weekend. Maybe at the basketball court' : 'Weekend. Probably building something')
    : hm < 9 ? 'Morning coffee, then Java'
    : hm < 18 ? 'At work, probably writing Java'
    : 'Evening. Probably building Argus';
  return { h: H % 12 || 12, m, ampm: H < 12 ? 'am' : 'pm', status };
}
