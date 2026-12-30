import Link from 'next/link';
import SearchBox from '@/components/SearchBox';
import { getAllPosts, EN_CATEGORIES, getCategoryPath } from '@/lib/posts';

export const metadata = {
  title: 'Learn, build, and share',
  description: 'Practical notes on algorithms, troubleshooting, research papers, and open-source engineering.',
  robots: getAllPosts('en').length ? { index: true, follow: true } : { index: false, follow: true },
  alternates: {
    canonical: '/en',
    ...(getAllPosts('en').length ? { languages: { ko: '/', en: '/en' } } : {}),
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'baejoon',
    title: 'Learn, build, and share | baejoon',
    description: 'Practical notes on software development and engineering.',
    url: '/en',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'baejoon technical learning blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Learn, build, and share | baejoon',
    description: 'Practical notes on algorithms, troubleshooting, research papers, and open-source engineering.',
    images: ['/opengraph-image'],
  },
};

export default function EnglishHomePage() {
  const posts = getAllPosts('en');
  const searchPosts = posts.map(({ content, ...post }) => post);
  const latestPosts = posts.slice(0, 6);
  const latestUpdate = posts.reduce((latest, post) => {
    const date = post.updatedAt;
    return date && date > latest ? date : latest;
  }, '');
  return <>
    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> LEARN · BUILD · SHARE</div>
        <h1>Keep<br /><span>learning together.</span></h1>
        <p>Practical notes from solving coding problems, debugging software, reading research, and exploring open source.</p>
        <div className="hero-search"><SearchBox posts={searchPosts} /></div>
        <div className="hero-stats">
          <span><b>{posts.length.toString().padStart(2, '0')}</b> articles</span>
          <span><b>{latestUpdate ? latestUpdate.replace(/-/g, '.') : 'Not recorded'}</b> latest update</span>
          <span>Always learning</span>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="code-window">
          <div className="window-top"><i /><i /><i /><span>study.py</span></div>
          <pre><span className="code-purple">def</span> <span className="code-blue">learn</span>(problem):<br />    idea = <span className="code-yellow">understand</span>(problem)<br />    answer = <span className="code-green">practice</span>(idea)<br /><br />    <span className="code-purple">return</span> answer<br /><br /><span className="code-muted"># learn · share · grow</span></pre>
          <div className="code-status"><span /> LEARNING TOGETHER</div>
        </div>
        <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
      </div>
    </section>
    <section className="section-block" id="topics">
      <div className="section-heading"><div><span className="eyebrow">EXPLORE TOPICS</span><h2>What would you like to learn?</h2></div><p>Choose a topic and explore the notes.</p></div>
      <div className="category-grid">
        {Object.entries(EN_CATEGORIES).map(([key, value]) => <Link className="category-card" href={getCategoryPath(key, 'en')} key={key}>
          <span className="category-icon">{({ algorithm: '↗', troubleshooting: '⌘', paper: '◉', opensource: '⌘' })[key]}</span>
          <span className="category-count">TOPIC</span>
          <h3>{value.label}</h3><p>{value.description}</p><span className="card-arrow">Explore notes ↗</span>
        </Link>)}
      </div>
    </section>
    <section className="section-block">
      <Link href="/en/category/algorithm/visualizer" className="featured-post">
        <div className="featured-label">INTERACTIVE LEARNING <span>↗</span></div>
        <div className="featured-content">
          <span className="post-category">ALGORITHM LAB</span>
          <h3>Algorithms through animation</h3>
          <p>Explore quick, merge, and heap sort, then follow Dijkstra, Bellman–Ford, and Floyd–Warshall step by step.</p>
          <div className="post-meta">8 sorting · 2 searching · 8 graph algorithms</div>
        </div>
        <div className="featured-decoration" aria-hidden="true">↗</div>
      </Link>
    </section>
    <section className="section-block latest-section">
      <div className="section-heading"><div><span className="eyebrow">LATEST ARTICLES</span><h2>Latest articles</h2></div><span className="muted">Recently published engineering notes, ordered by publication date.</span></div>
      {latestPosts.length > 0 ? <>
        <Link href={'/en/' + latestPosts[0].category + '/' + latestPosts[0].slug} className="featured-post">
          <div className="featured-label">LATEST ARTICLE <span>↗</span></div>
          <div className="featured-content"><span className="post-category">{latestPosts[0].categoryLabel}</span><h3>{latestPosts[0].title}</h3><p>{latestPosts[0].summary}</p><div className="post-meta">{latestPosts[0].publishedAt} <span>·</span> {latestPosts[0].readingMinutes} min read</div></div>
          <div className="featured-decoration" aria-hidden="true">↗</div>
        </Link>
        <div className="post-list">{latestPosts.slice(1).map((post) => <Link href={'/en/' + post.category + '/' + post.slug} className="post-row" key={post.category + '/' + post.slug}>
          <span className="post-row-category">{post.categoryLabel}</span><span className="post-row-main"><strong>{post.title}</strong><small>{post.summary}</small></span><span className="post-row-date">{post.publishedAt}</span><span className="row-arrow">↗</span>
        </Link>)}</div>
      </> : <div className="translation-empty">
        <span className="eyebrow">ENGLISH EDITION</span><h3>English translations are being prepared.</h3>
        <p>The Korean articles remain available while each English edition is translated and technically reviewed.</p>
        <Link className="button-secondary" href="/">Browse the Korean originals ↗</Link>
      </div>}
      <div className="center-action"><Link href="/en/category/opensource" className="button-secondary">Browse all topics ↗</Link></div>
    </section>
  </>;
}
