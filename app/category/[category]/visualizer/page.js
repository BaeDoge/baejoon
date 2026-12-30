import { notFound } from 'next/navigation';
import AlgorithmVisualizer from '@/components/AlgorithmVisualizer';
import { CATEGORIES } from '@/lib/posts';

export const metadata = {
  title: '애니메이션으로 보는 알고리즘',
  description: '정렬, 탐색, 그래프 탐색, 최단 경로와 최소 신장 트리 알고리즘을 단계별 애니메이션으로 학습합니다.',
  alternates: {
    canonical: '/category/algorithm/visualizer',
    languages: {
      ko: '/category/algorithm/visualizer',
      en: '/en/category/algorithm/visualizer',
    },
  },
};

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ category: 'algorithm' }];
}

export default async function AlgorithmVisualizerPage({ params }) {
  const { category } = await params;
  if (category !== 'algorithm' || !CATEGORIES[category]) notFound();
  return <AlgorithmVisualizer locale="ko" />;
}
