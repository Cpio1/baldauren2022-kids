'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { base, content, groupNames, instagram, map, phone, sections, tel, type Lang } from './content';
import { Brush, Heart, Icon, Name, Plane, Rainbow, Wave } from './illustrations';

const factIcons = ['clock','people','book','fork'] as const;

function savePreference(key:string, value:string) {
  try { localStorage.setItem('baldauren.'+key,value); } catch { /* Preferences still work for this visit. */ }
}

function Spot({index}:{index:number}) {
  return <div className={'spot spot-'+index} aria-hidden="true">
    <img width="1254" height="1254" loading="lazy" src={base+'/assets/friends.webp'} alt=""/>
  </div>;
}

function Call({children}:{children:React.ReactNode}) {
  return <a className="button primary" href={tel}><Icon name="phone"/>{children}</a>;
}

export default function Home() {
  const [lang,setLang] = useState<Lang>('kk');
  const [vision,setVision] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const [copied,setCopied] = useState(false);
  const [showCopyText,setShowCopyText] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const copyField = useRef<HTMLTextAreaElement>(null);
  const t = content[lang];

  useEffect(()=>{
    try {
      if (localStorage.getItem('baldauren.lang')==='ru') setLang('ru');
      if (localStorage.getItem('baldauren.vision')==='true') setVision(true);
    } catch {}
    const resize = new ResizeObserver(()=>{
      document.documentElement.style.setProperty('--header-h',header.current!.offsetHeight+'px');
    });
    resize.observe(header.current!);
    const close = (ev: KeyboardEvent) => {
      if (ev.key==='Escape' && toggle.current?.getAttribute('aria-expanded')==='true') {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    };
    const leave = (ev:Event) => {
      if(!header.current?.contains(ev.target as Node)) setMenuOpen(false);
    };
    const desktop = matchMedia('(min-width: 1024px)');
    const reset = ()=>setMenuOpen(false);
    desktop.addEventListener('change',reset);
    document.addEventListener('keydown',close);
    document.addEventListener('focusin',leave);
    document.addEventListener('pointerdown',leave);
    return () => {
      resize.disconnect();
      desktop.removeEventListener('change',reset);
      document.removeEventListener('keydown',close);
      document.removeEventListener('focusin',leave);
      document.removeEventListener('pointerdown',leave);
    };
  },[]);
  useEffect(()=>{
    document.documentElement.lang=lang;
    document.title=content[lang].title;
    setCopied(false);
    setShowCopyText(false);
  },[lang]);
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
  const links=sections.map((id,i)=>
    <a key={id} href={'#'+id} onClick={()=>setMenuOpen(false)}>{t.nav[i]}</a>
  );
  return <div className={vision?'site vision':'site'}>
    <a href="#about" className="skip">{t.skip}</a>
    <header ref={header}>
      <div className="wrap flex items-center justify-between">
        <a href="#about" aria-label={'Балдәурен 2022 · '+t.top} className="logo flex items-center" onClick={()=>setMenuOpen(false)}><Rainbow/><Name/></a>
        <nav aria-label={t.menu} className="wide-nav items-center">{links}</nav>
        <div className="tools flex items-center">
          <button className="vision-switch" aria-label={vision?t.defaultView:t.vision} title={vision?t.defaultView:t.vision}
            aria-pressed={vision} onClick={()=>{setVision(!vision);savePreference('vision',String(!vision));}}><Icon name="eye"/></button>
          <div className="language flex items-center">
            {(['kk','ru'] as const).map(l=><button key={l} lang={l} aria-label={l==='kk'?'Қазақша':'Русский'} aria-pressed={lang===l}
              onClick={()=>{setLang(l);savePreference('lang',l)}}>{l==='kk'?'ҚАЗ':'РУС'}</button>)}
          </div>
          <button ref={toggle} className="menu-switch" aria-controls="mobile-nav" aria-label={menuOpen?t.close:t.menu} aria-expanded={menuOpen}
            onClick={()=>setMenuOpen(!menuOpen)}><Icon name={menuOpen?'close':'menu'}/></button>
        </div>
      </div>
      <nav id="mobile-nav" className="mobile-nav" aria-label={t.menu} hidden={!menuOpen}>{links}<a className="mobile-call" href={tel}><Icon name="phone"/>{phone}</a></nav>
    </header>
    <main>
      <section id="about" aria-labelledby="page-title">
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
    </main>
    <footer><div className="wrap flex items-center justify-between">
      <a href="#about" aria-label={t.top} className="flex items-center logo"><Rainbow/><Name/></a>
      <p>{t.legal}</p>
    </div></footer>
  </div>;
}
