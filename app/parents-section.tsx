'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import { instagram, phone, tel } from './content';
import { Brush, Heart, Icon, Rainbow, Wave } from './illustrations';
import { useCopy } from './site-shell';
import './parents.css';

const categories = ['adaptation', 'home', 'daily'] as const;
const tabIcons = ['sprout', 'home', 'sun'] as const;
const itemIcons = {
  home: ['gem', 'beads', 'scissors', 'medicine', 'device', 'fork'],
  daily: ['clock', 'moon', 'shirt', 'pulse', 'chat', 'people'],
} as const;

function Adaptation() {
  const {guide} = useCopy();
  const [pace, setPace] = useState(0);
  return <div className="adaptation">
    <div className="pace">
      <div className="pace-intro">
        <Rainbow/>
        <h3>{guide.pace}</h3>
        <p>{guide.intro}</p>
      </div>
      {guide.types.map(([title, tip], i) =>
        <div key={i} className="pace-option">
          <button type="button" aria-expanded={pace===i} aria-controls={'pace-'+i}
            onClick={() => setPace(pace===i ? -1 : i)}>
            <span className="pace-dot" aria-hidden="true"/>
            {title}<Icon name="down"/>
          </button>
          <p id={'pace-'+i} hidden={pace!==i}>{tip}</p>
        </div>
      )}
      <Wave/>
    </div>
    <div className="support">
      <h3>{guide.support}</h3>
      {guide.tips.map(([title, tip], i) =>
        <details key={i} name="support" open={i===0}>
          <summary>{title}<Icon name="plus"/></summary>
          <p>{tip}</p>
        </details>
      )}
    </div>
  </div>;
}

function Reminders({kind}: {kind:'home'|'daily'}) {
  const {guide} = useCopy();
  return <>
    <p className="guide-note">{kind==='home' ? guide.homeNote : guide.dailyNote}</p>
    <ol className="reminders">
      {guide[kind].map(([title, detail], i) =>
        <li key={i}>
          <span className="reminder-mark">
            <Icon name={itemIcons[kind][i]}/>
            {kind==='daily' && <b aria-hidden="true">{i+1}</b>}
          </span>
          <div><h3>{title}</h3><p>{detail}</p></div>
        </li>
      )}
    </ol>
  </>;
}

function Questions() {
  const t = useCopy();
  return <div className="parent-faq">
    <h3>{t.guide.faq}</h3>
    <div className="questions">
      {t.faqs.map(([question,answer],i)=>
        <details key={i} name="faq">
          <summary>{question}<Icon name="plus"/></summary>
          <p>{answer}</p>
          {i===0&&<a href={tel} className="inline-link"><Icon name="phone"/>{phone}</a>}
          {i===2&&<a href={instagram} target="_blank" rel="noreferrer" className="inline-link"><Icon name="instagram"/>@bal_dauren2022</a>}
        </details>)}
    </div>
  </div>;
}

export default function ParentsSection() {
  const {parents, guide} = useCopy();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = categories.length;
    let next;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % count; break;
      case 'ArrowLeft': next = (index + count - 1) % count; break;
      case 'Home': next = 0; break;
      case 'End': next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return <section id="parents" aria-labelledby="parents-title" className="parents wrap">
    <h2 id="parents-title">{parents}<Brush/><Heart/></h2>
    <div className="guide-tabs" role="tablist" aria-labelledby="parents-title">
      {categories.map((key, i) =>
        <button key={key} type="button" role="tab" id={'tab-'+key} aria-controls={'guide-'+key}
          ref={el => {tabs.current[i] = el;}} aria-selected={active===i} tabIndex={active===i ? 0 : -1}
          onKeyDown={event => navigate(event, i)} onClick={() => setActive(i)}>
          <Icon name={tabIcons[i]}/>
          <span>{guide.tabs[i]}</span>
          <span className="short-name">{guide.shortTabs[i]}</span>
        </button>
      )}
    </div>
    {categories.map((key, i) =>
      <div role="tabpanel" key={key} id={'guide-'+key} aria-labelledby={'tab-'+key}
        hidden={active!==i} tabIndex={0} className="guide-panel">
        <p className="guide-caption">{guide.tabs[i]}</p>
        {key==='adaptation' ? <Adaptation/> : <Reminders kind={key}/>}
      </div>
    )}
    <Questions/>
  </section>;
}
