'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { base, documentsUrl, groupNames, instagram, map, mapWidget, phone, tel } from './content';
import { Brush, Folder, Icon, Plane, Wave } from './illustrations';
import { useCopy } from './site-shell';
import AboutSection from './about-section';
import ParentsSection from './parents-section';

const factIcons = ['clock','people','book','fork'] as const;

function Spot({index,meal=false}:{index:number; meal?:boolean}) {
  return <div className={'spot spot-'+index} aria-hidden="true">
    <img width={meal?800:1254} height={meal?800:1254} loading="lazy" src={base+(meal?'/assets/meals.webp':'/assets/friends.webp')} alt=""/>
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
    <AboutSection/>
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
      <div className="wrap">
        <h2 id="food-title">{t.meals}</h2>
        <ol className="meals" role="list">
          {t.mealNames.map((name,i)=>
            <li key={i}>
              <Spot index={i} meal/>
              <span>{name}</span>
            </li>)}
        </ol>
        <div className="meal-info">
          <p>{t.foodText}</p>
          <Call>{t.menuLink}</Call>
        </div>
      </div>
      <Wave/>
    </section>
    <ParentsSection/>
    <section id="documents" aria-labelledby="documents-title" className="documents relative">
      <Wave top/>
      <div className="wrap">
        <Folder/>
        <div className="documents-copy">
          <h2 id="documents-title">{t.nav[4]}<Brush/></h2>
          <a className="button primary" href={documentsUrl} target="_blank" rel="noopener noreferrer" title={t.documentsHint}>
            <span>{t.documentsLink}<span className="sr-only"> ({t.documentsHint})</span></span>
            <Icon name="external"/>
          </a>
        </div>
      </div>
      <Wave/>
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
            <button className="copy" onClick={copyAddress} aria-live="polite" aria-label={copied?t.copied:t.copy}>
              <Icon name={copied?'check':'copy'}/>
              <span className="copy-full">{copied?t.copied:t.copy}</span>
              <span className="copy-short">{copied?t.copiedShort:t.copyShort}</span>
            </button>
          </div>
          {showCopyText&&<textarea aria-label={t.copy} ref={copyField} readOnly rows={5} value={t.address}/>}
        </div>
        <iframe className="contact-map" src={mapWidget} title={t.mapTitle}
          width="530" height="380" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen/>
      </div>
    </section>
  </>;
}
