/* Renders the site's existing long descriptions: ### headings, - bullets, **bold** and paragraphs. */
const bold = (t: string) => t.split(/(\*\*.*?\*\*)/g).map((p, i) => p.startsWith('**') && p.endsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p);

export function Prose({ text, className = '' }: { text: string; className?: string }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { out.push(<ul key={out.length}>{list.map((l, i) => <li key={i}>{bold(l)}</li>)}</ul>); list = []; } };
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('- ')) { list.push(line.slice(2)); continue; }
    flush();
    if (!line) continue;
    if (line.startsWith('### ')) out.push(<h4 key={out.length}>{line.slice(4)}</h4>);
    else out.push(<p key={out.length}>{bold(line.replace(/^\*(.*)\*$/, '$1'))}</p>);
  }
  flush();
  return <div className={className}>{out}</div>;
}
