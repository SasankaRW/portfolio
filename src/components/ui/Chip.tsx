import s from './ui.module.css';

const TONE: Record<string, string> = {
  'Try it here': 'go', Live: 'go', Download: 'dl', Read: 'dl', 'In progress': 'wip', 'In daily use': 'use', Learning: 'use', 'Coming soon': 'soon',
};
export const toneOf = (status: string) => TONE[status] ?? 'plain';

export function Chip({ status, children }: { status: string; children?: React.ReactNode }) {
  return <span className={`${s.chip} ${s[toneOf(status)] ?? ''}`}>{children ?? status}</span>;
}
