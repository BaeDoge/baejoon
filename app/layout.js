import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HtmlLanguage from '@/components/HtmlLanguage';
import { getAllPosts, getSiteUrl } from '@/lib/posts';

// Keep public metadata in sync with the site's branded share image and RSS feed.
const siteTitle = 'baejoon | 함께 공부하는 개발 기술 기록';
const siteDescription = '알고리즘, 개발 트러블슈팅, 논문과 오픈소스 분석을 기록하고 검증 범위를 투명하게 공유합니다.';

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: siteTitle, template: '%s | baejoon' },
  description: siteDescription,
  applicationName: 'baejoon',
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: 'baejoon',
    title: siteTitle,
    description: siteDescription,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'baejoon technical learning blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/opengraph-image'],
  },
  verification: {
    other: {
      'naver-site-verification': '4f381a21c452e64c78893f2aceb50b5d454bc64c',
    },
  },
};

export default function RootLayout({ children }) {
  const toSearchEntry = ({ content, ...post }) => post;
  const posts = getAllPosts('ko').map(toSearchEntry);
  const englishPosts = getAllPosts('en').map(toSearchEntry);
  return (
    <html lang="ko" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <HtmlLanguage />
        <Header posts={posts} englishPosts={englishPosts} />
        <main className="main-shell">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
