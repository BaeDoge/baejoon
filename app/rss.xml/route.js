import { getAllPosts, getSiteUrl } from '@/lib/posts';

// Generate the RSS document once per deployment as a static asset.
export const dynamic = 'force-static';

function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/[\u0022]/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const base = getSiteUrl();
  const posts = getAllPosts('ko').slice(0, 50);
  const items = posts.map((post) => {
    const url = base + '/' + post.category + '/' + post.slug;
    const date = new Date(post.publishedAt + 'T00:00:00+09:00').toUTCString();
    const updated = new Date((post.updatedAt || post.publishedAt) + 'T00:00:00+09:00').toISOString();
    return [
      '<item>',
      '<title>' + escapeXml(post.title) + '</title>',
      '<link>' + escapeXml(url) + '</link>',
      '<guid isPermaLink="true">' + escapeXml(url) + '</guid>',
      '<description>' + escapeXml(post.summary) + '</description>',
      '<category>' + escapeXml(post.categoryLabel) + '</category>',
      '<pubDate>' + date + '</pubDate>',
      '<atom:updated>' + updated + '</atom:updated>',
      '</item>',
    ].join('');
  }).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    '<title>baejoon | 함께 공부합시다</title>',
    '<link>' + escapeXml(base) + '</link>',
    '<description>알고리즘, 트러블슈팅, 논문과 오픈소스 분석을 기록하는 기술 학습 블로그입니다.</description>',
    '<language>ko-KR</language>',
    '<atom:link href="' + escapeXml(base + '/rss.xml') + '" rel="self" type="application/rss+xml" />',
    '<lastBuildDate>' + new Date().toUTCString() + '</lastBuildDate>',
    items,
    '</channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}