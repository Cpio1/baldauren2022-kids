'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { base, groupNames, instagram, map, phone, tel } from './content';
import { Brush, Heart, Icon, Plane, Wave } from './illustrations';
import { useCopy } from './site-shell';

const factIcons = ['clock','people','book','fork'] as const;

function Spot({index}:{index:number}) {
  return <div className={'spot spot-'+index} aria-hidden="true">
    <img width="1254" height="1254" loading="lazy" src={base+'/assets/friends.webp'} alt=""/>
  </div>;
}

function Call({children}:{children:React.ReactNode}) {
  return <a className="button primary" href={tel}><Icon name="phone"/>{children}</a>;
}

export default function Home() {
  const t = useCopy();
  const [copied,setCopied] = useState(false);
  const [showCopyText,setShowCopyText] = useState(false);
  const copyField = useRef<HTMLTextAreaElement>(null);
  useEffect(()=>{
    setCopied(false);
    setShowCopyText(false);
  },[t]);
  useEffect(()=>{
    if (!copied) return;
    const id=setTimeout(()=>setCopied(false),2200);
    return ()=>clearTimeout(id);
  },[copied]);
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(t.address);
      setCopied(true);
    } catch {
      setShowCopyText(true);
      requestAnimationFrame(()=>{copyField.current?.focus();copyField.current?.select()});
    }
  }
  return <>
    <section aria-labelledby="page-title">
      <div className="intro relative isolate" style={{'--sky': 'url("'+base+'/assets/meadow.webp")'} as CSSProperties}>
        <img src={base+'/assets/meadow.webp'} alt="" fetchPriority="high" className="meadow" width="1900" height="828"/>
        <div className="wrap">
          <div className="hero-copy">
            <p className="location flex items-center"><Icon name="pin"/>{t.place}</p>
            <h1 id="page-title" lang="kk">Балдәурен <span className="year">2022<Brush/></span></h1>
            <p className="description">{t.intro}</p>
            <div className="hero-actions flex items-center flex-wrap">
              <Call>{t.call}</Call>
              <a href="#groups" className="button secondary"><Icon name="people"/>{t.seeGroups}</a>
            </div>
          </div>
        </div>
        <Wave/>
      </div>
      <dl className="wrap facts grid grid-cols-2 md:grid-cols-4">
        {t.facts.map(([value,label],i)=>
          <div key={i} className={'fact fact-'+i}>
            <dt><span className="stamp"><Icon name={factIcons[i]}/></span>{label}</dt>
            <dd>{value}</dd>
          </div>)}
      </dl>
    </section>
    <section id="groups" aria-labelledby="groups-title" className="groups">
      <div className="wrap relative">
        <Plane/>
        <h2 id="groups-title">{t.groups}<Brush/></h2>
        <div className="group-list grid grid-cols-1 sm:grid-cols-3">
          {groupNames.map((group,i)=>
            <article key={i} className={'group group-'+i}>
              <Spot index={i}/>
              <div className="group-text">
                <p className="age">{t.ages[i]}</p>
                <h3 lang="kk">{group}</h3>
                <p>{t.levels[i]}</p>
              </div>
            </article>)}
        </div>
      </div>
    </section>
    <section id="food" aria-labelledby="food-title" className="food relative">
      <Wave top/>
      <div className="wrap split">
        <div className="breakfast"><Spot index={3}/></div>
        <div className="meal-info">
          <h2 id="food-title">{t.meals}</h2>
          <p>{t.foodText}</p>
          <Call>{t.menuLink}</Call>
        </div>
      </div>
      <Wave/>
    </section>
    <section id="parents" aria-labelledby="parents-title" className="parents wrap">
      <div className="parent-title"><h2 id="parents-title">{t.parents}<Heart/></h2></div>
      <div className="questions">
        {t.faqs.map(([question,answer],i)=>
          <details key={i} name="faq">
            <summary>{question}<Icon name="plus"/></summary>
            <p>{answer}</p>
            {i===0&&<a href={tel} className="inline-link"><Icon name="phone"/>{phone}</a>}
            {i===2&&<a href={instagram} target="_blank" rel="noreferrer" className="inline-link"><Icon name="instagram"/>@bal_dauren2022</a>}
          </details>)}
      </div>
    </section>
    <section id="contacts" aria-labelledby="contact-title" className="contacts relative">
      <Wave top/>
      <div className="wrap split">
        <div className="contact-info">
          <h2 id="contact-title">{t.contact}</h2>
          <address>
            <a className="contact-row" href={tel}><Icon name="phone"/><span>{phone}</span></a>
            <a className="contact-row" href={instagram} target="_blank" rel="noreferrer" aria-label={t.openInstagram+' @bal_dauren2022'}><Icon name="instagram"/><span>@bal_dauren2022</span></a>
            <div className="contact-row"><Icon name="clock"/><span>08:00–18:00</span></div>
            <a className="contact-row address" href={map} target="_blank" rel="noreferrer" aria-label={t.address+'. '+t.maps}><Icon name="pin"/><span>{t.address}</span></a>
          </address>
          <div className="map-links flex flex-wrap items-center">
            <a className="button primary" href={map} target="_blank" rel="noreferrer"><Icon name="map"/>{t.maps}</a>
            <button className="copy" onClick={copyAddress} aria-live="polite"><Icon name={copied?'check':'copy'}/>{copied?t.copied:t.copy}</button>
          </div>
          {showCopyText&&<textarea aria-label={t.copy} ref={copyField} readOnly rows={5} value={t.address}/>}
        </div>
        <img src={base+'/assets/garden.webp'} alt="" width="1536" height="1024" loading="lazy" className="garden"/>
      </div>
    </section>
  </>;
}
