import {base} from './content';

const paths = {
  home: <path d="M3 10 12 2l9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>,
  eye: <><path d="M2 12Q6 4.5 12 4.5T22 12Q18 19.5 12 19.5T2 12Z"/><circle cx="12" cy="12" r="3.4"/></>,
  menu: <path d="M3 5h18M3 12h18M3 19h18"/>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  pin: <><path d="M20.5 10c0 5.4-6.2 11-8.5 12.5C9.7 21 3.5 15.4 3.5 10a8.5 8.5 0 1 1 17 0Z" stroke="none" fill="currentColor"/><circle cx="12" cy="10" r="3.25" fill="white" stroke="none"/></>,
  phone: <path d="M6.3 2.7C4.8 2.5 2 4.3 2.6 8c.8 5.4 8 12.7 13.5 13.4 3.4.5 5.3-2.1 5.2-3.6l-.3-2.2c0-.6-.6-1-1.2-1.2l-3.5-1c-.6-.2-1.1 0-1.6.4l-1.6 1.6a14 14 0 0 1-4.5-4.5l1.6-1.6c.5-.5.6-1 .4-1.6l-1-3.5c-.2-.6-.6-1.1-1.3-1.3Z"/>,
  people: <><circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1.5a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V20m-.5-15.5a3.5 3.5 0 0 1 0 7m2.5 2a5 5 0 0 1 4 5V20"/></>,
  clock: <><circle cx="12" cy="12" r="9.5"/><path d="M12 6.5v5.7l4.1 2.2"/></>,
  book: <path d="M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 .2V20"/>,
  fork: <path d="M4 3v5.6a3.5 3.5 0 0 0 7 0V3M7.5 3v18M20 3c-3 .5-4.7 6-4.7 10.5H20M20 3v18"/>,
  instagram: <><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.6" cy="6.5" r="1.25" stroke="none" fill="currentColor"/></>,
  map: <path d="m3 5 6-2.5L15 5l6-2.5V19l-6 2.5L9 19l-6 2.5V5Zm6-2v16m6-14v16"/>,
  copy:<><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 5a2.5 2.5 0 0 0-2.5-2.5H5A2.5 2.5 0 0 0 2.5 5v8.5A2.5 2.5 0 0 0 5 16"/></>,
  check:<path d="m4 12 5 5 11-11"/>,
  plus:<path d="M4 12h16M12 4v16"/>,
};

export function Icon({name}:{name:keyof typeof paths}) {
  return <svg aria-hidden="true" className={'icon icon-'+name} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

export function Rainbow() {
  return <img className="rainbow" width="72" height="60" src={base+'/assets/rainbow.svg'} alt=""/>;
}

export function Name() {
  return <span className="wordmark">Балдәурен <span>2022</span></span>
}

export function Brush() {
  return <svg aria-hidden="true" className="brush" viewBox="0 0 212 22" fill="currentColor" preserveAspectRatio="none">
    <path d="M1 17c21-7 63-13 99-15C136 .1 185 2 206 8l-4 1 9 3-11-.4c6 2 7 3 7 3-55-7-112-6-166 .3l-28 4 6-2-18 2 6-2Z"/><path d="M12 21C70 8 136 5 189 14 138 9 78 11 12 21Z"/>
  </svg>;
}

export function Wave({color='#fff',top=false}:{color?:string;top?:boolean}) {
  return <svg className={top?'wave top-wave':'wave'} aria-hidden="true" viewBox="0 0 1440 38" preserveAspectRatio="none"><path fill={color} d="M0 15C98 1 149 8 230 15S365 33 471 19 617 1 723 16 848 35 980 19 1113 4 1191 13 1352 34 1440 13V39H0Z"/></svg>
}

export function Plane() {
  return <svg className="plane" aria-hidden="true" viewBox="0 0 290 116" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="#7ec1ed" strokeDasharray="6 9" strokeWidth="2.4" d="M6 87Q102 21 131 69C159 119 67 111 101 64C122 38 139 87 212 40"/>
    <path fill="#7bc9ff" d="m195 21 88-18-54 72-3-33Z"/><path fill="#449df4" d="m208 22 57-14-41 30Z"/><path fill="#156bcc" d="m224 38 59-35-54 72Z"/><path fill="#b1e3ff" d="m236 42 47-39-18 66Z"/><path fill="#3b90e8" d="m236 42 14 13-21 20Z"/>
  </svg>
}

export function Heart() {
  return <svg className="heart" aria-hidden="true" width="61" height="58" viewBox="0 0 61 58" fill="none"><path d="M29 52C15 36-1 23 4 13s18-8 26 5C38-1 55 2 56 15c1 11-17 31-27 37Z" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
