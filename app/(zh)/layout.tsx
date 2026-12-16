import type { Metadata } from 'next';
import SiteLayout from '../site-layout';

export const metadata: Metadata = {
  title: '闫玉婷 · Yuting Yan',
  description: '闫玉婷的学术主页。中国科学技术大学软件工程硕士研究生，关注情绪与认知脑机接口、人体信号分析和多模态情绪识别。',
  alternates: {
    languages: {
      'zh-CN': 'https://ytyan-bot.github.io/ytyan.github.io/',
      en: 'https://ytyan-bot.github.io/ytyan.github.io/en/',
    },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="zh-CN">{children}</SiteLayout>;
}
