/* Translates between the site's own commands and the Windows ones people see and type.
   toShell: what a button "types". fromShell: what a typed line means. */
export const FOLDERS = ['projects', 'building', 'tools', 'research', 'designs'];

const SHOW: Record<string, string> = {
  demos: 'dir *.exe',
  about: 'type about.txt',
  path: 'git log --graph',
  contact: 'start contact.exe',
  guestbook: 'notepad guestbook.txt',
  home: 'taskkill /f /im *',
  snake: 'start snake.exe',
  sleep: 'shutdown /h',
  room: 'start room.html',
  surprise: 'start %RANDOM%.exe',
  clear: 'cls',
};
/* Real "color" codes, matched to the closest theme. */
const COLORS: Record<string, string> = {
  '0a': 'matrix',
  '2': 'matrix',
  '0b': 'cyan',
  '0e': 'amber',
  '06': 'amber',
  '09': 'arch',
  '07': 'min',
  '0f': 'min',
};

export function toShell(cmd: string, isPicture: (slug: string) => boolean = () => false): string {
  const [c, ...rest] = cmd.trim().split(/\s+/);
  const q = rest.join(' ');
  if (!q && FOLDERS.includes(c)) return `start ${c}`;
  if (!q && SHOW[c]) return SHOW[c];
  if (q && (c === 'open' || c === 'run')) return `start ${q.replace(/\s+/g, '-')}.${isPicture(q) ? 'png' : 'exe'}`;
  if (q && c === 'find') return `findstr /i "${q}" *.*`;
  if (q && c === 'theme') return `color ${q}`;
  return cmd;
}

/** "C:\projects\hush.exe" becomes "hush". */
const bare = (s: string) =>
  s
    .replace(/^"|"$/g, '')
    .replace(/^c:/i, '')
    .split(/[\\/]/)
    .filter(Boolean)
    .pop()
    ?.replace(/\.(exe|txt|png|pdf|html|dir)$/i, '') ?? '';

export function fromShell(line: string): string {
  const s = line.trim().replace(/^c:\\[^>]*>\s*/i, '');
  const [first, ...rest] = s.split(/\s+/);
  const c = first.toLowerCase(),
    q = rest.join(' ');
  if (/^(start|explorer|notepad|type|call)(\.exe)?$/.test(c)) {
    const args = rest.filter(a => !/^\/\w+$/.test(a) && a !== '""').join(' ');
    if (!args) return c.startsWith('explorer') ? 'dir' : `usage ${c}`;
    if (/%random%/i.test(args)) return 'surprise';
    if (args === '.') return 'dir';
    const b = bare(args).toLowerCase();
    return b in SHOW || FOLDERS.includes(b) || b === 'help' ? b : `open ${b}`;
  }
  if (c === 'dir' || c === 'ls') {
    const d = rest
      .filter(a => !/^[/-]\w+$/.test(a))
      .join(' ')
      .toLowerCase();
    if (/^\*\.exe$/.test(d)) return 'demos';
    return `dir ${/^(c:)?\\?$|^\*(\.\*)?$/.test(d) ? '' : bare(d)}`.trim();
  }
  if (c === 'cd' || c === 'chdir') return `cd ${/^(\.\.|~|\\|\/|c:\\?)?$/i.test(q) ? '\\' : bare(q).toLowerCase()}`;
  if (c.startsWith('cd\\') || c === 'cd..') return 'cd \\';
  if (c === 'findstr' || c === 'grep') {
    const m = s.match(/"([^"]*)"/);
    return `find ${m ? m[1] : (rest.filter(a => !/^[/-]\w+$/.test(a) && !/^\*/.test(a))[0] ?? '')}`.trim();
  }
  if (c === 'color') return `theme ${COLORS[q.toLowerCase()] ?? q.toLowerCase()}`.trim();
  if (c === 'git') return /^log\b/.test(q) ? 'path' : 'git';
  if (c === 'shutdown') return 'sleep';
  if (c === 'taskkill') {
    const im = q.match(/\/im\s+(\S+)/i)?.[1];
    return !im ? 'usage taskkill' : /^\*/.test(im) ? 'home' : `kill ${bare(im).toLowerCase()}`;
  }
  if (c === 'cls') return 'clear';
  if (c === 'del' || c === 'format' || c === 'erase') return 'rm';
  if (/^[\w-]+\.(exe|txt|png|pdf|html)$/i.test(s)) return fromShell(`start ${s}`);
  return s;
}

export const VERBS = [
  'dir',
  'cd',
  'start',
  'type',
  'cls',
  'help',
  'findstr',
  'color',
  'tree',
  'tasklist',
  'taskkill',
  'ping',
  'ver',
  'systeminfo',
  'hostname',
  'whoami',
  'ipconfig',
  'date',
  'time',
  'echo',
  'git',
  'qr',
  'sign',
];
