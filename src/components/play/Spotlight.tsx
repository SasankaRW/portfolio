'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Item } from '@/data/items';
import { hrefOf } from '@/data/items';
import { Icon } from '@/components/ui/Icon';
import { Chip } from '@/components/ui/Chip';
import { PlayDemo, PLAY_HINT } from './PlayDemo';
import s from '@/components/sections/sections.module.css';

/* Projects you can play with, plus one live site to look around. Only the open tab's demo is mounted. */
export function Spotlight({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const x = items[i];
  const hint = x.playable ? PLAY_HINT[x.playable] : ['Look around', x.summary];
  return (
    <div className={s.spot}>
      <div className={s.spv}>
        {x.playable ? <PlayDemo key={x.slug} kind={x.playable} /> : x.image && <Image src={x.image} alt={`Screenshot of ${x.name}`} fill sizes="(max-width: 899px) 100vw, 60vw" style={{ objectFit: 'cover', objectPosition: 'top' }} />}
      </div>
      <div className={s.spi}>
        <div className={s.spd} key={x.slug}>
          <div className={s.meta}><Chip status="Live"><Icon name="sports_esports" />{hint[0]}</Chip><span className={s.pf}>{x.platform}</span></div>
          <h3>{x.name}</h3>
          <p>{x.playable ? hint[1] : x.summary}</p>
          <div className={s.row}>
            {x.action?.href && <a className="btn btn-fill" href={x.action.href} target="_blank" rel="noopener"><Icon name={x.action.icon} />{x.action.label}</a>}
            <Link className="btn" href={hrefOf(x)}>Details</Link>
          </div>
        </div>
        <div className={s.tabs} role="tablist">
          {items.map((t, j) => <button key={t.slug} role="tab" aria-selected={i === j} onClick={() => setI(j)}><span>{t.name}</span><small>{t.playable ? PLAY_HINT[t.playable][0] : 'Look around'}</small></button>)}
        </div>
      </div>
    </div>
  );
}
