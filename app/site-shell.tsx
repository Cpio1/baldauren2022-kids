'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { content, phone, sections, tel, type Lang } from './content';
import { Icon, Name, Rainbow } from './illustrations';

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
  const [vision,setVision] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const pendingAnchor = useRef('');
  const t = content[lang];

  function retainSection() {
    const current = document.getElementById(active);
    if (current && Math.abs(current.getBoundingClientRect().top - header.current!.offsetHeight) < 3) {
      pendingAnchor.current = active;
    }
  }

  useEffect(()=>{
    pendingAnchor.current = location.hash.slice(1);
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
    document.title = content[lang].title;
    setMenuOpen(false);
  },[lang]);

  // The stored language, larger text and web fonts can change heights above a deep link.
  useEffect(() => {
    const id = pendingAnchor.current;
    const target = sections.includes(id) && document.getElementById(id);
    if (!target) return;
    const controller = new AbortController();
    const {signal} = controller;
    const cancel = () => { pendingAnchor.current = ''; controller.abort(); };
    for (const event of ['wheel','touchstart','pointerdown','keydown','hashchange']) {
      window.addEventListener(event, cancel, {once:true, passive:true, signal});
    }
    const frame = requestAnimationFrame(async () => {
      await document.fonts.ready;
      if (signal.aborted) return;
      const top = window.scrollY + target.getBoundingClientRect().top - header.current!.offsetHeight;
      window.scrollTo({top, behavior:'instant'});
      cancel();
    });
    return () => {
      cancelAnimationFrame(frame);
      controller.abort();
    };
  },[lang,vision]);

  useEffect(() => {
    const targets = sections.map(id => document.getElementById(id)).filter(el => el !== null);
    if (!targets.length) return;
    const locate = () => {
      const marker = header.current!.offsetHeight + window.innerHeight * .18;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(section => section.getBoundingClientRect().top <= marker).pop();
      setActive(atEnd ? 'contacts' : current?.id ?? '');
    };
    const resize = new ResizeObserver(locate);
    resize.observe(document.body);
    window.addEventListener('scroll', locate, {passive:true});
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', locate);
    };
  },[]);

  const links = sections.map((id, i) =>
    <a key={id} href={'#' + id} aria-current={active===id ? 'location' : undefined}
      onClick={() => setMenuOpen(false)}>{t.nav[i]}</a>
  );
  const logo = <a href="#home" aria-label={'Балдәурен 2022 · ' + t.top}
    className="logo flex items-center" onClick={()=>setMenuOpen(false)}><Rainbow/><Name/></a>;

  return <div className={vision?'site vision':'site'}>
    <a href="#home" className="skip">{t.skip}</a>
    <header ref={header}>
      <div className="wrap flex items-center justify-between">
        {logo}
        <nav aria-label={t.menu} className="wide-nav items-center">{links}</nav>
        <div className="tools flex items-center">
          <button className="vision-switch" aria-label={vision?t.defaultView:t.vision} title={vision?t.defaultView:t.vision}
            aria-pressed={vision} onClick={()=>{retainSection();setVision(!vision);savePreference('vision',String(!vision));}}><Icon name="eye"/></button>
          <div className="language flex items-center">
            {(['kk','ru'] as const).map(l=><button key={l} lang={l} aria-label={l==='kk'?'Қазақша':'Русский'} aria-pressed={lang===l}
              onClick={()=>{if(lang!==l) retainSection();setLang(l);savePreference('lang',l)}}>{l==='kk'?'ҚАЗ':'РУС'}</button>)}
          </div>
          <button ref={toggle} className="menu-switch" aria-controls="mobile-nav" aria-label={menuOpen?t.close:t.menu} aria-expanded={menuOpen}
            onClick={()=>setMenuOpen(!menuOpen)}><Icon name={menuOpen?'close':'menu'}/></button>
        </div>
      </div>
      <nav id="mobile-nav" className="mobile-nav" aria-label={t.menu} hidden={!menuOpen}>{links}<a className="mobile-call" href={tel}><Icon name="phone"/>{phone}</a></nav>
    </header>
    <CopyContext.Provider value={t}>
      <main id="home">{children}</main>
    </CopyContext.Provider>
    <footer><div className="wrap flex items-center justify-between">
      {logo}
      <p>{t.legal}</p>
    </div></footer>
  </div>;
}
