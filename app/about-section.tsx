'use client';

import { useRef } from 'react';
import { base, phone, tel } from './content';
import { Brush, Icon, Wave } from './illustrations';
import { useCopy } from './site-shell';

export default function AboutSection() {
  const t = useCopy();
  const about = t.about;
  const viewer = useRef<HTMLDialogElement>(null);
  const yard = base + '/assets/baldauren-yard.webp';
  return <section id="about" aria-labelledby="about-title">
    <div className="about-story">
      <div className="wrap split">
        <div className="story-text">
          <h2 id="about-title">{t.nav[0]}<Brush/></h2>
          <p>{about.lead}</p>
          <p>{about.groups}</p>
          <p>{about.day}</p>
          <a href="#groups" className="inline-link"><Icon name="people"/>{t.seeGroups}</a>
        </div>
        <button type="button" className="yard-print" aria-haspopup="dialog"
          aria-label={about.enlarge + '. ' + about.photo} onClick={()=>viewer.current?.showModal()}>
          <img src={yard} width="1448" height="1086" alt={about.photo} loading="lazy"/>
          <span aria-hidden="true" className="yard-zoom">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6M10 7v6"/>
            </svg>
          </span>
        </button>
        <dialog ref={viewer} className="yard-viewer" aria-label={about.photo}
          onClick={event=>{ if (event.target===event.currentTarget) event.currentTarget.close(); }}>
          <img src={yard} width="1448" height="1086" alt={about.photo} loading="lazy"/>
          <button type="button" aria-label={about.closePhoto} onClick={()=>viewer.current?.close()}>
            <Icon name="close"/>
          </button>
        </dialog>
      </div>
      <Wave/>
    </div>
    <div className="wrap visit">
      <div>
        <h3 id="visit-title">{about.visit}</h3>
        <p>{about.invite}</p>
      </div>
      <div className="visit-actions">
        <a className="button primary" href={tel}><Icon name="phone"/>{phone}</a>
        <a className="inline-link" href="#contacts"><Icon name="pin"/>{about.route}</a>
      </div>
    </div>
  </section>;
}
