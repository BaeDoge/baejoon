import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import AdSlot from '@/components/AdSlot';
import ArticlePre from '@/components/ArticlePre';
import { getAlgorithmRunnableBlocks } from '@/lib/algorithm-runners';
import { Callout, Badge, StatGrid, Stat, Steps, Step, Compare, ComparePanel, Terminal, FileTree, Figure, Timeline, TimelineItem, Checklist, Kbd, Spoiler } from '@/components/ArticleBlocks';
import { getAllPosts, getPost, getRelatedPosts, EN_CATEGORIES, getSiteUrl, getArticleFreshness } from '@/lib/posts';

const mdxOptions = { mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'append' }]] } };
const mdxComponents = { Callout, Badge, StatGrid, Stat, Steps, Step, Compare, ComparePanel, Terminal, FileTree, Figure, Timeline, TimelineItem, Checklist, Kbd, Spoiler };

export const dynamicParams = false;

export function generateStaticParams() {
  // Include untranslated Korean slugs too, so the static export preserves the
  // existing "English edition coming soon" pages instead of returning 404.
  const unique = new Map();
  for (const post of [...getAllPosts('ko'), ...getAllPosts('en')]) {
    unique.set(`${post.category}/${post.slug}`, { category: post.category, slug: post.slug });
  }
  return [...unique.values()];
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const post = getPost(category, slug, 'en');
  if (!post) {
    const koreanPost = getPost(category, slug, 'ko');
    return {
      title: koreanPost ? `English translation coming soon: ${koreanPost.title}` : 'Article not found',
      robots: { index: false, follow: true },
      alternates: koreanPost ? { canonical: `/${category}/${slug}` } : undefined,
    };
  }
  const canonical = `/en/${category}/${slug}`;
  const imageUrl = post.coverImage || canonical + '/opengraph-image';
  return {
    title: post.title, description: post.summary,
    alternates: { canonical, languages: { ko: `/${category}/${slug}`, en: canonical } },
    openGraph: { type: 'article', locale: 'en_US', siteName: 'baejoon', title: post.title, description: post.summary, url: canonical, publishedTime: post.publishedAt, modifiedTime: post.updatedAt || post.publishedAt, images: [{ url: imageUrl, width: 1200, height: 630, alt: post.title }] },
    twitter: { card: 'summary_large_image', title: post.title, description: post.summary, images: [imageUrl] },
  };
}

