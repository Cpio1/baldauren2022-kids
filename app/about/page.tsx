import type { Metadata } from 'next';
import { content } from '../content';
import AboutContent from './about-content';

export const metadata: Metadata = {
  title: content.kk.about.title,
  description: content.kk.about.lead,
};

export default function AboutPage() {
  return <AboutContent/>;
}
