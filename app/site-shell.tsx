'use client';

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { content, phone, sections, tel, type Lang } from './content';
import { Icon, Name, Rainbow } from './illustrations';

import AccessibilityPanel, { defaults, readSettings, type ReadingSettings } from './accessibility-panel';

const CopyContext = createContext(content.kk);

export function useCopy() {
  return useContext(CopyContext);
}

function savePreference(key:string, value:string) {
  try { localStorage.setItem('baldauren.'+key,value); } catch { /* Preferences still work for this visit. */ }
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [active,setActive] = useState('');
  const [lang,setLang] = useState<Lang>('kk');
  const [reading,setReading] = useState<ReadingSettings|null>(null);
  const [ready,setReady] = useState(false);
  const [panelOpen,setPanelOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const [menuOpen,setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const pin = useRef<{element:Element;offset:number}|null>(null);
  const t = content[lang];

  function rememberPosition() {
    if (!window.scrollY) return;
    const top = header.current!.offsetHeight;
    for (const element of document.querySelectorAll('main > section, main h2, main h3, main p, main summary, main .contact-row, main button, footer')) {
      const rect = element.getBoundingClientRect();
      if (!rect.height || rect.bottom <= top) continue;
      if (rect.top < top-2 && element.tagName==='SECTION') continue;
      pin.current = {element,offset:rect.top-top};
      return;
    }
  }

  function changeReading(value:ReadingSettings|null,show:boolean) {
    if (value===reading && panelOpen===show) return;
    rememberPosition();
    setReading(value);
    setPanelOpen(show);
    setMenuOpen(false);
    savePreference('vision',value ? JSON.stringify(value) : 'false');
    if (!show) opener.current?.focus({preventScroll:true});
  }

  function changeLanguage(value:Lang) {
    if (value===lang) return;
    rememberPosition();
    setLang(value);
    setMenuOpen(false);
    savePreference('lang',value);
  }

  useLayoutEffect(()=>{
    try {
      if (localStorage.getItem('baldauren.lang')==='ru') setLang('ru');
    } catch {}
    setReading(readSettings());
    setReady(true);
  },[]);

  useLayoutEffect(()=>{
    if (!ready) return;
    const root = document.documentElement;
    root.lang=lang;
    document.title=content[lang].title;
    root.toggleAttribute('data-reading',!!reading);
    root.removeAttribute('data-restoring');
    const height = header.current!.offsetHeight;
    root.style.setProperty('--header-h',height+'px');
    const previous = pin.current;
    pin.current=null;
    if (previous && previous.element.getClientRects().length) {
      window.scrollBy({top:previous.element.getBoundingClientRect().top-height-previous.offset,behavior:'instant'});
    }
  },[lang,reading,panelOpen,ready]);

  useLayoutEffect(()=>{
    if (panelOpen) document.getElementById('reader-title')?.focus({preventScroll:true});
  },[panelOpen]);

  useEffect(()=>{
    if (!menuOpen && !panelOpen) return;
    const close = (ev:KeyboardEvent)=>{
      if (ev.key!=='Escape') return;
      if (menuOpen) {
        setMenuOpen(false);
        toggle.current?.focus({preventScroll:true});
      } else {
        rememberPosition();
        setPanelOpen(false);
        opener.current?.focus({preventScroll:true});
      }
    };
    document.addEventListener('keydown',close);
    return ()=>document.removeEventListener('keydown',close);
  },[menuOpen,panelOpen]);

  useEffect(()=>{
    const resize = new ResizeObserver(()=>{
      document.documentElement.style.setProperty('--header-h',header.current!.offsetHeight+'px');
      if (!toggle.current!.offsetWidth) setMenuOpen(false);
    });
    resize.observe(header.current!);
    const leave = (ev:Event) => {
      if(!header.current?.contains(ev.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('focusin',leave);
    document.addEventListener('pointerdown',leave);
    return () => {
      resize.disconnect();
      document.removeEventListener('focusin',leave);
      document.removeEventListener('pointerdown',leave);
    };
  },[]);

  // Resolve direct links after restoring preferences and loading the fonts.
  useEffect(()=>{
    if (!ready) return;
    const id = location.hash.slice(1);
    const target = sections.includes(id) && document.getElementById(id);
    const controller = new AbortController();
    const finish = () => {
      document.documentElement.setAttribute('data-ready','');
      controller.abort();
    };
    for (const event of ['wheel','touchstart','pointerdown','keydown','hashchange']) {
      window.addEventListener(event,finish,{once:true,passive:true,signal:controller.signal});
    }
    const frame = requestAnimationFrame(async () => {
      await document.fonts.ready;
      if (controller.signal.aborted) return;
      if (target) {
        const top = window.scrollY + target.getBoundingClientRect().top - header.current!.offsetHeight;
        window.scrollTo({top,behavior:'instant'});
      }
      finish();
    });
    return ()=>{controller.abort();cancelAnimationFrame(frame)};
  },[ready]);

  useEffect(() => {
    const targets = sections.map(id => document.getElementById(id)).filter(el => el !== null);
    if (!targets.length) return;
    const locate = () => {
      const height = header.current!.offsetHeight;
      const marker = height + (window.innerHeight-height) * .18;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      if (atEnd) {
        // On tall screens the last two links can share the same scroll position.
        const anchor = targets.find(section => section.id === location.hash.slice(1));
        setActive(anchor && anchor.getBoundingClientRect().top >= height - 2 ? anchor.id : 'contacts');
        return;
      }
      const current = targets.filter(section => section.getBoundingClientRect().top <= marker).pop();
      setActive(current?.id ?? '');
    };
    const resize = new ResizeObserver(locate);
    resize.observe(header.current!);
    resize.observe(document.body);
    window.addEventListener('scroll', locate, {passive:true});
    window.addEventListener('hashchange', locate);
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', locate);
      window.removeEventListener('hashchange', locate);
    };
  },[]);

  const links = sections.map((id, i) =>
    <a key={id} href={'#' + id} aria-current={active===id ? 'location' : undefined}
      onClick={() => setMenuOpen(false)}>{t.nav[i]}</a>
  );
  const logo = <a href="#home" aria-label={'Балдәурен 2022 · ' + t.top}
    className="logo flex items-center" onClick={()=>setMenuOpen(false)}><Rainbow/><Name/></a>;

  const mode = reading ? 'site vision scheme-'+reading.scheme+' size-'+reading.size+' gap-'+reading.gap+(reading.images?'':' no-images') : 'site';
  return <div className={mode}>
    <a href="#home" className="skip">{t.skip}</a>
    <header ref={header}>
      <AccessibilityPanel lang={lang} title={t.vision} open={panelOpen} settings={reading ?? defaults}
        onChange={value=>changeReading(value,true)} onClose={()=>changeReading(reading,false)}
        onReset={()=>changeReading(null,false)}/>
      <div className="wrap flex items-center justify-between">
        {logo}
        <nav aria-label={t.menu} className="wide-nav items-center">{links}</nav>
        <div className="tools flex items-center">
          <button ref={opener} type="button" className="vision-switch" aria-label={t.vision} title={t.vision}
            aria-controls="reader" aria-expanded={panelOpen} aria-pressed={!!reading}
            onClick={()=>changeReading(reading ?? defaults,!panelOpen)}><Icon name="eye"/></button>
          <div className="language flex items-center">
            {(['kk','ru'] as const).map(l=><button key={l} lang={l} aria-label={l==='kk'?'Қазақша':'Русский'} aria-pressed={lang===l}
              onClick={()=>changeLanguage(l)}>{l==='kk'?'ҚАЗ':'РУС'}</button>)}
          </div>
          <button ref={toggle} className="menu-switch" aria-controls="mobile-nav" aria-label={menuOpen?t.close:t.menu} aria-expanded={menuOpen}
            onClick={()=>{
              if (panelOpen) { rememberPosition(); setPanelOpen(false); }
              setMenuOpen(!menuOpen);
            }}><Icon name={menuOpen?'close':'menu'}/></button>
        </div>
      </div>
      <nav id="mobile-nav" className="mobile-nav" aria-label={t.menu} hidden={!menuOpen}>{links}<a className="mobile-call" href={tel}><Icon name="phone"/>{phone}</a></nav>
    </header>
    <CopyContext.Provider value={t}>
      <main id="home" tabIndex={-1}>{children}</main>
    </CopyContext.Provider>
    <footer><div className="wrap flex items-center justify-between">
      {logo}
      <p>{t.legal}</p>
    </div></footer>
  </div>;
}
