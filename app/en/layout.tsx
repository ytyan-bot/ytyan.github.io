import type { Metadata } from 'next';
import SiteLayout from '../site-layout';

export const metadata: Metadata = {
  title: 'Yuting Yan',
  description: 'Yuting Yan, M.S. student at USTC, interested in affective and cognitive brain–computer interfaces, physiological signal analysis and multimodal emotion recognition.',
  alternates: {
    languages: {
      'zh-CN': 'https://ytyan-bot.github.io/ytyan.github.io/',
      en: 'https://ytyan-bot.github.io/ytyan.github.io/en/',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
