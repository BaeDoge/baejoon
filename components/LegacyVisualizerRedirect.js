'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LegacyVisualizerRedirect({ href, locale = 'ko' }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(href);
  }, [router, href]);

  const isEnglish = locale === 'en';
  return (
    <section className="translation-empty" aria-live="polite">
      <span className="eyebrow">ALGORITHM PLAYGROUND</span>
      <h1>{isEnglish ? 'The visualizer has moved.' : '알고리즘 시각화 위치가 변경되었습니다.'}</h1>
      <p>{isEnglish ? 'Taking you to the algorithm category.' : '알고리즘 카테고리 안에서 새로운 시각화 도구를 이용할 수 있습니다.'}</p>
      <Link className="button-secondary" href={href}>{isEnglish ? 'Open the algorithm visualizer ↗' : '애니메이션으로 보는 알고리즘 열기 ↗'}</Link>
    </section>
  );
}
