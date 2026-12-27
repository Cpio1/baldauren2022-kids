import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/nunito';
import './globals.css';
import { SiteShell } from './site-shell';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const metadata: Metadata = {
  title: 'Балдәурен 2022 | Рахат ауылындағы бөбекжай-балабақша',
  description: 'Рахат ауылындағы «Балдәурен 2022» бөбекжай-балабақшасы. 3–5 жастағы балаларға арналған үш топ, қазақ тілінде оқыту, күніне төрт рет тамақтану. Жұмыс уақыты 08:00–18:00.',
  icons: { icon: base + '/assets/rainbow.svg' },
};
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="kk" data-scroll-behavior="smooth"><body><SiteShell>{children}</SiteShell></body></html>;
}
