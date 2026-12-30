"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchBox from './SearchBox';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header({ posts, englishPosts }) {
  const pathname = usePathname() || '/';
  const isEnglish = pathname === '/en' || pathname.startsWith('/en/');
  const base = isEnglish ? '/en' : '';
  const labels = isEnglish
    ? { tagline: 'Notes on learning and building', algorithm: 'Algorithms', troubleshooting: 'Troubleshooting', paper: 'Papers', opensource: 'Open source', lab: 'Playground', about: 'About' }
    : { tagline: '개발과 기술을 함께 공부하는 기록', algorithm: '알고리즘', troubleshooting: '트러블슈팅', paper: '논문', opensource: '오픈소스 분석', lab: '실습실', about: '소개' };
  const links = [
    { href: base + '/category/algorithm', label: labels.algorithm },
    { href: base + '/category/troubleshooting', label: labels.troubleshooting },
    { href: base + '/category/paper', label: labels.paper },
    { href: base + '/category/opensource', label: labels.opensource },
    { href: base + '/lab', label: labels.lab },
    { href: base + '/about', label: labels.about },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href={isEnglish ? '/en' : '/'} className="brand" aria-label={isEnglish ? 'baejoon home' : 'baejoon 홈'}>
          <span className="brand-mark">&lt;/&gt;</span>
          <span>baejoon<small>{labels.tagline}</small></span>
        </Link>
        <nav aria-label={isEnglish ? 'Main navigation' : '주 메뉴'}>
          {links.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + '/');
            return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={active ? 'nav-active' : undefined}>{item.label}</Link>;
          })}
        </nav>
        <SearchBox posts={posts} englishPosts={englishPosts} compact />
        <LanguageSwitcher />
      </div>
    </header>
  );
}
