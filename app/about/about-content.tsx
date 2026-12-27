'use client';

import Link from 'next/link';
import { base, phone, tel } from '../content';
import { Brush, Icon, Wave } from '../illustrations';
import { useCopy } from '../site-shell';

export default function AboutContent() {
  const t = useCopy();
  const about = t.about;
  return <div className="about-page">
    <section className="about-story" aria-labelledby="about-title">
      <div className="wrap split">
        <div className="story-text">
          <Link href="/" className="home-link"><Icon name="home"/>{about.home}</Link>
          <h1 id="about-title">{t.nav[0]}<Brush/></h1>
          <p>{about.lead}</p>
          <p>{about.groups}</p>
          <p>{about.day}</p>
          <Link href="/#groups" className="inline-link"><Icon name="people"/>{t.seeGroups}</Link>
        </div>
        <img className="garden" src={base+'/assets/garden.webp'} width="1536" height="1024" alt="" fetchPriority="high"/>
      </div>
      <Wave/>
    </section>
    <section className="wrap visit" aria-labelledby="visit-title">
      <div>
        <h2 id="visit-title">{about.visit}</h2>
        <p>{about.invite}</p>
      </div>
      <div className="visit-actions">
        <a className="button primary" href={tel}><Icon name="phone"/>{phone}</a>
        <Link className="inline-link" href="/#contacts"><Icon name="pin"/>{about.route}</Link>
      </div>
    </section>
  </div>;
}
