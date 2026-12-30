import { notFound } from 'next/navigation';
import AlgorithmVisualizer from '@/components/AlgorithmVisualizer';
import { EN_CATEGORIES } from '@/lib/posts';

export const metadata = {
  title: 'Algorithms through animation',
  description: 'Explore sorting, searching, graph traversal, shortest paths, and spanning trees with interactive step-by-step animations.',
  alternates: {
    canonical: '/en/category/algorithm/visualizer',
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

export default async function EnglishAlgorithmVisualizerPage({ params }) {
  const { category } = await params;
  if (category !== 'algorithm' || !EN_CATEGORIES[category]) notFound();
  return <AlgorithmVisualizer locale="en" />;
}
