import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/nunito';
import './globals.css';
import './accessibility.css';
import { SiteShell } from './site-shell';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const metadata: Metadata = {
  title: 'Балдәурен 2022 | Рахат ауылындағы бөбекжай-балабақша',
  description: 'Рахат ауылындағы «Балдәурен 2022» бөбекжай-балабақшасы. 3–5 жастағы балаларға арналған үш топ, қазақ тілінде оқыту, күніне төрт рет тамақтану. Жұмыс уақыты 08:00–18:00.',
  icons: { icon: base + '/assets/rainbow.svg' },
};
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

// Prevent a flash of the default layout when restoring a saved preference.
// Leave the static page readable if the application bundle fails to load.
const beforePaint = `try{
  const root=document.documentElement;
  const mode=localStorage.getItem('baldauren.vision');
  if(localStorage.getItem('baldauren.lang')==='ru'||(mode && mode!=='false')){
    root.setAttribute('data-restoring','');
    setTimeout(()=>root.removeAttribute('data-restoring'),3000);
  }
}catch{}`;

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="kk" translate="no" data-scroll-behavior="smooth" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:beforePaint}}/></head>
    <body><SiteShell>{children}</SiteShell></body>
  </html>;
}
