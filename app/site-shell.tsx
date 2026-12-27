'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
  const pathname = usePathname();
  const isAbout = /\/about\/?$/.test(pathname);
  const [lang,setLang] = useState<Lang>('kk');
  const [vision,setVision] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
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
    document.title = isAbout ? content[lang].about.title : content[lang].title;
    setMenuOpen(false);
  },[lang,isAbout]);

  const links = sections.map((id, i) => {
    const label = t.nav[i];
    const closeMenu = () => setMenuOpen(false);
    if (id === 'about') {
      return <Link key={id} href="/about/" aria-current={isAbout ? 'page' : undefined}
        onClick={closeMenu}>{label}</Link>;
    }
    return isAbout
      ? <Link key={id} href={'/#' + id} onClick={closeMenu}>{label}</Link>
      : <a key={id} href={'#' + id} onClick={closeMenu}>{label}</a>;
  });
  const logo = <Link href={isAbout ? '/' : '/#home'} aria-label={'Балдәурен 2022 · ' + (isAbout ? t.about.home : t.top)}
    className="logo flex items-center" onClick={()=>setMenuOpen(false)}><Rainbow/><Name/></Link>;

  return <div className={vision?'site vision':'site'}>
    <a href="#home" className="skip">{t.skip}</a>
    <header ref={header}>
      <div className="wrap flex items-center justify-between">
        {logo}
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
    <CopyContext.Provider value={t}>
      <main id="home">{children}</main>
    </CopyContext.Provider>
    <footer><div className="wrap flex items-center justify-between">
      {logo}
      <p>{t.legal}</p>
    </div></footer>
  </div>;
}
