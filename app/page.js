import Link from 'next/link';
import SearchBox from '@/components/SearchBox';
import AdSlot from '@/components/AdSlot';
import TodayAlgorithm from '@/components/TodayAlgorithm';
import Guestbook from '@/components/Guestbook';
import { getAllPosts, getFeaturedPosts, CATEGORIES } from '@/lib/posts';

// Refresh the date-based algorithm pick periodically without making every request dynamic.
export const revalidate = 300;

export const metadata = {
  alternates: {
    canonical: '/',
    ...(getAllPosts('en').length ? { languages: { ko: '/', en: '/en' } } : {}),
  },
};

export default function HomePage() {
  const posts = getAllPosts();
  const searchPosts = posts.map(({ content, ...post }) => post);
  const featuredPosts = getFeaturedPosts();
  const latestUpdate = posts.reduce((latest, post) => {
    const date = post.updatedAt;
    return date && date > latest ? date : latest;
  }, '');

  return <>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot"/> 함께 배우고 성장하는 개발 기록</div>
        <h1>함께<br/><span>공부합시다.</span></h1>
        <p>알고리즘부터 논문과 오픈소스까지, 개발하며 배운 내용을 기록합니다.</p>
        <div className="hero-search"><SearchBox posts={searchPosts} /></div>
        <div className="hero-stats"><span><b>{posts.length.toString().padStart(2, '0')}</b>편의 전체 글</span><span><b>{latestUpdate ? latestUpdate.replace(/-/g, '.') : '미기록'}</b>최근 갱신</span><span>함께 공부하는 중</span></div>
      </div>
      <div className="hero-visual" aria-hidden="true"><div className="code-window"><div className="window-top"><i/><i/><i/><span>study.py</span></div><pre><span className="code-purple">def</span> <span className="code-blue">learn</span>(problem):<br/>    <span className="code-muted"># 한 단계씩 이해하기</span><br/>    idea = <span className="code-yellow">think</span>(problem)<br/>    answer = <span className="code-green">practice</span>(idea)<br/><br/>    <span className="code-purple">return</span> answer<br/><br/><span className="code-muted"># learn · share · grow</span></pre><div className="code-status"><span/> LEARNING TOGETHER</div></div><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/></div>
    </section>
    <AdSlot className="ad-home" />
    <section className="section-block" id="topics">
      <div className="section-heading"><div><span className="eyebrow">EXPLORE TOPICS</span><h2>무엇을 공부할까요?</h2></div><p>지금 필요한 주제를 골라보세요.</p></div>
      <div className="category-grid">{Object.entries(CATEGORIES).map(([key, value]) => <Link className="category-card" href={`/category/${key}`} key={key}><span className="category-icon">{({ algorithm: '↗', troubleshooting: '⌘', paper: '◉', opensource: '⌘' })[key]}</span><span className="category-count">TOPIC</span><h3>{value.label}</h3><p>{value.description}</p><span className="card-arrow">글 둘러보기 ↗</span></Link>)}</div>
    </section>
    <section className="section-block latest-section">
      <div className="section-heading"><div><span className="eyebrow">SELECTED NOTES</span><h2>대표 글</h2></div><span className="muted">다시 읽어볼 만한 기술 기록과 프로젝트 분석을 골랐습니다.</span></div>
      {featuredPosts.length > 0 && <>
        <Link href={'/' + featuredPosts[0].category + '/' + featuredPosts[0].slug} className="featured-post">
          <div className="featured-label">SELECTED ARTICLE <span>↗</span></div>
          <div className="featured-content"><span className="post-category">{featuredPosts[0].categoryLabel}</span><h3>{featuredPosts[0].title}</h3><p>{featuredPosts[0].summary}</p><div className="post-meta">{featuredPosts[0].publishedAt} <span>·</span> {featuredPosts[0].readingMinutes}분 읽기</div></div>
          <div className="featured-decoration" aria-hidden="true">{({ algorithm: '01', troubleshooting: '⌘', paper: '◉', opensource: '{ }' })[featuredPosts[0].category] || '↗'}</div>
        </Link>
        <div className="post-list">{featuredPosts.slice(1).map(post => <Link href={'/' + post.category + '/' + post.slug} className="post-row" key={post.category + '/' + post.slug}>
          <span className="post-row-category">{post.categoryLabel}</span><span className="post-row-main"><strong>{post.title}</strong><small>{post.summary}</small></span><span className="post-row-date">{post.publishedAt}</span><span className="row-arrow">↗</span>
        </Link>)}</div>
      </>}
      <div className="center-action"><Link href="/#topics" className="button-secondary">모든 주제 둘러보기 ↗</Link></div>
    </section>
    <section className="community-section"><TodayAlgorithm /></section>
    <Guestbook />
  </>;
}
