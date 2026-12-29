import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import AdSlot from '@/components/AdSlot';
import ArticlePre from '@/components/ArticlePre';
import { getAlgorithmRunnableBlocks } from '@/lib/algorithm-runners';
import {
  Callout, Badge, StatGrid, Stat, Steps, Step, Compare, ComparePanel,
  Terminal, FileTree, Figure, Timeline, TimelineItem, Checklist, Kbd, Spoiler,
} from '@/components/ArticleBlocks';
import { getAllPosts, getPost, getRelatedPosts, CATEGORIES, getSiteUrl, hasPostTranslation, getArticleFreshness } from '@/lib/posts';

const mdxOptions = { mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'append' }]] } };
const mdxComponents = {
  Callout, Badge, StatGrid, Stat, Steps, Step, Compare, ComparePanel,
  Terminal, FileTree, Figure, Timeline, TimelineItem, Checklist, Kbd, Spoiler,
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ category: post.category, slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const post = getPost(category, slug);
  if (!post) return {};
  const canonical = `/${category}/${slug}`;
  const imageUrl = post.coverImage || `/${category}/${slug}/opengraph-image`;
  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical,
      ...(hasPostTranslation(category, slug)
        ? { languages: { ko: canonical, en: `/en${canonical}` } }
        : {}),
    },
    openGraph: {
      type: 'article', locale: 'ko_KR', siteName: 'baejoon',
      title: post.title, description: post.summary, url: canonical,
      publishedTime: post.publishedAt, modifiedTime: post.updatedAt || post.publishedAt,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.summary, images: [imageUrl] },
  };
}

function ArticleJsonLd({ post }) {
  const url = `${getSiteUrl()}/${post.category}/${post.slug}`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.summary,
        image: `${getSiteUrl()}${post.coverImage}`,
        articleSection: post.categoryLabel,
        inLanguage: 'ko',
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        mainEntityOfPage: url,
        author: { '@type': 'Person', name: '배승호', url: `${getSiteUrl()}/about` },
        publisher: { '@type': 'Organization', name: 'baejoon', url: getSiteUrl() },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '홈', item: getSiteUrl() },
          { '@type': 'ListItem', position: 2, name: CATEGORIES[post.category].label, item: `${getSiteUrl()}/category/${post.category}` },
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
          locale="ko"
        />
      );
    },
  };
}

export default async function ArticlePage({ params }) {
  const { category, slug } = await params;
  const post = getPost(category, slug);
  if (!post) notFound();
  const related = getRelatedPosts(post);
  const hasCodePlayground = post.category === 'algorithm';
  const freshness = getArticleFreshness(post);
  const articleMdxComponents = getArticleMdxComponents(post);

  return (
    <>
      <ArticleJsonLd post={post} />
      <div className="article-breadcrumb">
        <Link href="/">홈</Link><span>/</span>
        <Link href={`/category/${category}`}>{CATEGORIES[category].label}</Link><span>/</span>
        <span>{post.title}</span>
      </div>
      <header className="article-header">
        <span className="post-category">{post.categoryLabel}</span>
        <h1>{post.title}</h1>
        <p className="article-summary">{post.summary}</p>
        <div className="article-byline">
          <span className="author-avatar">배</span>
          <span><b>배승호</b><small>개발과 기술을 함께 공부하는 기록</small></span>
          <span className="byline-spacer" />
          <time dateTime={post.publishedAt}>{post.publishedAt}</time><span>·</span><span>{post.readingMinutes}분 읽기</span>
          {post.updatedAt && post.updatedAt !== post.publishedAt && <><span>·</span><span>수정 {post.updatedAt}</span></>}
        </div>
        {(post.appliesTo || post.reviewedAt) && <div className="post-meta article-context">
          {post.appliesTo && <span>적용 범위: {post.appliesTo}</span>}
          {post.reviewedAt && <span>문서 확인: {post.reviewedAt}</span>}
        </div>}
      </header>
      <AdSlot className="ad-article-top" />
      <div className={`article-layout ${hasCodePlayground ? '' : 'article-layout--single'}`}>
        <article className="prose">
          {freshness.hasNotice && <Callout type="warning" title="문서 상태 확인">
            {freshness.versionEnded && <p>적용 환경의 지원이 종료되었습니다{freshness.supportEndDate ? ` (지원 종료일: ${freshness.supportEndDate})` : ''}. 현재 운영 환경에 그대로 적용하기 전에 대체 버전을 확인하세요.</p>}
            {freshness.reviewOverdue && <p>마지막 확인일로부터 12개월이 지났습니다. 적용 버전과 최신 문서를 다시 확인한 뒤 사용하세요.</p>}
          </Callout>}
          <MDXRemote source={post.content} options={mdxOptions} components={articleMdxComponents} />
          {post.contentLicense && <aside className="article-license-note">
            <strong>외부 콘텐츠 라이선스</strong>
            <p>이 글에는 Stack Overflow 게시물의 내용을 바탕으로 수정·확장한 부분이 포함되어 있습니다. 해당 파생 부분은 {post.contentLicense} 조건에 따릅니다.</p>
            <p><a href={post.contentLicenseUrl} target="_blank" rel="noreferrer">{post.contentLicenseAttribution || 'Stack Overflow 원문 보기'}</a> · <a href={`https://creativecommons.org/licenses/by-sa/${post.contentLicense.replace('CC BY-SA ', '')}/`} target="_blank" rel="noreferrer">{post.contentLicense} 라이선스 전문</a></p>
          </aside>}
          {hasCodePlayground && <div className="article-end"><span>END OF NOTE</span><p>읽다가 궁금한 코드를 직접 실행해 보세요.</p><small>작은 실험이 이해를 도와줄 수 있어요.</small></div>}
        </article>
        {hasCodePlayground && <aside className="article-sidebar">
          <div className="sidebar-card"><span className="eyebrow">IN THIS ARTICLE</span><p>본문의 제목을 활용해 필요한 부분을 빠르게 찾아보세요.</p><a href="#top">맨 위로 ↑</a></div>
          <AdSlot className="ad-sidebar" />
        </aside>}
      </div>
      <AdSlot className="ad-article-bottom" />
      <section className="related-section">
        <div className="section-heading"><div><span className="eyebrow">KEEP EXPLORING</span><h2>함께 읽으면 좋은 글</h2></div><Link href={`/category/${category}`}>카테고리 더 보기 ↗</Link></div>
        <div className="related-grid">{related.map((item) => <Link className="related-card" href={`/${item.category}/${item.slug}`} key={`${item.category}/${item.slug}`}><span className="post-category">{item.categoryLabel}</span><h3>{item.title}</h3><p>{item.summary}</p><span className="related-date">{item.publishedAt} · {item.readingMinutes}분 읽기</span></Link>)}</div>
      </section>
    </>
  );
}
