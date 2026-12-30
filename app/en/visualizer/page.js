import AlgorithmVisualizer from '@/components/AlgorithmVisualizer';

export const metadata = {
  title: 'Algorithm visualizer',
  description: 'Explore sorting, binary search, BFS, and DFS with step-by-step interactive visualizations.',
  alternates: { canonical: '/en/visualizer', languages: { ko: '/visualizer', en: '/en/visualizer' } },
};

export default function EnglishVisualizerPage() {
  return <AlgorithmVisualizer locale="en" />;
}
