"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname() || '/';
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link href={isEnglish ? '/en' : '/'} className="footer-brand">baejoon</Link>
          <p>{isEnglish
            ? 'Notes on algorithms, troubleshooting, research papers, and open-source projects.'
            : '알고리즘, 트러블슈팅, 논문과 오픈소스 분석을 기록합니다.'}</p>
        </div>
        <nav aria-label={isEnglish ? 'Footer navigation' : '푸터'}>
          <Link href={isEnglish ? '/en/about' : '/about'}>{isEnglish ? 'About' : '사이트 소개'}</Link>
          <Link href={isEnglish ? '/en/contact' : '/contact'}>{isEnglish ? 'Contact' : '문의'}</Link>
          <Link href={isEnglish ? '/en/privacy' : '/privacy'}>{isEnglish ? 'Privacy policy' : '개인정보 처리방침'}</Link>
          <a href="/rss.xml" rel="alternate" type="application/rss+xml">RSS</a>
          <a href="https://github.com/BaeDoge/baejoon/blob/main/CONTENT-LICENSING.md" target="_blank" rel="noreferrer">{isEnglish ? 'Content licensing' : '라이선스 안내'}</a>
        </nav>
        <small>{isEnglish
          ? `© ${new Date().getFullYear()} baejoon. Original content is reserved unless a separate licence is stated; third-party materials retain their own terms.`
          : `© ${new Date().getFullYear()} baejoon. 별도 라이선스가 표시된 자료를 제외한 원본 콘텐츠의 권리는 작성자에게 있습니다.`}</small>
      </div>
    </footer>
  );
}