function ArticleJsonLd({ post }) {
  const url = `${getSiteUrl()}/en/${post.category}/${post.slug}`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.summary,
        image: `${getSiteUrl()}${post.coverImage}`,
        articleSection: post.categoryLabel,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        inLanguage: 'en',
        mainEntityOfPage: url,
        author: { '@type': 'Person', name: 'Seungho Bae', url: `${getSiteUrl()}/en/about` },
        publisher: { '@type': 'Organization', name: 'baejoon', url: getSiteUrl() },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${getSiteUrl()}/en` },
          { '@type': 'ListItem', position: 2, name: EN_CATEGORIES[post.category].label, item: `${getSiteUrl()}/en/category/${post.category}` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

function getArticleMdxComponents(post) {
  const runners = new Map(
    (post.category === 'algorithm' ? getAlgorithmRunnableBlocks(post.content) : [])
      .map((runner) => [runner.pythonBlockIndex, runner])
  );
  let pythonBlockIndex = 0;

  return {
    ...mdxComponents,
    pre: (props) => {
      const code = Array.isArray(props.children) ? props.children[0] : props.children;
      const className = code?.props?.className || '';
      const isPython = className.split(/\s+/).some((name) =>
        ['language-python', 'language-python3', 'language-py'].includes(name)
      );
      const currentIndex = isPython ? pythonBlockIndex++ : undefined;
      const runner = currentIndex === undefined ? null : runners.get(currentIndex);

      return (
        <ArticlePre
          {...props}
          pythonRunnerCode={runner?.initialCode}
          pythonBlockIndex={runner ? currentIndex : undefined}
          articleSlug={post.slug}
          articleTitle={post.title}
          locale="en"
        />
      );
    },
  };
}

export default async function EnglishArticlePage({ params }) {
  const { category, slug } = await params;
  if (!EN_CATEGORIES[category]) notFound();
  const post = getPost(category, slug, 'en');
  if (!post) {
    const koreanPost = getPost(category, slug, 'ko');
    if (!koreanPost) notFound();
    return <section className="translation-empty translation-missing">
      <span className="eyebrow">ENGLISH TRANSLATION</span><h1>English edition coming soon</h1>
      <p>The English version of <strong>{koreanPost.title}</strong> is being prepared. We review technical details and code examples before publishing translations.</p>
      <Link className="button-secondary" href={`/${category}/${slug}`}>Read the Korean original ↗</Link>
      <p className="translation-back"><Link href="/en">Explore available English articles</Link></p>
    </section>;
  }

  const related = getRelatedPosts(post, 3, 'en');
  const hasCodePlayground = post.category === 'algorithm';
  const freshness = getArticleFreshness(post);
  const articleMdxComponents = getArticleMdxComponents(post);
  return <>
    <ArticleJsonLd post={post} />
    <div className="article-breadcrumb"><Link href="/en">Home</Link><span>/</span><Link href={`/en/category/${category}`}>{EN_CATEGORIES[category].label}</Link><span>/</span><span>{post.title}</span></div>
    <header className="article-header">
      <span className="post-category">{post.categoryLabel}</span><h1>{post.title}</h1><p className="article-summary">{post.summary}</p>
      <div className="article-byline"><span className="author-avatar">S</span><span><b>Seungho Bae</b><small>Developer and editor of baejoon</small></span><span className="byline-spacer" /><time dateTime={post.publishedAt}>{post.publishedAt}</time><span>·</span><span>{post.readingMinutes} min read</span>{post.updatedAt && post.updatedAt !== post.publishedAt && <><span>·</span><span>Updated {post.updatedAt}</span></>}</div>
      {(post.appliesTo || post.reviewedAt) && <div className="post-meta article-context">
        {post.appliesTo && <span>Applies to: {post.appliesTo}</span>}
        {post.reviewedAt && <span>Reviewed: {post.reviewedAt}</span>}
      </div>}
    </header>
    <AdSlot className="ad-article-top" />
    <div className={`article-layout ${hasCodePlayground ? '' : 'article-layout--single'}`}>
      <article className="prose">
        {freshness.hasNotice && <Callout type="warning" title="Review this environment">
          {freshness.versionEnded && <p>Support for the applicable environment has ended{freshness.supportEndDate ? ` (end date: ${freshness.supportEndDate})` : ''}. Check a supported replacement before using it in a current deployment.</p>}
          {freshness.reviewOverdue && <p>More than 12 months have passed since the last review. Recheck the applicable version and current documentation.</p>}
        </Callout>}
        <MDXRemote source={post.content} options={mdxOptions} components={articleMdxComponents} />
        {post.contentLicense && <aside className="article-license-note">
          <strong>Third-party content licence</strong>
          <p>This article includes material adapted from a Stack Overflow contribution. The adapted portion is subject to {post.contentLicense}.</p>
          <p><a href={post.contentLicenseUrl} target="_blank" rel="noreferrer">{post.contentLicenseAttribution || 'View the original Stack Overflow post'}</a> · <a href={`https://creativecommons.org/licenses/by-sa/${post.contentLicense.replace('CC BY-SA ', '')}/`} target="_blank" rel="noreferrer">{post.contentLicense} terms</a></p>
        </aside>}
        {hasCodePlayground && <div className="article-end"><span>END OF NOTE</span><p>Try running the examples and experimenting with the code.</p><small>Small experiments can make difficult concepts easier to understand.</small></div>}
      </article>
      {hasCodePlayground && <aside className="article-sidebar"><div className="sidebar-card"><span className="eyebrow">IN THIS ARTICLE</span><p>Use the article headings to find the section you need.</p><a href="#top">Back to top ↑</a></div><AdSlot className="ad-sidebar" /></aside>}
    </div>
    <AdSlot className="ad-article-bottom" />
    <section className="related-section">
      <div className="section-heading"><div><span className="eyebrow">KEEP EXPLORING</span><h2>Related articles</h2></div><Link href={`/en/category/${category}`}>More in this topic ↗</Link></div>
      <div className="related-grid">{related.map((item) => <Link className="related-card" href={`/en/${item.category}/${item.slug}`} key={`${item.category}/${item.slug}`}><span className="post-category">{item.categoryLabel}</span><h3>{item.title}</h3><p>{item.summary}</p><span className="related-date">{item.publishedAt} · {item.readingMinutes} min read</span></Link>)}</div>
    </section>
  </>;
}
