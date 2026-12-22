"use client";

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { findSimilarErrorArticles } from '@/lib/error-search';

export default function ErrorMessageSearch({ index = [], locale = 'ko' }) {
  const [query, setQuery] = useState('');
  const isEnglish = locale === 'en';
  const results = useMemo(
    () => findSimilarErrorArticles(query, index, 3),
    [query, index]
  );

  const labels = isEnglish ? {
    title: 'Paste an error message',
    description: 'Paths, line numbers, URLs, and machine-specific values are normalized before matching.',
    placeholder: 'Paste the error or traceback here…',
    clear: 'Clear',
    results: 'Related troubleshooting articles',
    empty: 'No close matches yet. Try pasting the exception name and its first message line.',
    count: (n) => `${n} matches`,
    open: 'Read guide',
  } : {
    title: '오류 메시지 붙여넣기',
    description: '파일 경로, 줄 번호, URL, 환경별 주소값을 정리한 뒤 유사한 오류 가이드를 찾습니다.',
    placeholder: '오류 메시지나 Traceback을 여기에 붙여넣으세요…',
    clear: '지우기',
    results: '관련 오류 해결 가이드',
    empty: '가까운 결과가 없습니다. 예외 이름과 첫 오류 메시지를 함께 입력해 보세요.',
    count: (n) => `${n}개 추천`,
    open: '해결 글 보기',
  };

  return (
    <section className="error-message-search" aria-labelledby="error-message-search-title">
      <div className="error-message-search-head">
        <div>
          <span className="eyebrow">ERROR MESSAGE MATCH</span>
          <h2 id="error-message-search-title">{labels.title}</h2>
          <p>{labels.description}</p>
        </div>
        <span className="error-message-search-count">{labels.count(results.length)}</span>
      </div>
      <label className="sr-only" htmlFor="error-message-paste">{labels.title}</label>
      <textarea
        id="error-message-paste"
        rows={4}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={labels.placeholder}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
      />
      <div className="error-message-search-actions">
        <span>{query.length.toLocaleString()} chars</span>
        <button type="button" onClick={() => setQuery('')} disabled={!query}>{labels.clear}</button>
      </div>
      {query.trim() && (
        <div className="error-message-search-results" aria-live="polite">
          <h3>{labels.results}</h3>
          {results.length ? (
            results.map((post) => (
              <Link
                href={`${isEnglish ? '/en' : ''}/troubleshooting/${post.slug}`}
                key={post.slug}
                className="error-message-result"
              >
                <span className="error-message-result-title">{post.title}</span>
                <span className="error-message-result-summary">{post.summary}</span>
                <span className="error-message-result-meta">{post.publishedAt} · {post.matchScore}% match · {labels.open} ↗</span>
              </Link>
            ))
          ) : <p className="error-message-no-results">{labels.empty}</p>}
        </div>
      )}
    </section>
  );
}
