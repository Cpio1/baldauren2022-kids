'use client';

import { Icon } from './illustrations';
import type { Lang } from './content';

const sizes = [100,150,200] as const;
const schemes = ['paper','inverse','blue','yellow'] as const;
const gaps = ['regular','medium','wide'] as const;

export type ReadingSettings = {
  size: typeof sizes[number];
  scheme: typeof schemes[number];
  gap: typeof gaps[number];
  images: boolean;
};
export const defaults: ReadingSettings = {size:100,scheme:'paper',gap:'regular',images:true};

export function readSettings(): ReadingSettings|null {
  try {
    const saved = localStorage.getItem('baldauren.vision');
    if (!saved || saved==='false') return null;
    if (saved==='true') return {...defaults,size:150};
    const data = JSON.parse(saved);
    if (!data || typeof data!=='object') return null;
    return {
      size:sizes.includes(data.size) ? data.size : defaults.size,
      scheme:schemes.includes(data.scheme) ? data.scheme : defaults.scheme,
      gap:gaps.includes(data.gap) ? data.gap : defaults.gap,
      images:data.images!==false,
    };
  } catch { return null; }
}

const labels = {
  kk: {
    font:'Қаріп өлшемі', palette:'Түс үйлесімі', spacing:'Әріп аралығы',
    colors:['Ақ фонда қара мәтін','Қара фонда ақ мәтін','Көгілдір фонда көк мәтін','Сары фонда қара мәтін'],
    chips:['Қ/А','А/Қ','Көк','Сары'], gaps:['Қалыпты','Орташа','Кең'],
    images:'Суреттер', on:'Қосулы', off:'Өшірулі', close:'Панельді жинау', reset:'Қалыпты нұсқа',
  },
  ru: {
    font:'Размер шрифта', palette:'Цветовая схема', spacing:'Интервал букв',
    colors:['Чёрный на белом','Белый на чёрном','Синий на голубом','Чёрный на жёлтом'],
    chips:['Ч/Б','Б/Ч','Синяя','Жёлтая'], gaps:['Обычный','Средний','Большой'],
    images:'Изображения', on:'Вкл', off:'Выкл', close:'Свернуть панель', reset:'Обычная версия сайта',
  },
};

type Props = {
  lang:Lang;
  title:string;
  open:boolean;
  settings:ReadingSettings;
  onChange:(value:ReadingSettings)=>void;
  onClose:()=>void;
  onReset:()=>void;
};

export default function AccessibilityPanel({lang,title,open,settings,onChange,onClose,onReset}:Props) {
  const l=labels[lang];
  return <section className="reader" id="reader" hidden={!open} aria-labelledby="reader-title">
    <div className="reader-inner">
      <div className="reader-head">
        <h2 id="reader-title" tabIndex={-1}><Icon name="eye"/>{title}</h2>
        <button type="button" className="reader-reset" onClick={onReset}>{l.reset}</button>
        <button type="button" className="reader-close" onClick={onClose} aria-label={l.close} title={l.close}><Icon name="close"/></button>
      </div>
      <div className="reader-options">
        <fieldset>
          <legend>{l.font}</legend>
          <div>{sizes.map(size=>
            <button key={size} type="button" aria-pressed={settings.size===size}
              onClick={()=>onChange({...settings,size})}>{size}%</button>)}</div>
        </fieldset>
        <fieldset>
          <legend>{l.palette}</legend>
          <div>{schemes.map((scheme,i)=>
            <button key={scheme} type="button" className={'swatch scheme-'+scheme}
              aria-label={l.chips[i]+' — '+l.colors[i]} title={l.colors[i]} aria-pressed={settings.scheme===scheme}
              onClick={()=>onChange({...settings,scheme})}>{l.chips[i]}</button>)}</div>
        </fieldset>
        <fieldset>
          <legend>{l.spacing}</legend>
          <div>{gaps.map((gap,i)=>
            <button key={gap} type="button" aria-pressed={settings.gap===gap}
              onClick={()=>onChange({...settings,gap})}>{l.gaps[i]}</button>)}</div>
        </fieldset>
        <button type="button" className="reader-images" aria-label={l.images} aria-pressed={settings.images}
          onClick={()=>onChange({...settings,images:!settings.images})}>
          {l.images} · {settings.images ? l.on : l.off}
        </button>
      </div>
    </div>
  </section>;
}
