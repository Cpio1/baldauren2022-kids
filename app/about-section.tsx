'use client';

import { base, phone, tel } from './content';
import { Brush, Icon, Wave } from './illustrations';
import { useCopy } from './site-shell';

export default function AboutSection() {
  const t = useCopy();
  const about = t.about;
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
        <img className="garden" src={base+'/assets/garden.webp'} width="1536" height="1024" alt="" loading="lazy"/>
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
