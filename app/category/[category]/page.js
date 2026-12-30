import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPosts, CATEGORIES } from '@/lib/posts';
import AdSlot from '@/components/AdSlot';
export const dynamicParams = false;

export function generateStaticParams(){ return Object.keys(CATEGORIES).map(category=>({category})); }
export async function generateMetadata({params}) {
  const {category}=await params;
  const item=CATEGORIES[category];
  if (!item) return {};
  const hasEnglishPosts = getAllPosts('en').some((post) => post.category === category);
  return {
    title: item.label,
    description: item.description,
    alternates: {
      canonical: \`/category/\${category}\`,
      ...(hasEnglishPosts ? { languages: { ko: \`/category/\${category}\`, en: \`/en/category/\${category}\` } } : {}),
    },
  };
}
export default async function CategoryPage({params}) {
  const {category}=await params;
  const item=CATEGORIES[category];
  if(!item) notFound();
  const posts=getAllPosts().filter(p=>p.category===category);
  return <>
    <section className="page-heading"><span className="eyebrow">CATEGORY / {category.toUpperCase()}</span><h1>{item.label}</h1><p>{item.description}</p><span className="result-count">총 {posts.length}개의 글</span></section>
    {category === 'algorithm' && <div className="error-hub-promo algorithm-visualizer-promo"><div><strong>애니메이션으로 보는 알고리즘</strong><p>정렬과 탐색부터 최단 경로, 최소 신장 트리까지 실행 과정을 단계별로 확인해 보세요.</p></div><Link href="/category/algorithm/visualizer" className="button-secondary">시각화 실습 시작 ↗</Link></div>}
    {category === 'troubleshooting' && <div className="error-hub-promo"><div><strong>오류 메시지를 바로 검색하고 싶나요?</strong><p>오류 메시지를 붙여 넣고 유형별 해결 가이드와 관련 글을 찾아보세요.</p></div><Link href="/errors" className="button-secondary">오류 메시지 검색 ↗</Link></div>}
    <AdSlot/>
    <div className="archive-list">{posts.map(post=><Link href={\`/\${post.category}/\${post.slug}\`} className="archive-card" key={post.slug}><div className="archive-meta"><span className="post-category">{post.tag}</span><span>{post.publishedAt} · {post.readingMinutes}분 읽기</span></div><h2>{post.title}</h2><p>{post.summary}</p><span className="archive-link">글 읽기 ↗</span></Link>)}</div>
    {!posts.length&&<div className="empty-state">아직 등록된 글이 없습니다.</div>}
  </>;
}
