import AlgorithmVisualizer from '@/components/AlgorithmVisualizer';

export const metadata = {
  title: '알고리즘 시각화',
  description: '정렬, 이진 탐색, BFS와 DFS의 동작을 단계별로 확인하는 인터랙티브 알고리즘 시각화 도구.',
  alternates: { canonical: '/visualizer', languages: { ko: '/visualizer', en: '/en/visualizer' } },
};

export default function VisualizerPage() {
  return <AlgorithmVisualizer locale="ko" />;
}
